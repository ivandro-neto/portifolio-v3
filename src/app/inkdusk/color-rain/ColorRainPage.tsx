"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { colorRain, sanCorvo } from "@/data/studio";
import GameTitle from "../GameTitle";
import shared from "../studio.module.css";
import ColorBars from "./ColorBars";
import styles from "./color-rain.module.css";

const STEPS = ["start", "dodge", "beat"] as const;
const SHOTS = ["main", "gameplay", "gameover"] as const;

const ColorRainPage = () => {
  const { t } = useLanguage();
  const s = t.studio;
  const g = s.games.colorRain;

  const itchButton = (
    <a
      className={styles.download}
      href={colorRain.itchUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {colorRain.downloadReady ? g.downloadButton : g.viewButton}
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
          {itchButton}
        </div>
      </header>

      <section className={styles.pitch}>
        <Image
          src="/inkdusk/color-rain-cry.webp"
          alt={g.cryAlt}
          width={1280}
          height={640}
          sizes="100vw"
        />
        <div>
          <h2>{g.headline}</h2>
          <p>{g.text}</p>
        </div>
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
                src={`/inkdusk/color-rain-${shot}.webp`}
                alt=""
                width={464}
                height={768}
                sizes="(max-width: 800px) 70vw, 480px"
              />
              <figcaption>{g.shots[shot]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.end}>
        <Image
          src="/inkdusk/color-rain-best.webp"
          alt={g.bestAlt}
          width={1280}
          height={640}
          sizes="(max-width: 800px) 100vw, 900px"
        />
        <div>
          {itchButton}
          <p>{g.note}</p>
          <Link
            href={`/inkdusk/${sanCorvo.slug}`}
            className={shared.buttonLine}
          >
            {s.otherGame}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ColorRainPage;
