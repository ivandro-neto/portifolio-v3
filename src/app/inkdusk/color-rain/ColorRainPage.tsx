"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { colorRain, sanCorvo } from "@/data/studio";
import GameTitle from "../GameTitle";
import shared from "../studio.module.css";
import ColorBars from "./ColorBars";
import styles from "./color-rain.module.css";

const STEPS = ["move", "listen", "choose"] as const;
const SHOTS = ["menu", "game", "songs", "result"] as const;

const ColorRainPage = () => {
  const { t } = useLanguage();
  const s = t.studio;
  const g = s.games.colorRain;

  const playButton = (
    <a
      className={styles.play}
      href={colorRain.itchUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {g.playButton}
    </a>
  );

  return (
    <div className={styles.night}>
      <header className={styles.hero}>
        <ColorBars className={styles.bars} labels={g} />
        <div className={styles.lockup}>
          <h1>
            <GameTitle game={colorRain} />
          </h1>
          <p>{g.summary}</p>
          <div className={styles.actions}>
            {playButton}
            {colorRain.trailerYoutubeId && (
              <a href="#trailer" className={shared.buttonLine}>
                {g.trailerButton}
              </a>
            )}
          </div>
        </div>
      </header>

      {colorRain.trailerYoutubeId && (
        <section className={shared.section}>
          <h2>{g.trailerTitle}</h2>
          <iframe
            id="trailer"
            className={styles.trailer}
            src={`https://www.youtube-nocookie.com/embed/${colorRain.trailerYoutubeId}?rel=0`}
            title={`${colorRain.name}, ${g.trailerTitle}`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen"
          />
        </section>
      )}

      <section className={styles.pitch}>
        <h2>{g.headline}</h2>
        <p>{g.text}</p>
      </section>

      <section className={shared.section}>
        <h2>{g.how.title}</h2>
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step}>
              <h3>{g.how[step].title}</h3>
              <p>{g.how[step].text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.shots}>
          {SHOTS.map((shot) => (
            <figure key={shot}>
              <Image
                src={`/inkdusk/color-rain-2-${shot}.webp`}
                alt=""
                width={720}
                height={1200}
                sizes="(max-width: 800px) 68vw, 360px"
              />
              <figcaption>{g.shots[shot]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.end}>
        <Image
          src={colorRain.cover}
          alt={g.coverAlt}
          width={1200}
          height={675}
          sizes="(max-width: 800px) 100vw, 900px"
        />
        <div>
          {playButton}
          <p>{g.platforms}</p>
          <Link
            href={`/inkdusk/${sanCorvo.slug}`}
            className={shared.buttonLine}
          >
            {s.otherGame}
          </Link>
          <small>
            {g.history} {g.credits}{" "}
            <a
              href="https://creativecommons.org/licenses/by/3.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY 3.0
            </a>
            .
          </small>
        </div>
      </section>
    </div>
  );
};

export default ColorRainPage;
