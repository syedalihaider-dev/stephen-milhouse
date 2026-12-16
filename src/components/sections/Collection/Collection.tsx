"use client";

import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { scrollToHash } from "@/lib/store";
import BookObject from "@/components/common/BookObject/BookObject";
import Button from "@/components/common/Button/Button";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import PendingVolume from "./PendingVolume";
import { books, volumeOne, type Book } from "@/data/books";
import { collection } from "@/data/content";
import styles from "./Collection.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;
const pagesOf = (b: Book) => b.manuscriptPages[1] - b.manuscriptPages[0] + 1;
/** Volume 1's real spine ratio (spine width ÷ height, from the cover file). */
const SPINE_1 = volumeOne.assets!.spineWidth / volumeOne.assets!.height;

/**
 * Ten volumes, one manuscript: the series presented in the cover's own royal
 * purple and gilt.
 *
 *  - The showcase holds the selected volume: Volume 1 is the real book;
 *    Volumes 2–10 are plain cloth boards with a gilt numeral until their
 *    titles and covers are confirmed (data/books.ts). Nothing is invented.
 *  - The shelf holds all ten spines. Volume 1 is its real spine; each spine's
 *    thickness follows that volume's manuscript page count.
 *  - Hover, focus or tap a spine to bring its record forward.
 */
export default function Collection() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const book = books[active];

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.head}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const shelf = q(`.${styles.shelf}`)[0];
        gsap.fromTo(
          q(`.${styles.spine}`),
          { yPercent: 18, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "rise", stagger: 0.06, scrollTrigger: { trigger: shelf, start: "top 85%", once: true } }
        );
        gsap.fromTo(
          q(`.${styles.showcase}`),
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 1.4, ease: "rise", scrollTrigger: { trigger: q(`.${styles.showcase}`)[0], start: "top 85%", once: true } }
        );
        gsap.fromTo(
          q(`.${styles.record}`),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1.1, ease: "rise", scrollTrigger: { trigger: shelf, start: "top 80%", once: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="collection" ref={root} className={styles.section} data-tone="dark" aria-labelledby="collection-title">
      <header className={styles.head}>
        <h2 id="collection-title" className={styles.title} data-rise="">
          Ten volumes.
          <em> One continuous manuscript.</em>
        </h2>
        <p className={styles.lede} data-rise="">
          {collection.lede}
        </p>
      </header>

      <div className={styles.layout}>
        {/* The selected volume, in the light. */}
        <div className={styles.showcase} aria-hidden="true">
          <div className={styles.halo} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={book.slug}
              className={styles.object}
              initial={{ opacity: 0, y: 24, rotateY: -12 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              exit={{ opacity: 0, y: -12, rotateY: 8 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {book.assets ? <BookObject assets={book.assets} className={styles.lead} /> : <PendingVolume book={book} className={styles.board} />}
            </motion.div>
          </AnimatePresence>
          <div className={styles.plinth} />
        </div>

        <div className={styles.side}>
          {/* The shelf: ten spines; widths follow the manuscript. */}
          <div className={styles.shelfWrap}>
            <ol className={styles.shelf} aria-label="The ten volumes">
              {books.map((b, i) => {
                const ratio = b.assets ? SPINE_1 : SPINE_1 * (0.5 + (0.5 * pagesOf(b)) / pagesOf(volumeOne));
                const style = { "--ratio": ratio, "--tone": i } as CSSProperties;
                return (
                  <li key={b.slug} className={styles.spineItem}>
                    <button
                      type="button"
                      className={`${styles.spine} ${b.assets ? styles.spineReal : styles.spineCloth}`}
                      style={style}
                      aria-pressed={i === active}
                      aria-label={`Volume ${b.number}${b.title ? `: ${b.title}` : ", title to be announced"}`}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    >
                      {b.assets ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={b.assets.spine} alt="" width={b.assets.spineWidth} height={b.assets.height} loading="lazy" decoding="async" draggable={false} />
                      ) : (
                        <>
                          <span className={styles.band} aria-hidden="true" />
                          <span className={styles.spineNum} aria-hidden="true">
                            Volume {b.roman}
                          </span>
                          <span className={`${styles.band} ${styles.bandLow}`} aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className={styles.ledge} aria-hidden="true" />
            <p className={styles.shelfNote}>Spine widths follow each volume’s manuscript page count.</p>
          </div>

          {/* The record of the selected volume. */}
          <div className={styles.record} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={book.slug}
                className={styles.recordInner}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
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
        Volume <span className={styles.recordNum}>{book.roman}</span>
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
