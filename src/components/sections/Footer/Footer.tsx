import Logo from "@/components/common/Logo/Logo";
import { books } from "@/data/books";
import { legalPages, plannedPages, primaryNav, type PlannedPage } from "@/data/navigation";
import { contact, site, socials } from "@/data/site";
import styles from "./Footer.module.css";

function Planned({ page }: { page: PlannedPage }) {
  if (page.ready) return <a href={page.href}>{page.label}</a>;
  return (
    <span className={styles.soon}>
      {page.label} <em>Soon</em>
    </span>
  );
}

/**
 * The colophon. Brand, the page's chapters, the ten volumes, planned pages
 * and contact — placeholders until supplied; socials render only from
 * verified URLs in data/site.ts. The name is set into the foot of the page.
 */
export default function Footer() {
  return (
    <footer className={styles.footer} data-tone="dark" id="contact">
      <div className={styles.top}>
        <div className={styles.brand}>
          <Logo stacked />
          <p className={styles.tag}>
            {site.series}. <em>{site.tagline}</em>
          </p>
        </div>

        <nav className={styles.col} aria-label="Footer — this page">
          <h2 className={styles.colTitle}>Explore</h2>
          <ul>
            {primaryNav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.col} aria-label="Footer — the series">
          <h2 className={styles.colTitle}>The ten volumes</h2>
          <ol className={styles.volumes}>
            {books.map((b) => (
              <li key={b.number}>
                <span className={styles.volNum}>{b.roman}</span>
                {b.title ? <a href="#volume-one">{b.title}</a> : <span className={styles.soon}>Title to be announced</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.colTitle}>Contact</h2>
          <ul>
            <li>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <span className={styles.soon}>Contact details coming soon</span>}</li>
            <li>{contact.press ? <a href={`mailto:${contact.press}`}>Press: {contact.press}</a> : <span className={styles.soon}>Press &amp; media — details to follow</span>}</li>
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <h2 className={`${styles.colTitle} ${styles.spaced}`}>Coming pages</h2>
          <ul>
            {plannedPages
              .filter((p) => ["/media", "/contact", "/store"].includes(p.href))
              .map((p) => (
                <li key={p.href}>
                  <Planned page={p} />
                </li>
              ))}
          </ul>
        </div>
      </div>

      <p className={styles.giant} aria-hidden="true">
        Milhouse
      </p>

      <div className={styles.bottom}>
        <p>
          © {site.copyrightYear} {site.author}. All rights reserved.
        </p>
        <p className={styles.colophon}>Set in Instrument Serif, Instrument Sans &amp; IBM Plex Mono · Genesis 1–9, King James Version</p>
        <ul className={styles.legal}>
          {legalPages.map((p) => (
            <li key={p.href}>
              <Planned page={p} />
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
