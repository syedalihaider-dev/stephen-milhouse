import Link from "next/link";
import ContactForm from "./ContactForm";
import { contactPage as c } from "@/data/contact";
import styles from "./Correspondence.module.css";

/**
 * The writing desk: on charcoal, a narrow column of notes for particular
 * kinds of message beside the letter itself. The letter comes first in
 * reading order; on wide screens the notes sit to its left and stay in view.
 */
export default function Correspondence({ privacyHref }: { privacyHref: string | null }) {
  return (
    <section id="write" className={styles.section} data-tone="dark" aria-label="Write your message">
      <div className={styles.desk}>
        <ContactForm privacyHref={privacyHref} />
      </div>
      <aside className={styles.aside}>
        <p className={`label ${styles.label}`}>{c.form.label}</p>
        <h2 id="write-title" className={styles.title}>
          {c.aside.title}
        </h2>
        <dl className={styles.notes}>
          {c.aside.notes.map((n) => (
            <div key={n.title} className={styles.note}>
              <dt>{n.title}</dt>
              <dd>
                {n.text}
                {"link" in n && n.link && (
                  <>
                    {" "}
                    <Link href={n.link.href}>{n.link.label}</Link>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
