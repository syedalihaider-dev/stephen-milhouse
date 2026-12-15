"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cite, genesisOpenings, insideVolume, type Folio } from "@/data/content";
import styles from "./Page.module.css";

export type PageData =
  | { kind: "title"; label: string; lines: string[] }
  | { kind: "folio"; label: string; folio: Folio }
  | { kind: "end"; label: string };

type Props = { page: PageData; index: number; side?: "left" | "right" };

/** One manuscript page, typeset like the book it will become. */
export default function Page({ page, index, side = "right" }: Props) {
  return (
    <article id={`pg-${index}`} className={`${styles.page} ${side === "left" ? styles.left : styles.right}`} aria-label={page.label}>
      <p className={styles.runhead} aria-hidden="true">
        <span>I Know Where GOD Lives</span>
        <span>Vol 1.</span>
      </p>
      <div className={styles.body}>
        {page.kind === "title" && <TitlePage lines={page.lines} />}
        {page.kind === "folio" && <FolioPage folio={page.folio} />}
        {page.kind === "end" && <EndPage />}
      </div>
      <p className={styles.folio} aria-hidden="true">
        {index === 0 ? "i" : index + 1}
      </p>
    </article>
  );
}

function TitlePage({ lines }: { lines: string[] }) {
  const [title, sub, by, scope, vol] = lines;
  return (
    <div className={styles.title}>
      <p className={styles.titleMain}>{title}</p>
      <p className={styles.titleSub}>{sub}</p>
      <span className={styles.titleRule} aria-hidden="true" />
      <p className={styles.titleBy}>{by}</p>
      <p className={styles.titleScope}>
        {scope}
        <br />
        {vol}
      </p>
      <p className={styles.src}>Title page — Manuscript, Volume 1</p>
    </div>
  );
}

function FolioPage({ folio }: { folio: Folio }) {
  if (folio.kind === "genesis") return <GenesisPage label={folio.label} meta={folio.meta} />;
  return (
    <div className={`${styles.folioPage} ${styles[`k_${folio.kind}`]}`}>
      <h3 className={styles.section}>{folio.label}</h3>
      {folio.kind === "poem" && folio.lines ? (
        <figure className={styles.poem}>
          {folio.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          <figcaption className={styles.src}>{folio.meta}</figcaption>
        </figure>
      ) : (
        folio.extract && (
          <figure className={styles.extract}>
            <blockquote>{folio.extract.text}</blockquote>
            <figcaption className={styles.src}>{cite(folio.extract.source)}</figcaption>
          </figure>
        )
      )}
    </div>
  );
}

/** The chapters Volume 1 reads: choose one to see how it opens (KJV). */
function GenesisPage({ label, meta }: { label: string; meta?: string }) {
  const [chapter, setChapter] = useState(1);
  const verse = genesisOpenings.find((g) => g.chapter === chapter)!;
  return (
    <div className={styles.genesis}>
      <h3 className={styles.section}>{label}</h3>
      <div className={styles.chapters} role="group" aria-label="Choose a chapter of Genesis">
        {genesisOpenings.map((g) => (
          <button key={g.chapter} type="button" aria-pressed={g.chapter === chapter} onClick={() => setChapter(g.chapter)}>
            {g.chapter}
          </button>
        ))}
      </div>
      <div className={styles.verseBox} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={chapter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote>“{verse.text}”</blockquote>
            <figcaption className={styles.src}>Genesis {chapter}:1 · KJV</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {meta && <p className={styles.src}>{meta}</p>}
    </div>
  );
}

function EndPage() {
  return (
    <div className={styles.end}>
      <p className={styles.endLead}>{insideVolume.continues}</p>
      <p className={styles.endVerse}>{insideVolume.continuesVerse}</p>
      <span className={styles.endMark} aria-hidden="true" />
    </div>
  );
}
