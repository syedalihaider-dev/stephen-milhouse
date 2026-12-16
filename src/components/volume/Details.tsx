import OrderButton from "@/components/common/OrderDialog/OrderButton";
import { books, volumeOne } from "@/data/books";
import { site } from "@/data/site";
import { volumeOnePage } from "@/data/volume-one";
import styles from "./Details.module.css";

/**
 * Verified details only. ISBN, publisher, formats, page count, price and
 * date are not listed until confirmed — there are no placeholders for them.
 */
export default function Details() {
  const [from, to] = volumeOne.manuscriptPages;
  const rows: { term: string; value: string; note?: string }[] = [
    { term: "Series", value: site.series },
    { term: "Volume", value: `${volumeOne.number} of ${books.length}` },
    { term: "Author", value: site.author },
    { term: "Working title", value: `${volumeOne.title}: ${volumeOne.titleLine}` },
    { term: "Subtitle", value: volumeOne.subtitle!, note: "Proposed, awaiting the author’s confirmation" },
    { term: "Reads", value: "Genesis Chapters 1–9, King James Version, with Strong’s Dictionary" },
    { term: "Manuscript", value: `pp. ${from}–${to} of the working manuscript` },
  ];

  return (
    <section className={styles.section} data-tone="dark" aria-labelledby="details-title">
      <h2 id="details-title" className={`label ${styles.label}`}>
        {volumeOnePage.detailsLabel}
      </h2>
      <dl className={styles.list}>
        {rows.map((r) => (
          <div key={r.term} className={styles.row}>
            <dt>{r.term}</dt>
            <dd>
              {r.value}
              {r.note && <span className={styles.note}>{r.note}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.foot}>
        <p className={styles.footNote}>{volumeOnePage.detailsNote}</p>
        <OrderButton variant="outline" />
      </div>
    </section>
  );
}
