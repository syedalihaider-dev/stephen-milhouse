"use client";

import { useRef, useState, type CSSProperties } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import BookObject from "@/components/common/BookObject/BookObject";
import Button from "@/components/common/Button/Button";
import PendingVolume from "@/components/sections/Collection/PendingVolume";
import { books, type Book } from "@/data/books";
import { seriesPage } from "@/data/series";
import styles from "./Ledger.module.css";

/** Last manuscript page across all volumes (from the supplied file names). */
const LAST = Math.max(...books.map((b) => b.manuscriptPages[1]));
const TICKS = [1, 500, 1000, 1500, LAST];
const frac = (page: number) => (page - 1) / (LAST - 1);

/**
 * The ten volumes against the manuscript they divide. The ribbon is the whole
 * working manuscript, page 1 to the last; each volume is drawn at its real
 * page range. Reading down the list lights the volume's place on the ribbon
 * (vertical beside the list on desktop, across the top on smaller screens).
 */
export default function Ledger() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const current = books[active];

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.head}`)[0]);
      q(`.${styles.row}`).forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      riseIn(q(`.${styles.list}`)[0], { start: "top 80%", stagger: 0.06 });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="ledger-title">
      <header className={styles.head}>
        <p className="label" data-rise="">
          {seriesPage.ledgerLabel}
        </p>
        <h2 id="ledger-title" className={styles.title} data-rise="">
          {seriesPage.ledgerTitle}
        </h2>
        <p className={styles.note} data-rise="">
          {seriesPage.ledgerNote}
        </p>
      </header>

      <div className={styles.body}>
        <figure className={styles.ribbonWrap} aria-hidden="true">
          <div className={styles.ribbon}>
            {books.map((b, i) => {
              const [from, to] = b.manuscriptPages;
              const style = { "--from": frac(from), "--to": frac(to), "--tone": i } as CSSProperties;
              return (
                <span key={b.slug} className={styles.segment} style={style} data-on={i === active || undefined} data-real={b.assets ? "" : undefined}>
                  <span className={styles.segNum}>{b.roman}</span>
                </span>
              );
            })}
            {TICKS.map((t) => (
              <span key={t} className={styles.tick} style={{ "--at": frac(t) } as CSSProperties} data-edge={t === 1 ? "start" : t === LAST ? "end" : undefined}>
                <span>{t}</span>
              </span>
            ))}
          </div>
          <figcaption className={styles.readout}>
            <span className={styles.readVol}>Volume {current.roman}</span>
            <span>
              pp. {current.manuscriptPages[0]}–{current.manuscriptPages[1]}
            </span>
          </figcaption>
        </figure>

        <ol className={styles.list}>
          {books.map((b, i) => (
            <li key={b.slug} className={styles.row} data-on={i === active || undefined} data-rise="">
              <Row book={b} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Row({ book }: { book: Book }) {
  const [from, to] = book.manuscriptPages;
  const titleId = `vol-${book.number}-title`;
  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.visual} aria-hidden="true">
        {book.assets ? <BookObject assets={book.assets} className={styles.book} /> : <PendingVolume book={book} className={styles.book} />}
      </div>
      <div className={styles.info}>
        <p className={styles.vol}>Volume {book.roman}</p>
        <h3 id={titleId} className={`${styles.name} ${book.title ? "" : styles.pending}`}>
          {book.title ?? seriesPage.pendingTitle}
          {book.titleLine && <em>{book.titleLine}</em>}
        </h3>
        <dl className={styles.facts}>
          <div>
            <dt>Manuscript</dt>
            <dd>
              pp. {from}–{to}
            </dd>
          </div>
          {book.scripture && (
            <div>
              <dt>Reads</dt>
              <dd>{book.scripture}</dd>
            </div>
          )}
          <div>
            <dt>Status</dt>
            <dd>{book.status === "featured" ? "Lead volume · ordering opens soon" : seriesPage.pendingStatus}</dd>
          </div>
        </dl>
        {book.pageReady && (
          <Button variant="text" href={book.href} className={styles.cta}>
            {`Explore Volume ${book.number}`}
          </Button>
        )}
      </div>
    </article>
  );
}
