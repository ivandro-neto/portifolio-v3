"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { colorRain, games, pressEmail, pressKit, socials } from "@/data/studio";
import Featured from "./Featured";
import Rain from "./Rain";
import styles from "./studio.module.css";

const PRINCIPLES = ["independent", "games", "languages"] as const;
const RULES = ["reason", "motion", "bosses", "pace"] as const;

const StudioPage = () => {
  const { t } = useLanguage();
  const s = t.studio;

  return (
    <>
      <h1 className={styles.hidden}>InkDusk. {s.line}</h1>
      <div className={styles.pour}>
        <div className={styles.ink}>
          <div className={styles.night}>
            <Featured />
          </div>
        </div>
      </div>

      <section id="games" className={styles.games}>
        <h2 className={styles.heading}>{s.gamesTitle}</h2>
        <ul className={styles.tiles}>
          {games.map((game) => (
            <li key={game.id}>
              <Link href={`/inkdusk/${game.slug}`}>
                <span className={styles.tileArt}>
                  <Image
                    src={game.cover}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 100vw, 680px"
                  />
                </span>
                <strong>{game.name}</strong>
                <span className={styles.tileStatus}>
                  {game.id === "colorRain" && colorRain.downloadReady
                    ? s.games.colorRain.statusDownload
                    : s.games[game.id].status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="studio" className={styles.studio}>
        <Image
          src="/inkdusk/city.webp"
          alt=""
          fill
          sizes="(max-width: 900px) 200vw, 100vw"
          className={styles.studioArt}
        />
        <Rain className={styles.rain} />
        <div className={styles.studioText}>
          <h2 className={styles.heading}>{s.nav.studio}</h2>
          <p className={styles.statement}>{s.about}</p>
          <p>{s.aboutDetail}</p>
        </div>
      </section>

      <section className={styles.section}>
        <dl className={styles.principles}>
          {PRINCIPLES.map((id) => (
            <div key={id}>
              <dt>{s.principles[id].title}</dt>
              <dd>{s.principles[id].text}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.rules}>
          <h2 className={styles.heading}>{s.rules.title}</h2>
          <ul>
            {RULES.map((id) => (
              <li key={id}>
                <h3>{s.rules[id].title}</h3>
                <p>{s.rules[id].text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="press" className={styles.press}>
        <div>
          <h2 className={styles.heading}>{s.pressTitle}</h2>
          <p>{s.pressText}</p>
          <p>{s.joinText}</p>
          <a className={styles.mail} href={`mailto:${pressEmail}`}>
            {pressEmail}
          </a>
          <ul className={styles.channels}>
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.url}>{social.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{s.kit.title}</h3>
          <p>{s.kit.text}</p>
          <a className={styles.button} href={pressKit.url} download>
            {s.kit.button}
          </a>
          <small>{s.kit.size.replace("{size}", pressKit.size)}</small>
        </div>
      </section>
    </>
  );
};

export default StudioPage;
