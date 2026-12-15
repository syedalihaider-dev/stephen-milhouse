import styles from "./Logo.module.css";

/**
 * The monogram: a 2 : 3 frame (the 6 × 9 trim of a book), a horizon line
 * (Genesis 1:6, the firmament that divides), and one point of light that is
 * deliberately off-centre — it is not where you think. No religious symbol,
 * no letters to misread at small sizes.
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg className={[styles.mark, className].filter(Boolean).join(" ")} viewBox="0 0 40 60" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="38" height="58" stroke="currentColor" strokeWidth="1.6" />
      <path d="M1 38.5h38" stroke="currentColor" strokeWidth="1.2" />
      <circle className={styles.light} cx="27.5" cy="24" r="3.4" />
    </svg>
  );
}

type Props = { className?: string; stacked?: boolean };

/** Monogram + typographic wordmark ("W." is the one italic, gilded letter). */
export default function Logo({ className, stacked }: Props) {
  return (
    <span className={[styles.logo, stacked && styles.stacked, className].filter(Boolean).join(" ")}>
      <Monogram />
      <span className={styles.word}>
        Stephen <em>W.</em> Milhouse
      </span>
    </span>
  );
}
