"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { panels, places, sanCorvo } from "@/data/studio";
import styles from "./san-corvo.module.css";

/** Every picture of the game in one grid. Screenshots of the game running go first,
 *  then the art of its cutscenes and places. */
const Gallery = () => {
  const { locale, t } = useLanguage();
  const g = t.studio.games.sanCorvo;
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);

  const items = [
    ...sanCorvo.screenshots.map((shot) => ({
      src: shot.src,
      alt: shot.alt[locale],
      caption: `${g.acts[shot.act].name}, ${g.media.inGame}`,
      width: 1920,
      height: 1080,
    })),
    ...panels.map(({ id, src }) => ({
      src,
      ...g.panels[id],
      width: 1344,
      height: 756,
    })),
    ...places.map(({ id, src, width, height }) => ({
      src,
      alt: g.places[`${id}Alt`],
      caption: g.places[id],
      width,
      height,
    })),
  ];
  const item = items[current];
  const move = (by: number) =>
    setCurrent((i) => (i + by + items.length) % items.length);

  return (
    <>
      <ul className={styles.gallery}>
        {items.map(({ src, alt }, i) => (
          <li key={src}>
            <button
              type="button"
              aria-label={`${g.media.open}: ${alt}`}
              onClick={() => {
                setCurrent(i);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes={
                  i === 0
                    ? "(max-width: 800px) 100vw, 960px"
                    : "(max-width: 800px) 50vw, 480px"
                }
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={g.media.title}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <figure>
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="100vw"
          />
          <figcaption>
            <span>{item.caption}</span>
            <span className={styles.viewerButtons}>
              <button
                type="button"
                aria-label={g.media.previous}
                onClick={() => move(-1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 4l-8 8 8 8" />
                </svg>
              </button>
              <button
                type="button"
                aria-label={g.media.next}
                onClick={() => move(1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 4l8 8-8 8" />
                </svg>
              </button>
              <button type="button" onClick={() => dialog.current?.close()}>
                {g.media.close}
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
};

export default Gallery;
