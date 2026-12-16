import Link from "next/link";
import styles from "./Related.module.css";

export type RelatedLink = { label: string; href: string; note: string };

/**
 * Where to go next: a row of large serif links. Plain HTML, no motion
 * beyond the hover rule — it closes a page, it does not perform.
 */
export default function Related({ label, title, links }: { label: string; title: string; links: RelatedLink[] }) {
  return (
    <section className={styles.section} data-tone="dark" aria-labelledby="related-title">
      <p className="label">{label}</p>
      <h2 id="related-title" className={styles.title}>
        {title}
      </h2>
      <ul className={styles.list}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={styles.link}>
              <span className={styles.name}>{l.label}</span>
              <span className={styles.note}>{l.note}</span>
              <span className={styles.arrow} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
