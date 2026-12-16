import type { CSSProperties } from "react";
import type { BookAssets } from "@/data/books";
import styles from "./BookObject.module.css";

type Props = {
  assets: BookAssets;
  /** Accessible description; omit when decorative. */
  alt?: string;
  className?: string;
  /** Load the front cover eagerly (hero). */
  priority?: boolean;
  style?: CSSProperties;
};

/**
 * A real 3D book in CSS, built from the supplied wraparound cover: front,
 * spine and back are crops of the same artwork, so every face is genuine.
 * Size with `--book-h`; pose with `--ry` / `--rx` / `--rz` (any CSS angle).
 * Proportions come from the cover crops (1080 × 1532, spine 139).
 */
export default function BookObject({ assets, alt, className, priority, style }: Props) {
  const vars = {
    "--ratio": assets.width / assets.height,
    "--depth-ratio": assets.spineWidth / assets.height,
    ...style,
  } as CSSProperties;

  return (
    <div
      className={[styles.scene, className].filter(Boolean).join(" ")}
      style={vars}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
    >
      <div className={styles.book}>
        <div className={`${styles.face} ${styles.front}`}>
          <picture>
            {assets.frontAvif && <source srcSet={assets.frontAvif} type="image/avif" />}
            <img
              src={assets.front}
              alt=""
              width={assets.width}
              height={assets.height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              decoding="async"
              draggable={false}
            />
          </picture>
          <span className={styles.sheen} />
        </div>
        <div className={`${styles.face} ${styles.back}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assets.back} alt="" width={assets.width} height={assets.height} loading="lazy" decoding="async" draggable={false} />
        </div>
        <div className={`${styles.face} ${styles.spine}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assets.spine} alt="" width={assets.spineWidth} height={assets.height} loading="lazy" decoding="async" draggable={false} />
        </div>
        <div className={`${styles.face} ${styles.edge}`} />
        <div className={`${styles.face} ${styles.top}`} />
        <div className={`${styles.face} ${styles.bottom}`} />
      </div>
      <span className={styles.shadow} />
    </div>
  );
}
