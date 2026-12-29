"use client";

import { useEffect, useRef } from "react";
import styles from "./color-rain.module.css";

const COLORS = ["#f4684b", "#f4b942", "#7cc47f", "#50a3c9"];
const WHITE = "#f6f3ec";
const GROUND = "#6f717a";

interface Labels {
  tryIt: string;
  dry: string;
  best: string;
  seconds: string;
}

interface Bar {
  x: number;
  y: number;
  length: number;
  speed: number;
  color: string;
}

/** The game's rain. The white square follows the pointer and takes the colour
 *  of any bar that touches it, then slowly turns white again. The clock counts
 *  the seconds without a touch, only while someone is steering. */
const ColorBars = ({
  className,
  labels,
}: {
  className?: string;
  labels: Labels;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const dryRef = useRef<HTMLSpanElement>(null);
  const bestRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let bars: Bar[] = [];
    let frame = 0;
    let last = 0;
    let x = 0;
    let target: number | null = null;
    let hitColor = "";
    let hit = 0;
    let dry = 0;
    let best = 0;

    const drop = (y: number): Bar => ({
      x: Math.random() * width,
      y,
      length: 60 + Math.random() * 90,
      speed: 170 + Math.random() * 190,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const bar of bars) {
        ctx.fillStyle = bar.color;
        ctx.fillRect(bar.x, bar.y, 10, bar.length);
      }
      const size = 34;
      // On phones the score and the hint take two rows at the bottom.
      const floor = width < 700 ? 150 : 78;
      const ground = height - floor;
      // The drops end at the dashed ground.
      ctx.clearRect(0, ground, width, floor);
      ctx.fillStyle = GROUND;
      for (let dash = 0; dash < width; dash += 20) {
        ctx.fillRect(dash, ground, 16, 4);
      }
      const top = ground - size - 14 - Math.abs(Math.sin(time * 5)) * 4;
      ctx.fillStyle = WHITE;
      ctx.fillRect(x - size / 2, top, size, size);
      if (hit > 0) {
        ctx.globalAlpha = hit;
        ctx.fillStyle = hitColor;
        ctx.fillRect(x - size / 2, top, size, size);
        ctx.globalAlpha = 1;
      }
      return { top, size };
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      x = width / 2;
      const count = Math.round(Math.min(46, Math.max(16, width / 30)));
      bars = Array.from({ length: count }, () => drop(Math.random() * height));
      if (still) draw(0);
    };

    const step = (now: number) => {
      const time = now / 1000;
      const dt = Math.min(time - last, 0.05);
      last = time;
      const goal = target ?? width * (0.5 + 0.3 * Math.sin(time * 0.6));
      x += (goal - x) * Math.min(1, dt * 7);
      hit = Math.max(0, hit - dt / 1.4);
      if (target !== null) dry += dt;
      const { top, size } = draw(time);
      bars.forEach((bar, i) => {
        bar.y += bar.speed * dt;
        const touches =
          Math.abs(bar.x + 5 - x) < size / 2 + 5 &&
          bar.y + bar.length > top &&
          bar.y < top + size;
        if (touches) {
          hit = 1;
          hitColor = bar.color;
          dry = 0;
        }
        if (bar.y > height) bars[i] = drop(-160);
      });
      best = Math.max(best, dry);
      if (dryRef.current) dryRef.current.textContent = dry.toFixed(1);
      if (bestRef.current) bestRef.current.textContent = best.toFixed(1);
      frame = requestAnimationFrame(step);
    };

    const follow = (event: PointerEvent) => {
      target = event.clientX - canvas.getBoundingClientRect().left;
    };
    const release = () => {
      target = null;
    };

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        last = performance.now() / 1000;
        frame = requestAnimationFrame(step);
      }
    });
    const sized = new ResizeObserver(resize);

    resize();
    sized.observe(canvas);
    seen.observe(canvas);
    window.addEventListener("pointermove", follow);
    document.addEventListener("pointerleave", release);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", follow);
      document.removeEventListener("pointerleave", release);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} className={className} aria-hidden="true" />
      <div className={styles.score} aria-hidden="true">
        <p>
          {labels.dry} <span ref={dryRef}>0.0</span> {labels.seconds}
        </p>
        <p>
          {labels.best} <span ref={bestRef}>0.0</span> {labels.seconds}
        </p>
      </div>
      <p className={styles.tryIt}>{labels.tryIt}</p>
    </>
  );
};

export default ColorBars;
