import styles from "./Logo.module.css";

type Props = { className?: string; stacked?: boolean };

/**
 * The wordmark: the author's name in inscriptional capitals (Cinzel), the
 * letterform family of the Volume 1 cover. "W." is the one gilded mark.
 * Inline in the header; stacked, with a fine gilt rule, in the footer.
 * No symbol: the name carries the identity.
 */
export default function Logo({ className, stacked }: Props) {
  if (stacked) {
    return (
      <span className={[styles.logo, styles.stacked, className].filter(Boolean).join(" ")}>
        <span className={styles.line}>
          Stephen <span className={styles.initial}>W.</span>
        </span>
        <span className={styles.rule} aria-hidden="true" />
        <span className={styles.line}>Milhouse</span>
      </span>
    );
  }
  return (
    <span className={[styles.logo, className].filter(Boolean).join(" ")}>
      Stephen <span className={styles.initial}>W.</span> Milhouse
    </span>
  );
}
