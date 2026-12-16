"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn } from "@/lib/animations/scroll";
import Words from "@/components/common/Words/Words";
import { insightsCopy as c } from "@/data/content";
import { insights, type InsightKind } from "@/data/insights";
import styles from "./Notebook.module.css";

const KIND_LABEL: Record<InsightKind, string> = { insight: "Insight", update: "Project update", media: "Media" };
const channelOf = (kind: InsightKind) => Math.max(0, c.channels.findIndex((ch) => ch.kind === kind));
const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

type Row = { key: string; name: string; carries: string; status: React.ReactNode; href?: string; channel: number };

/**
 * The notebook: an editorial index set on ivory. While data/insights.ts is
 * empty it lists the three channels that will carry Stephen's writing, each
 * honestly marked "No entries yet". Real entries replace them automatically
 * (newest first); no sample posts, no invented dates.
 *
 * Each channel is pictured by the book it serves (crops of the supplied
 * Volume 1 cover). With a mouse, a framed print beside the list changes as
 * a row is hovered or focused; on touch screens each row carries its own
 * thumbnail instead.
 */
export default function Notebook() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const latest = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);

  const rows: Row[] = latest.length
    ? latest.map((item) => ({
        key: item.slug,
        name: item.title,
        carries: KIND_LABEL[item.kind],
        status: <time dateTime={item.date}>{formatDate(item.date)}</time>,
        href: item.href,
        channel: channelOf(item.kind),
      }))
    : c.channels.map((ch, i) => ({ key: ch.name, name: ch.name, carries: ch.note, status: c.empty, channel: i }));

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(root.current!);
    },
    { scope: root }
  );

  return (
    <section id="insights" ref={root} className={styles.section} data-tone="light" aria-labelledby="insights-title">
      <header className={styles.head}>
        <Words as="h2" id="insights-title" className={styles.title} text={c.title} accent={["notebook"]} />
        <p className={styles.lede} data-rise="">
          {c.lede}
        </p>
      </header>

      <div className={styles.index}>
        <div className={styles.list}>
          <div className={styles.cols} aria-hidden="true">
            <span>{latest.length ? "Entry" : "Channel"}</span>
            <span>{latest.length ? "Type" : "Carries"}</span>
            <span>{latest.length ? "Published" : "Status"}</span>
          </div>
          <ol>
            {rows.map((row, i) => {
              const image = c.channels[row.channel].image;
              const inner = (
                <>
                  <span className={styles.thumb} aria-hidden="true">
                    <Image src={image.src} alt="" fill sizes="5rem" />
                  </span>
                  <span className={styles.name}>{row.name}</span>
                  <span className={styles.carries}>{row.carries}</span>
                  <span className={styles.status}>{row.status}</span>
                </>
              );
              return (
                <li
                  key={row.key}
                  className={styles.row}
                  data-rise=""
                  data-active={i === active || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  {row.href ? (
                    <a href={row.href} className={styles.rowLink}>
                      {inner}
                    </a>
                  ) : (
                    <div className={styles.rowLink}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {/* The framed print beside the list (pointer devices). */}
        <aside className={styles.preview} aria-hidden="true">
          <div className={styles.frame}>
            {rows.map((row, i) => {
              const image = c.channels[row.channel].image;
              return (
                <div key={row.key} className={styles.layer} data-active={i === active || undefined}>
                  <Image className={styles.layerImg} src={image.src} alt={image.alt} fill sizes="(min-width: 992px) 28vw, 1px" />
                </div>
              );
            })}
          </div>
          <p className={styles.previewCaption}>
            <span className={styles.previewName}>{rows[active]?.name}</span>
            <span className={styles.previewNote}>{c.channels[rows[active]?.channel ?? 0].image.caption}</span>
          </p>
        </aside>
      </div>
    </section>
  );
}
