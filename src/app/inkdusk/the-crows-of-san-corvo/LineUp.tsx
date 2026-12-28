"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { bosses } from "@/data/studio";
import styles from "./san-corvo.module.css";

/** The seven bosses against the height chart, at the size they have in the
 *  game. Picking one lights him up and shows how he fights. */
const LineUp = () => {
  const { t } = useLanguage();
  const g = t.studio.games.sanCorvo;
  const [current, setCurrent] = useState(bosses[0].id);
  const boss = g.bosses[current];

  return (
    <>
      <div className={styles.wall}>
        <div className={styles.suspects}>
          {bosses.map(({ id, width, height, ratio }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === current}
              onClick={() => setCurrent(id)}
            >
              <Image
                src={`/inkdusk/figure-${id}.webp`}
                alt=""
                width={width}
                height={height}
                style={{ height: `calc(var(--frank) * ${ratio})` }}
              />
              <span>{g.bosses[id].name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.file} aria-live="polite">
        <div>
          <h3>{boss.name}</h3>
          <p className={styles.place}>{boss.place}</p>
        </div>
        <p>{boss.text}</p>
      </div>
    </>
  );
};

export default LineUp;
