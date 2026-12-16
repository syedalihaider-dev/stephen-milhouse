import Link from "next/link";
import Image from "next/image";
import { categories, type Article } from "@/data/articles";
import { articlePage } from "@/data/insights-page";
import { articleHref, formatDate } from "@/lib/insights-format";
import styles from "./ArticleCard.module.css";

/** What a card needs: the article without its body, plus reading time. */
export type CardData = Omit<Article, "body" | "sources"> & { minutes: number };

/**
 * One piece in the listing, set like a column of a broadsheet: department
 * kicker, a large serif headline, the standfirst and a dated foot. The lead
 * variant spans the page with the headline at display size. Images appear
 * only when an approved one is supplied; the card never fakes one.
 */
export default function ArticleCard({ article, lead = false }: { article: CardData; lead?: boolean }) {
  const cat = categories[article.category];
  const Heading = lead ? "h2" : "h3";
  return (
    <article className={`${styles.card} ${lead ? styles.lead : ""}`} data-category={article.category} data-card="">
      {article.image && (
        <div className={styles.media} style={{ aspectRatio: `${article.image.width} / ${article.image.height}` }}>
          <Image src={article.image.src} alt={article.image.alt} fill sizes={lead ? "(min-width: 992px) 50vw, 100vw" : "(min-width: 992px) 30vw, 100vw"} />
        </div>
      )}
      <div className={styles.text}>
        <p className={styles.kicker}>
          <span>{cat.name}</span>
          {article.status === "draft" && <span className={styles.draft}>{articlePage.draftLabel}</span>}
        </p>
        <Heading className={styles.title}>
          <Link href={articleHref(article.slug)} className={styles.link}>
            {article.title}
          </Link>
        </Heading>
        <p className={styles.standfirst}>{article.standfirst}</p>
        <p className={styles.meta}>
          {article.publishedAt ? <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> : <span>Not yet published</span>}
          <span aria-hidden="true" className={styles.dot} />
          <span>{article.minutes} min read</span>
        </p>
      </div>
    </article>
  );
}
