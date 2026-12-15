import styles from "./Marquee.module.css";

type Props = { items: string[]; className?: string; reverse?: boolean };

/**
 * An interruption between chapters: a line of the author's own words that
 * runs across the page. CSS only (paused under reduced motion); the second
 * copy is aria-hidden so the words are read once.
 */
export default function Marquee({ items, className, reverse }: Props) {
  const row = (hidden?: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={i}>
          <span>{t}</span>
          <span className={styles.sep} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={[styles.marquee, reverse && styles.reverse, className].filter(Boolean).join(" ")}>
      <div className={styles.track}>
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
