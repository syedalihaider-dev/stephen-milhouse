import type { Book } from "@/data/books";
import styles from "./PendingVolume.module.css";

/**
 * A volume whose title and cover are not yet confirmed: shown as an
 * unprinted, blind-stamped board (numeral only) — never as an invented cover.
 */
export default function PendingVolume({ book }: { book: Book }) {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.book}>
        <div className={`${styles.face} ${styles.front}`}>
          <span className={styles.vol}>Vol.</span>
          <span className={styles.numeral}>{book.roman}</span>
          <span className={styles.rule} />
          <span className={styles.pending}>Unprinted</span>
        </div>
        <div className={`${styles.face} ${styles.spine}`}>
          <span>{book.roman}</span>
        </div>
        <div className={`${styles.face} ${styles.edge}`} />
      </div>
    </div>
  );
}
