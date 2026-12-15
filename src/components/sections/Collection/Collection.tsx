"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { getLenis, scrollToHash } from "@/lib/store";
import Kicker from "@/components/common/Kicker/Kicker";
import BookObject from "@/components/common/BookObject/BookObject";
import Button from "@/components/common/Button/Button";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import PendingVolume from "./PendingVolume";
import { books, totalVolumes, type Book } from "@/data/books";
import { collection } from "@/data/content";
import { chapter } from "@/data/chapters";
import styles from "./Collection.module.css";

const ch = chapter("collection");
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * V — Ten volumes, one manuscript.
 *
 * Desktop: the volumes stand in one row in space and the camera travels
 * along it as you scroll; the volume in focus steps forward and its record
 * appears. Volume 1 is the real book; the others are unprinted boards
 * until their titles and covers are confirmed (data/books.ts).
 * Touch / reduced motion: a row to swipe; tap a volume to read its record.
 */
export default function Collection() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.head}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const vols = q(`.${styles.vol}`);
        const focus = { f: 0 };
        const place = () => {
          const spacing = Math.min(window.innerWidth * 0.16, 260);
          vols.forEach((v, i) => {
            const d = i - focus.f;
            const ad = Math.abs(d);
            // Volumes already passed fall away quickly, so the heading and the
            // record on the left stay clear.
            gsap.set(v, {
              xPercent: -50,
              yPercent: -50,
              x: d * spacing + Math.sign(d) * Math.min(ad, 1) * spacing * 0.6,
              z: -Math.min(ad, 4) * 150 + (ad < 0.5 ? 60 * (1 - ad * 2) : 0),
              rotateY: gsap.utils.clamp(-58, 58, -d * 38),
              opacity: d < 0 ? Math.max(0, 1 - ad * 0.75) : 1 - Math.min(ad, 5) * 0.14,
              zIndex: 100 - Math.round(ad * 10),
            });
          });
        };
        place();
        let last = 0;
        const tl = scrubTimeline(travel.current!, { scrub: 0.9 });
        tl.to(focus, { f: books.length - 1, duration: 1, ease: "none", onUpdate: () => {
          place();
          const r = Math.round(focus.f);
          if (r !== last) {
            last = r;
            setActive(r);
          }
        } });
        return () => vols.forEach((v) => gsap.set(v, { clearProps: "all" }));
      });
    },
    { scope: root }
  );

  // Touch layout: the volume snapped to the centre becomes the active record.
  useEffect(() => {
    const mq = window.matchMedia(MQ.desktop);
    if (mq.matches) return;
    const row = root.current?.querySelector(`.${styles.row}`);
    if (!row) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { root: row, threshold: 0.7 }
    );
    row.querySelectorAll(`.${styles.vol}`).forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  const select = (i: number) => {
    setActive(i);
    const el = travel.current;
    if (!el) return;
    if (!window.matchMedia(MQ.desktop).matches) {
      el.querySelector<HTMLElement>(`[data-i="${i}"]`)?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + ((el.offsetHeight - window.innerHeight) * i) / (books.length - 1);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const book = books[active];

  return (
    <section id="collection" ref={root} className={styles.section} data-tone="dark" aria-labelledby="collection-title">
      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <header className={styles.head}>
            <Kicker numeral={ch.numeral}>{collection.label}</Kicker>
            <h2 id="collection-title" className={styles.title} data-rise="">
              Ten volumes.
              <em> One continuous manuscript.</em>
            </h2>
            <p className={styles.lede} data-rise="">
              {collection.lede}
            </p>
          </header>

          <p className={styles.counter} aria-hidden="true">
            <span>{pad(active + 1)}</span>
            <span className={styles.counterOf}>/ {pad(totalVolumes)}</span>
          </p>

          <div className={styles.space}>
            <ol className={styles.row} aria-label="The ten volumes">
              {books.map((b, i) => (
                <li key={b.slug} className={`${styles.vol} ${b.assets ? styles.lead : ""}`} data-i={i}>
                  <button
                    type="button"
                    className={styles.volButton}
                    aria-pressed={i === active}
                    aria-label={`Volume ${b.number}${b.title ? ` — ${b.title}` : " — title to be announced"}`}
                    onClick={() => select(i)}
                  >
                    {b.assets ? <BookObject assets={b.assets} className={styles.bookObj} /> : <PendingVolume book={b} />}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.record} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={book.slug}
                className={styles.recordInner}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <Record book={book} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Record({ book }: { book: Book }) {
  const [from, to] = book.manuscriptPages;
  return (
    <>
      <p className={styles.recordVol}>
        Volume <span>{book.roman}</span>
      </p>
      <h3 className={styles.recordTitle}>
        {book.title ?? collection.pending}
        {book.titleLine && <em>{book.titleLine}</em>}
      </h3>
      <dl className={styles.facts}>
        <div>
          <dt>Status</dt>
          <dd>{book.status === "featured" ? "Lead volume · ordering opens soon" : collection.pendingStatus}</dd>
        </div>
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
      </dl>
      {book.status === "featured" && (
        <div className={styles.recordCtas}>
          <OrderButton variant="primary" />
          <Button variant="text" href="#volume-one" onClick={(e) => { e.preventDefault(); scrollToHash("#volume-one"); }}>
            About Volume 1
          </Button>
        </div>
      )}
    </>
  );
}
