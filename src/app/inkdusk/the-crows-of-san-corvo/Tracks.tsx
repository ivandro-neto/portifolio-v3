"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { tracks } from "@/data/studio";
import styles from "./san-corvo.module.css";

type TrackId = (typeof tracks)[number]["id"];

/** One player for all the tracks, so two never play at once. */
const Tracks = () => {
  const { t } = useLanguage();
  const m = t.studio.games.sanCorvo.music;
  const audio = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<TrackId | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const toggle = (id: TrackId, src: string) => {
    const player = audio.current;
    if (!player) return;
    if (current === id && playing) {
      player.pause();
      return;
    }
    if (current !== id) {
      player.src = src;
      setCurrent(id);
      setProgress(0);
    }
    player.play().catch(() => setPlaying(false));
  };

  return (
    <>
      <audio
        ref={audio}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={({ currentTarget: a }) =>
          setProgress(a.duration ? a.currentTime / a.duration : 0)
        }
      />
      <ul className={styles.tracks}>
        {tracks.map(({ id, src, length }) => {
          const on = current === id && playing;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => toggle(id, src)}
                aria-label={`${on ? m.pause : m.play}: ${m[id].name}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={on ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"} />
                </svg>
              </button>
              <div>
                <h3>{m[id].name}</h3>
                <p>{m[id].text}</p>
              </div>
              <span className={styles.length}>{length}</span>
              <span
                className={styles.progress}
                style={{ transform: `scaleX(${current === id ? progress : 0})` }}
              />
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default Tracks;
