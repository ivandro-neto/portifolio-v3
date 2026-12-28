"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { games } from "@/data/studio";
import GameTitle from "./GameTitle";
import Scene from "./Scenes";
import styles from "./studio.module.css";

/** Full-screen art of one game at a time. The line over the current game fills
 *  up, and when it is full the next one slides in. It waits while someone is
 *  reading or pointing at the text, and while the slides are off screen. */
const Featured = () => {
  const { t } = useLanguage();
  const s = t.studio;
  const ref = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState({ current: 0, previous: -1 });
  const [stopped, setStopped] = useState(false);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(true);
  const { current, previous } = slide;
  const game = games[current];
  const waiting = stopped || held || !seen;

  const show = (index: number) => {
    if (index !== current) setSlide({ current: index, previous: current });
  };

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSeen(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const hold = {
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") setHeld(true);
    },
    onPointerLeave: () => setHeld(false),
    // Keyboard only: a click also leaves focus behind, and that must not stop
    // the slides for good.
    onFocus: (event: React.FocusEvent) => {
      if (event.target.matches(":focus-visible")) setHeld(true);
    },
    onBlur: () => setHeld(false),
  };

  return (
    <section
      ref={ref}
      className={styles.hero}
      aria-label={s.featuredLabel}
      aria-roledescription="carousel"
    >
      {games.map((item, i) => (
        <div
          key={item.id}
          className={`${styles.heroArt} ${styles.slide} ${
            i === current
              ? `${styles.heroOn} ${previous >= 0 ? styles.slideIn : ""}`
              : i === previous
                ? styles.slideOut
                : ""
          }`}
          aria-hidden="true"
        >
          <Scene game={item} live={i === current} />
        </div>
      ))}

      <div className={styles.heroText} key={game.id} {...hold}>
        <h2>
          <GameTitle game={game} />
        </h2>
        <p>{s.games[game.id].summary}</p>
        <Link href={`/inkdusk/${game.slug}`} className={styles.button}>
          {s.gameLink}
        </Link>
      </div>

      {games.length > 1 && (
        <div className={styles.picker}>
          <button
            type="button"
            className={styles.pause}
            aria-label={stopped ? s.nav.play : s.nav.pause}
            onClick={() => setStopped(!stopped)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={stopped ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z"}
              />
            </svg>
          </button>
          {games.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === current}
              onClick={() => show(i)}
              {...hold}
            >
              {i === current && (
                <i
                  className={styles.fill}
                  style={{ animationPlayState: waiting ? "paused" : "running" }}
                  onAnimationEnd={() => show((current + 1) % games.length)}
                />
              )}
              <strong>{item.name}</strong>
              <span>{s.games[item.id].tags.join(", ")}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default Featured;
