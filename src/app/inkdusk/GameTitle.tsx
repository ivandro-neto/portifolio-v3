import type { Game } from "@/data/studio";
import styles from "./studio.module.css";

/** A game's name in its own lettering. */
const GameTitle = ({ game }: { game: Game }) => (
  <span
    className={`${styles.gameTitle} ${styles[game.id]}`}
    role="img"
    aria-label={game.name}
  >
    {game.title.map((line) => (
      <span key={line} aria-hidden="true">
        {line}
      </span>
    ))}
  </span>
);

export default GameTitle;
