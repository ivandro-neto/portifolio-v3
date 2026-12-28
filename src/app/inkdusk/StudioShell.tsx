"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LanguageProvider,
  useLanguage,
  type Locale,
} from "@/context/LanguageContext";
import { games, pressEmail, pressKit, socials } from "@/data/studio";
import styles from "./studio.module.css";

const LOCALES: Locale[] = ["en", "pt"];
const SECTIONS = ["games", "studio", "press"] as const;

const Shell = ({ children }: { children: React.ReactNode }) => {
  const { locale, setLocale, t } = useLanguage();
  const s = t.studio;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The portfolio links here with ?lang=pt when it is being read in Portuguese.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("lang") === "pt") {
      setLocale("pt");
    }
  }, [setLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    return () => {
      document.documentElement.lang = "en";
    };
  }, [locale]);

  // Clear over the art at the top, solid once the page moves.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className={styles.page}>
      <a href="#content" className={styles.skip}>
        {s.nav.skip}
      </a>

      <header
        className={`${styles.bar} ${scrolled || open ? styles.barSolid : ""}`}
      >
        <Link
          href="/inkdusk"
          className={styles.brand}
          onClick={() => setOpen(false)}
        >
          <Image
            src="/inkdusk/logo.webp"
            alt={s.logoAlt}
            width={1600}
            height={339}
            priority
            sizes="150px"
          />
        </Link>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="studio-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? s.nav.close : s.nav.menu}
        </button>
        <nav
          id="studio-menu"
          aria-label={s.nav.label}
          className={`${styles.menu} ${open ? styles.menuOpen : ""}`}
        >
          {SECTIONS.map((id) => (
            <Link
              key={id}
              href={`/inkdusk#${id}`}
              onClick={() => setOpen(false)}
            >
              {s.nav[id]}
            </Link>
          ))}
          <div
            className={styles.lang}
            role="group"
            aria-label={t.ui.langSwitcherLabel}
          >
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main id="content">{children}</main>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <Image
            src="/inkdusk/logo.webp"
            alt=""
            width={1600}
            height={339}
            sizes="220px"
            className={styles.footerLogo}
          />
          <div>
            <h2>{s.gamesTitle}</h2>
            {games.map((game) => (
              <Link key={game.id} href={`/inkdusk/${game.slug}`}>
                {game.name}
              </Link>
            ))}
          </div>
          <div>
            <h2>{s.nav.press}</h2>
            <a href={pressKit.url} download>
              {s.kit.title}
            </a>
          </div>
          <div>
            <h2>{s.contact}</h2>
            <a href={`mailto:${pressEmail}`}>{pressEmail}</a>
            {socials.map((social) => (
              <a key={social.name} href={social.url}>
                {social.name}
              </a>
            ))}
            <Link href="/">{s.portfolioLink}</Link>
          </div>
        </div>
        <p className={styles.legal}>{s.byline}</p>
      </footer>
    </div>
  );
};

const StudioShell = ({ children }: { children: React.ReactNode }) => (
  <LanguageProvider>
    <Shell>{children}</Shell>
  </LanguageProvider>
);

export default StudioShell;
