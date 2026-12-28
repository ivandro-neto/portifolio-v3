"use client";

import Image from "next/image";
import type { Game, GameId } from "@/data/studio";
import Rain from "./Rain";
import styles from "./studio.module.css";

const SIZES = "(max-width: 900px) 160vw, 100vw";

const Layer = ({ src, className }: { src: string; className?: string }) => (
  <Image src={src} alt="" fill sizes={SIZES} className={className} />
);

// Left edge (%), length (%), seconds to fall, head start (s) and colour.
const BARS = [
  [4, 24, 5.2, 1.1, "#8800ff"],
  [11, 17, 4.1, 3.4, "#00ffee"],
  [18, 26, 5.8, 4.9, "#ff00ff"],
  [25, 19, 4.6, 0.6, "#ffff00"],
  [31, 22, 5.1, 2.7, "#0000ff"],
  [38, 16, 3.9, 1.9, "#00ff00"],
  [45, 25, 5.6, 5.1, "#ff0000"],
  [52, 18, 4.4, 3.1, "#00ffee"],
  [59, 23, 5.3, 0.2, "#8800ff"],
  [66, 20, 4.2, 2.2, "#00ff00"],
  [73, 27, 5.9, 3.8, "#ff00ff"],
  [80, 18, 4.5, 1.5, "#0000ff"],
  [87, 24, 5.0, 4.3, "#ffff00"],
  [94, 21, 4.7, 2.9, "#ff0000"],
] as const;

/** What moves in each game's slide. A game without a scene shows its still
 *  art. `live` is off while the slide is out of sight. */
const SCENES: Partial<
  Record<GameId, (props: { game: Game; live: boolean }) => React.ReactNode>
> = {
  // Rain and crows, and a neon sign with a bad contact.
  sanCorvo: ({ game, live }) => (
    <>
      <div className={styles.push}>
        <Layer src={game.hero} />
        <Layer src="/inkdusk/mercer-neon-off.webp" className={styles.neonOff} />
      </div>
      {live && <Rain className={styles.rain} />}
    </>
  ),
  // The bars fall behind the square while it sobs.
  colorRain: () => (
    <div className={styles.downpour}>
      {BARS.map(([left, length, seconds, start, color]) => (
        <span
          key={left}
          style={{
            left: `${left}%`,
            height: `${length}%`,
            background: color,
            animationDuration: `${seconds}s`,
            animationDelay: `-${start}s`,
          }}
        />
      ))}
      <Layer src="/inkdusk/color-rain-tears.webp" className={styles.tears} />
      <Layer src="/inkdusk/color-rain-face.webp" className={styles.sob} />
    </div>
  ),
};

const Scene = ({ game, live }: { game: Game; live: boolean }) => {
  const Moving = SCENES[game.id];
  return Moving ? (
    <Moving game={game} live={live} />
  ) : (
    <div className={styles.push}>
      <Layer src={game.hero} />
    </div>
  );
};

export default Scene;
