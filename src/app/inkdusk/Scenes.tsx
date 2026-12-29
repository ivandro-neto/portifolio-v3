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
  [4, 20, 3.9, 3.6, "#50a3c9"],
  [12, 24, 3.6, 0.3, "#f4b942"],
  [20, 23, 4.3, 1.4, "#7cc47f"],
  [28, 29, 3.5, 2.6, "#f4684b"],
  [36, 22, 3.8, 0.9, "#50a3c9"],
  [44, 18, 3.8, 4.7, "#f4b942"],
  [52, 17, 4.7, 4.0, "#f4684b"],
  [60, 29, 3.8, 0.8, "#7cc47f"],
  [68, 21, 4.4, 3.7, "#f4b942"],
  [76, 30, 4.8, 1.9, "#50a3c9"],
  [84, 30, 4.4, 3.4, "#f4684b"],
  [92, 25, 3.8, 1.2, "#7cc47f"],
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
  // Coloured drops, a dashed ground and the square stepping between them. The
  // thin drops far away are the same list, smaller and dimmer.
  colorRain: () => (
    <div className={styles.downpour}>
      {[true, false].map((far) =>
        BARS.map(([left, length, seconds, start, color]) => (
          <span
            key={`${far}-${left}`}
            className={far ? styles.far : undefined}
            style={{
              left: `${far ? (left * 1.7 + 3) % 100 : left}%`,
              height: `${far ? length / 2 : length}%`,
              background: color,
              animationDuration: `${far ? seconds * 1.8 : seconds}s`,
              animationDelay: `-${start}s`,
            }}
          />
        )),
      )}
      <i className={styles.square} />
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
