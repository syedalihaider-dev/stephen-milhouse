import Image from "next/image";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { categories, type Article, type Block } from "@/data/articles";
import { cite } from "@/data/content";
import { articlePage as c, insightsPage } from "@/data/insights-page";
import { formatDate } from "@/lib/insights-format";
import Reveal from "./Reveal";
import ReadingProgress from "./ReadingProgress";
import styles from "./ArticleView.module.css";

function BlockView({ block, first }: { block: Block; first: boolean }) {
  switch (block.type) {
    case "p":
      return <p className={`${styles.p} ${first ? styles.opening : ""}`}>{block.text}</p>;
    case "h2":
      return <h2 className={styles.h2}>{block.text}</h2>;
    case "pull":
      return (
        <blockquote className={styles.pull}>
          <p>{block.text}</p>
        </blockquote>
      );
    case "scripture":
      return (
        <figure className={styles.scripture}>
          <blockquote>{block.text}</blockquote>
          <figcaption>{block.ref}</figcaption>
        </figure>
      );
    case "note":
      return (
        <aside className={styles.note} aria-label={block.label}>
          <p className={styles.noteLabel}>{block.label}</p>
          <p>{block.text}</p>
        </aside>
      );
  }
}

/**
 * The reading page: a quiet single column on paper. The masthead's double
 * rule carries over, the opening paragraph takes a drop cap, pulled lines
 * hang into the margin on wide screens, scripture is centred in italic,
 * and site-written notes are boxed and labelled so they are never mistaken
 * for the author's words. Sources close the piece.
 */
export default function ArticleView({ article, trail, minutes }: { article: Article; trail: Crumb[]; minutes: number }) {
  const cat = categories[article.category];
  const firstP = article.body.findIndex((b) => b.type === "p");
  const draft = article.status === "draft";

  return (
    <article className={styles.article} data-tone="light">
      <ReadingProgress target="article-body" />

      <Reveal className={styles.head} start="top 95%">
        <div className={styles.crumbs}>
          <Breadcrumbs trail={trail} />
        </div>
        {draft && (
          <p className={styles.draftBanner} role="note" data-rise="">
            {insightsPage.draftBanner}
          </p>
        )}
        <span className={styles.rule} aria-hidden="true" />
        <p className={styles.kicker} data-rise="">
          {cat.name}
        </p>
        <h1 className={styles.title} data-rise="">
          {article.title}
        </h1>
        <p className={styles.standfirst} data-rise="">
          {article.standfirst}
        </p>
        <p className={styles.meta} data-rise="">
          <span>By {article.author}</span>
          <span className={styles.dot} aria-hidden="true" />
          {article.publishedAt ? <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> : <span>{c.draftLabel}</span>}
          <span className={styles.dot} aria-hidden="true" />
          <span>{minutes} min read</span>
        </p>
        <span className={`${styles.rule} ${styles.ruleThin}`} aria-hidden="true" />
      </Reveal>

      {article.image && (
        <figure className={styles.figure}>
          <div className={styles.figureMedia} style={{ aspectRatio: `${article.image.width} / ${article.image.height}` }}>
            <Image src={article.image.src} alt={article.image.alt} fill priority sizes="(min-width: 992px) 70vw, 100vw" />
          </div>
          {article.image.credit && <figcaption>{article.image.credit}</figcaption>}
        </figure>
      )}

      <div id="article-body" className={styles.body}>
        {article.body.map((b, i) => (
          <BlockView key={i} block={b} first={i === firstP} />
        ))}
      </div>

      <footer className={styles.foot}>
        <p className={styles.footLabel}>{c.sourcesLabel}</p>
        <ul className={styles.sources}>
          {article.sources.map((s, i) => (
            <li key={i}>{cite(s)}</li>
          ))}
        </ul>
        {article.siteWritten && article.siteWritten.length > 0 && (
          <p className={styles.siteWritten}>
            {c.siteWrittenNote} {article.siteWritten.map((k) => c.siteWrittenParts[k]).join(", ")}.
          </p>
        )}
      </footer>
    </article>
  );
}
