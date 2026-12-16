import Link from "next/link";
import { categories, type Article } from "@/data/articles";
import { articlePage as c } from "@/data/insights-page";
import { articleHref } from "@/lib/insights-format";
import styles from "./ArticleNav.module.css";

/**
 * Previous and next pieces, as two halves of a turned page, with a quiet
 * link back to the index between them. A side with no piece is left blank
 * rather than filled.
 */
export default function ArticleNav({ prev, next }: { prev: Article | null; next: Article | null }) {
  const side = (a: Article | null, dir: "prev" | "next") =>
    a ? (
      <Link href={articleHref(a.slug)} className={`${styles.side} ${styles[dir]}`} rel={dir}>
        <span className={styles.dir}>{dir === "prev" ? c.prevLabel : c.nextLabel}</span>
        <span className={styles.title}>{a.title}</span>
        <span className={styles.cat}>{categories[a.category].name}</span>
      </Link>
    ) : (
      <span className={`${styles.side} ${styles.blank}`} aria-hidden="true" />
    );

  return (
    <nav className={styles.nav} aria-label="More insights" data-tone="light">
      <div className={styles.pair}>
        {side(prev, "prev")}
        {side(next, "next")}
      </div>
      <Link href="/insights" className={styles.back}>
        {c.backLabel}
      </Link>
    </nav>
  );
}
