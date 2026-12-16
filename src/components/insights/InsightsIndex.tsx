"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { MQ } from "@/lib/constants/media";
import Button from "@/components/common/Button/Button";
import ArticleCard, { type CardData } from "./ArticleCard";
import { categories, type ArticleCategory } from "@/data/articles";
import { insightsPage as c } from "@/data/insights-page";
import styles from "./InsightsIndex.module.css";

type Props = {
  items: CardData[];
  /** Slug of the lead piece. */
  featured: string | null;
  /** Departments with at least one piece: filters appear only for these. */
  inUse: ArticleCategory[];
  drafts: boolean;
};

/**
 * The front page. With pieces: the lead story across the page, then the
 * rest in ruled broadsheet columns, filterable by department when more than
 * one department has entries. Without: an honest empty edition, its columns
 * ruled and blank, saying plainly that nothing has been published.
 */
export default function InsightsIndex({ items, featured, inUse, drafts }: Props) {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<ArticleCategory | "all">("all");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        q(`.${styles.colRule}`).forEach((el) =>
          gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: 1.4, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 90%", once: true } })
        );
        q("[data-card], [data-rise]").forEach((el) =>
          gsap.fromTo(el, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: "rise", scrollTrigger: { trigger: el, start: "top 90%", once: true } })
        );
      });
    },
    { scope: root }
  );

  // Re-show cards after a filter change (they may not have scrolled in yet).
  useGSAP(
    () => {
      if (filter === "all") return;
      gsap.fromTo(
        gsap.utils.toArray<HTMLElement>("[data-card]", root.current),
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: "rise", stagger: 0.05, overwrite: true }
      );
    },
    { scope: root, dependencies: [filter] }
  );

  const lead = filter === "all" ? items.find((a) => a.slug === featured) ?? null : null;
  const rest = items.filter((a) => a !== lead && (filter === "all" || a.category === filter));

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="index-title">
      <h2 id="index-title" className="sr-only">
        {items.length ? c.latestLabel : c.empty.title}
      </h2>

      {drafts && (
        <p className={styles.draftBanner} role="note">
          {c.draftBanner}
        </p>
      )}

      {items.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyText} data-rise="">
            <p className={styles.emptyLabel}>{c.empty.label}</p>
            <p className={styles.emptyTitle}>{c.empty.title}</p>
            <p className={styles.emptyNote}>{c.empty.text}</p>
            <Button href="/#newsletter" variant="outline" tone="light">
              {c.empty.notify}
            </Button>
          </div>
          {/* Blank, ruled columns: the shape of the page to come, with nothing pretending to fill it. */}
          <div className={styles.blank} aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className={styles.blankCol}>
                <span className={styles.colRule} />
              </span>
            ))}
          </div>
        </div>
      ) : (
        <>
          {inUse.length > 1 && (
            <div className={styles.filters} role="group" aria-label="Filter by department">
              {(["all", ...inUse] as const).map((f) => (
                <button key={f} type="button" className={styles.filter} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f === "all" ? c.allLabel : categories[f].plural}
                </button>
              ))}
            </div>
          )}

          {lead && (
            <div className={styles.lead}>
              <p className={styles.leadLabel}>{c.featuredLabel}</p>
              <ArticleCard article={lead} lead />
            </div>
          )}

          {rest.length > 0 && (
            <div className={styles.grid}>
              {rest.map((a) => (
                <div key={a.slug} className={styles.cell}>
                  <span className={styles.colRule} aria-hidden="true" />
                  <ArticleCard article={a} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
