import type { CSSProperties } from "react";
import type { Book } from "@/data/books";
import styles from "./PendingVolume.module.css";

/**
 * A volume whose title and cover are not yet confirmed: a plain cloth board
 * in the series' purple, its numeral stamped in gilt — never an invented
 * cover. Size with `--book-h`.
 */
export default function PendingVolume({ book, className }: { book: Book; className?: string }) {
  const style = { "--tone": book.number - 1 } as CSSProperties;
  return (
    <div className={[styles.scene, className].filter(Boolean).join(" ")} style={style} aria-hidden="true">
      <div className={styles.book}>
        <div className={`${styles.face} ${styles.front}`}>
          <span className={styles.frame} />
          <span className={styles.vol}>Volume</span>
          <span className={styles.numeral}>{book.roman}</span>
          <span className={styles.rule} />
          <span className={styles.pending}>Forthcoming</span>
        </div>
        <div className={`${styles.face} ${styles.spine}`}>
          <span>{book.roman}</span>
        </div>
        <div className={`${styles.face} ${styles.edge}`} />
      </div>
      <span className={styles.shadow} />
    </div>
  );
}
