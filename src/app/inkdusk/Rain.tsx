"use client";

import { useEffect, useRef } from "react";

interface Drop {
  x: number;
  y: number;
  depth: number;
}

interface Crow {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
}

const SLANT = 0.16;

const drawCrow = (ctx: CanvasRenderingContext2D, crow: Crow, time: number) => {
  const flap = Math.sin(time * 9 + crow.phase);
  const s = crow.size;
  ctx.save();
  ctx.translate(crow.x, crow.y + flap * s * 0.08);
  ctx.beginPath();
  // Beak, back, tail, belly.
  ctx.moveTo(s * 0.62, -s * 0.02);
  ctx.quadraticCurveTo(s * 0.3, -s * 0.18, 0, -s * 0.08);
  ctx.lineTo(-s * 0.62, s * 0.02);
  ctx.lineTo(-s * 0.55, s * 0.12);
  ctx.quadraticCurveTo(0, s * 0.18, s * 0.62, -s * 0.02);
  // Near and far wing, both hinged at the shoulder.
  for (const [root, reach] of [
    [0.12, 1],
    [0.22, 0.75],
  ]) {
    const tip = -flap * s * 0.75 * reach;
    ctx.moveTo(s * root, -s * 0.06);
    ctx.quadraticCurveTo(-s * 0.05, tip * 0.8, -s * 0.38, tip);
    ctx.lineTo(-s * 0.32, tip * 0.6);
    ctx.lineTo(-s * 0.42, tip * 0.5);
    ctx.lineTo(-s * 0.24, s * 0.04);
  }
  ctx.fill();
  ctx.restore();
};

/** Rain and passing crows over the city. Stops when off screen. */
const Rain = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    let crows: Crow[] = [];
    let nextFlock = 3;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(260, Math.round((width * height) / 5200));
      drops = Array.from({ length: count }, () => ({
        x: Math.random() * (width + height * SLANT),
        y: Math.random() * height,
        depth: 0.35 + Math.random() * 0.65,
      }));
    };

    const step = (now: number) => {
      const time = now / 1000;
      const dt = Math.min(time - last, 0.05);
      last = time;
      ctx.clearRect(0, 0, width, height);

      // Three depths, one stroke call each.
      ctx.strokeStyle = "#cfd3dc";
      for (let band = 0; band < 3; band++) {
        ctx.beginPath();
        for (const drop of drops) {
          if (Math.floor((drop.depth - 0.35) / 0.217) !== band) continue;
          const length = 26 * drop.depth;
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - length * SLANT, drop.y + length);
        }
        ctx.globalAlpha = 0.12 + band * 0.1;
        ctx.lineWidth = 0.7 + band * 0.35;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      for (const drop of drops) {
        const fall = 1150 * drop.depth * dt;
        drop.y += fall;
        drop.x -= fall * SLANT;
        if (drop.y > height) {
          drop.y = -30;
          drop.x = Math.random() * (width + height * SLANT);
        }
      }

      nextFlock -= dt;
      if (nextFlock <= 0) {
        nextFlock = 11 + Math.random() * 9;
        const y = height * (0.42 + Math.random() * 0.12);
        crows = Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => ({
          x: -60 - Math.random() * 220,
          y: y + (Math.random() - 0.5) * 90,
          size: 20 + Math.random() * 16,
          speed: 130 + Math.random() * 50,
          phase: Math.random() * 6,
        }));
      }
      ctx.fillStyle = "#07070a";
      for (const crow of crows) {
        crow.x += crow.speed * dt;
        crow.y -= crow.speed * 0.07 * dt;
        drawCrow(ctx, crow, time);
      }
      crows = crows.filter((crow) => crow.x < width + 80);

      frame = requestAnimationFrame(step);
    };

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now() / 1000;
        frame = requestAnimationFrame(step);
      }
    });

    resize();
    const sized = new ResizeObserver(resize);
    sized.observe(canvas);
    seen.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};

export default Rain;
