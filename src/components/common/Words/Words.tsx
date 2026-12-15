import { Fragment, type ElementType } from "react";
import styles from "./Words.module.css";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Words to set in the accent style (exact match, case-sensitive). */
  accent?: string[];
  id?: string;
};

/**
 * Splits text into masked words for GSAP reveals (see lib/animations/scroll →
 * revealWords). Server-rendered, so there is no layout shift and the text is
 * complete without JavaScript; spaces are kept for copy-paste and screen readers.
 */
export default function Words({ text, as: Tag = "span", className, accent = [], id }: Props) {
  const parts = text.split(" ");
  return (
    <Tag className={className} id={id}>
      {parts.map((w, i) => (
        <Fragment key={i}>
          <span className={styles.mask}>
            <span data-w="" className={accent.includes(w.replace(/[.,?!’”“]/g, "")) ? `${styles.word} ${styles.accent}` : styles.word}>
              {w}
            </span>
          </span>
          {i < parts.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
