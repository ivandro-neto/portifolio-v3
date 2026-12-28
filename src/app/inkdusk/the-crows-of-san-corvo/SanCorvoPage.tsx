"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { acts, cast, colorRain, sanCorvo } from "@/data/studio";
import GameTitle from "../GameTitle";
import Rain from "../Rain";
import styles from "../studio.module.css";
import Gallery from "./Gallery";
import LineUp from "./LineUp";
import Tracks from "./Tracks";
import own from "./san-corvo.module.css";

const FACTS = [
  "genre",
  "platform",
  "controls",
  "languages",
  "status",
] as const;

const GUNS = ["colt", "shotgun", "tommy"] as const;

const SanCorvoPage = () => {
  const { t } = useLanguage();
  const s = t.studio;
  const g = s.games.sanCorvo;

  // Until there is a demo or a store page, say plainly that it is coming.
  const actions = (
    <>
      {sanCorvo.demoUrl && (
        <a className={styles.button} href={sanCorvo.demoUrl}>
          {g.demoButton}
        </a>
      )}
      {sanCorvo.storeUrl && (
        <a className={styles.button} href={sanCorvo.storeUrl}>
          {g.storeButton}
        </a>
      )}
      {!sanCorvo.demoUrl && !sanCorvo.storeUrl && (
        <p className={own.soon}>
          <strong>{g.demoSoon}</strong>
          <span>{g.demoNote}</span>
        </p>
      )}
    </>
  );

  return (
    <div className={own.game}>
      <header className={styles.hero}>
        <div className={`${styles.heroArt} ${styles.heroOn} ${own.frank}`}>
          <Image
            src="/inkdusk/frank.webp"
            alt={g.featureAlt}
            fill
            priority
            sizes="(max-width: 900px) 160vw, 100vw"
          />
        </div>
        <Rain className={styles.rain} />
        <div className={`${styles.heroText} ${own.heroText}`}>
          <h1>
            <GameTitle game={sanCorvo} />
          </h1>
          <p>{g.summary}</p>
          <div className={own.actions}>
            {actions}
            {sanCorvo.trailerYoutubeId && (
              <a href="#trailer" className={styles.button}>
                {g.trailerButton}
              </a>
            )}
            <a href="#art" className={styles.buttonLine}>
              {g.gallery}
            </a>
          </div>
        </div>
      </header>

      <dl className={own.facts}>
        {FACTS.map((key) => (
          <div key={key}>
            <dt>{g.facts[key].label}</dt>
            <dd>{g.facts[key].value}</dd>
          </div>
        ))}
      </dl>

      {sanCorvo.trailerYoutubeId && (
        <section className={styles.section}>
          <h2 className={own.heading}>{g.trailerTitle}</h2>
          <iframe
            id="trailer"
            className={own.trailer}
            src={`https://www.youtube-nocookie.com/embed/${sanCorvo.trailerYoutubeId}?rel=0`}
            title={`${sanCorvo.name}, ${g.trailerTitle}`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen"
          />
        </section>
      )}

      <section className={`${styles.section} ${own.story}`}>
        <p>{g.pitch1}</p>
        <p>{g.pitch2}</p>
      </section>

      <section className={own.scene}>
        <Image
          src="/inkdusk/pier-9.webp"
          alt={g.heroAlt}
          fill
          sizes="(max-width: 900px) 160vw, 100vw"
        />
        <div>
          <h2 className={own.heading}>
            {g.askTitle.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h2>
          <p>{g.askText}</p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={own.heading}>{g.cast.title}</h2>
        <ul className={own.cast}>
          {cast.map(({ id, width, height, ratio }) => (
            <li key={id}>
              <div>
                <Image
                  src={`/inkdusk/figure-${id}.webp`}
                  alt=""
                  width={width}
                  height={height}
                  style={{ height: `${(ratio / 1.12) * 100}%` }}
                />
              </div>
              <h3>{g.cast[id].name}</h3>
              <p>{g.cast[id].text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={own.bosses}>
        <div className={own.bossesHead}>
          <h2 className={own.heading}>{g.bosses.title}</h2>
          <p>
            {g.bosses.text} {g.lineupHint}
          </p>
        </div>
        <LineUp />
      </section>

      <section className={styles.section}>
        <h2 className={own.heading}>{g.play.title}</h2>
        <div className={own.feature}>
          <Image
            src="/inkdusk/casebook.webp"
            alt={g.play.casebook.alt}
            width={887}
            height={495}
            sizes="(max-width: 800px) 100vw, 880px"
          />
          <div>
            <h3>{g.play.casebook.title}</h3>
            <p>{g.play.casebook.text}</p>
          </div>
        </div>
        <div className={own.feature}>
          <div className={own.lock}>
            <Image
              src="/inkdusk/padlock.webp"
              alt={g.play.locks.alt}
              width={520}
              height={468}
              sizes="520px"
            />
          </div>
          <div>
            <h3>{g.play.locks.title}</h3>
            <p>{g.play.locks.text}</p>
          </div>
        </div>
        <div className={own.feature}>
          <div className={own.guns}>
            {GUNS.map((gun) => (
              <Image
                key={gun}
                src={`/inkdusk/gun-${gun}.webp`}
                alt={g.play.guns[gun]}
                width={290}
                height={91}
              />
            ))}
          </div>
          <div>
            <h3>{g.play.guns.title}</h3>
            <p>{g.play.guns.text}</p>
          </div>
        </div>
        <div className={own.more}>
          <div>
            <h3>{g.play.close.title}</h3>
            <p>{g.play.close.text}</p>
          </div>
          <div>
            <h3>{g.play.level.title}</h3>
            <p>{g.play.level.text}</p>
          </div>
        </div>
      </section>

      <section id="art" className={own.art}>
        <h2 className={own.heading}>{g.media.title}</h2>
        <Gallery />
      </section>

      <section className={styles.section}>
        <h2 className={own.heading}>{g.nightTitle}</h2>
        <ol className={own.acts}>
          {acts.map(({ id, time }) => (
            <li key={id}>
              <time>{time}</time>
              <h3>{g.acts[id].name}</h3>
              <p>{g.acts[id].text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={own.music}>
        <div>
          <h2 className={own.heading}>{g.music.title}</h2>
          <p>{g.music.text}</p>
          <Tracks />
        </div>
        <Image
          src="/inkdusk/night-owls.webp"
          alt={g.music.bandAlt}
          width={1714}
          height={751}
          sizes="(max-width: 800px) 100vw, 800px"
        />
      </section>

      <section className={`${own.scene} ${own.end}`}>
        <Image
          src="/inkdusk/precinct.webp"
          alt=""
          fill
          sizes="(max-width: 900px) 160vw, 100vw"
        />
        <div>
          <GameTitle game={sanCorvo} />
          <div className={own.actions}>
            {actions}
            <Link
              href={`/inkdusk/${colorRain.slug}`}
              className={styles.buttonLine}
            >
              {s.otherGame}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SanCorvoPage;
