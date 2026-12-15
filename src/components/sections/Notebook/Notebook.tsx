"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn } from "@/lib/animations/scroll";
import Kicker from "@/components/common/Kicker/Kicker";
import Words from "@/components/common/Words/Words";
import { insightsCopy as c } from "@/data/content";
import { insights, type InsightKind } from "@/data/insights";
import { chapter } from "@/data/chapters";
import styles from "./Notebook.module.css";

const ch = chapter("insights");
const KIND_LABEL: Record<InsightKind, string> = { insight: "Insight", update: "Project update", media: "Media" };
const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/**
 * IX — The notebook. An editorial index, set on ivory. While data/insights.ts
 * is empty the index lists the three channels that will carry Stephen's
 * writing — each honestly marked "No entries yet" — and a blank ruled page
 * follows the pointer across the rows. Real entries replace the channels
 * automatically (newest first); no sample posts, no invented dates.
 */
export default function Notebook() {
  const root = useRef<HTMLElement>(null);
  const latest = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(root.current!);
      const sheet = q(`.${styles.sheet}`)[0];
      const list = q(`.${styles.index}`)[0] as HTMLElement | undefined;
      if (!sheet || !list || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const xTo = gsap.quickTo(sheet, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(sheet, "y", { duration: 0.6, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = list.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
      };
      const enter = () => gsap.to(sheet, { autoAlpha: 1, scale: 1, rotate: -3, duration: 0.5, ease: "rise" });
      const leave = () => gsap.to(sheet, { autoAlpha: 0, scale: 0.9, rotate: 0, duration: 0.4 });
      list.addEventListener("pointermove", move);
      list.addEventListener("pointerenter", enter);
      list.addEventListener("pointerleave", leave);
      return () => {
        list.removeEventListener("pointermove", move);
        list.removeEventListener("pointerenter", enter);
        list.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root }
  );

  return (
    <section id="insights" ref={root} className={styles.section} data-tone="light" aria-labelledby="insights-title">
      <header className={styles.head}>
        <Kicker numeral={ch.numeral} tone="light">
          {c.label}
        </Kicker>
        <Words as="h2" id="insights-title" className={styles.title} text={c.title} accent={["notebook"]} />
        <p className={styles.lede} data-rise="">
          {c.lede}
        </p>
      </header>

      <div className={styles.index}>
        <div className={styles.cols} aria-hidden="true">
          <span>No.</span>
          <span>{latest.length ? "Entry" : "Channel"}</span>
          <span>{latest.length ? "Type" : "Carries"}</span>
          <span>{latest.length ? "Published" : "Status"}</span>
        </div>
        <ol>
          {latest.length
            ? latest.map((item, i) => (
                <li key={item.slug} className={styles.row} data-rise="">
                  <a href={item.href} className={styles.rowLink}>
                    <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.name}>{item.title}</span>
                    <span className={styles.carries}>{KIND_LABEL[item.kind]}</span>
                    <span className={styles.status}>
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                    </span>
                  </a>
                </li>
              ))
            : c.channels.map((channel, i) => (
                <li key={channel.name} className={styles.row} data-rise="">
                  <div className={styles.rowLink}>
                    <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.name}>{channel.name}</span>
                    <span className={styles.carries}>{channel.note}</span>
                    <span className={styles.status}>{c.empty}</span>
                  </div>
                </li>
              ))}
        </ol>

        {/* The blank page that follows the pointer (decorative). */}
        <div className={styles.sheet} aria-hidden="true">
          <span className={styles.sheetHead}>Notebook · page 1</span>
          <span className={styles.lines} />
          <span className={styles.sheetEmpty}>Awaiting the first entry</span>
        </div>
      </div>
    </section>
  );
}
