"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Button from "@/components/common/Button/Button";
import { volumeOne, volumeOneAssets, totalVolumes } from "@/data/books";
import { cite, featured } from "@/data/content";
import { contact, purchase, site } from "@/data/site";
import { pressResources } from "@/data/media";
import { mediaPage as c } from "@/data/insights-page";
import styles from "./PressRoom.module.css";

const words = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/**
 * For journalists, on paper: the Volume 1 cover beside a fact sheet built
 * only from confirmed data, the back-cover description, the press
 * resources with their true status (nothing downloadable until it exists
 * and is approved) and the press contact, or an honest note that it is not
 * yet confirmed. The cover turns to face the reader as the section arrives.
 */
export default function PressRoom() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(root.current!, { stagger: 0.07 });
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and (min-width: 768px)`, () => {
        gsap.fromTo(
          q(`.${styles.book}`),
          { rotateY: -24, rotateX: 4 },
          { rotateY: -6, rotateX: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 0.8 } }
        );
      });
    },
    { scope: root }
  );

  const facts: [string, string][] = [
    ["Author", site.author],
    ["Series", site.series],
    ["Volumes", `${words[totalVolumes - 1] ?? totalVolumes}, from one continuous manuscript`],
    ["Volume 1", `${volumeOne.titleLine} (working title)`],
    ["Scripture", volumeOne.scripture ?? ""],
    ["Availability", purchase.status === "available" ? "On sale" : "Not yet on sale"],
  ];

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="press-title">
      <div className={styles.cover}>
        <div className={styles.book}>
          <Image
            src={volumeOneAssets.front}
            alt={`Front cover of Volume 1, ${site.series}`}
            width={volumeOneAssets.width}
            height={volumeOneAssets.height}
            sizes="(min-width: 992px) 30vw, (min-width: 768px) 40vw, 70vw"
          />
        </div>
        <p className={styles.caption}>Volume 1, front cover</p>
      </div>

      <div className={styles.text}>
        <p className={styles.label} data-rise="">
          {c.journalists.label}
        </p>
        <h2 id="press-title" className={styles.title} data-rise="">
          {c.journalists.title}
        </h2>
        <p className={styles.lede} data-rise="">
          {c.journalists.lede}
        </p>

        <h3 className={styles.sub} data-rise="">
          {c.journalists.factsLabel}
        </h3>
        <dl className={styles.facts} data-rise="">
          {facts.map(([k, v]) => (
            <div key={k} className={styles.fact}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <h3 className={styles.sub} data-rise="">
          {c.journalists.aboutLabel}
        </h3>
        <figure className={styles.about} data-rise="">
          <blockquote>{featured.description[0].text}</blockquote>
          <figcaption>{cite(featured.description[0].source)}</figcaption>
        </figure>

        <h3 className={styles.sub} data-rise="">
          {c.journalists.resourcesLabel}
        </h3>
        <ul className={styles.resources} data-rise="">
          {pressResources.map((r) => (
            <li key={r.label} className={styles.resource} data-status={r.status}>
              <span className={styles.resName}>
                {r.href && r.status === "available" ? <a href={r.href}>{r.label}</a> : r.label}
              </span>
              <span className={styles.resDetail}>{r.detail}</span>
              <span className={styles.resStatus}>{c.journalists.status[r.status]}</span>
            </li>
          ))}
        </ul>

        <div className={styles.contact} data-rise="">
          <h3 className={styles.sub}>{c.journalists.contactLabel}</h3>
          {contact.press ? (
            <a className={styles.mail} href={`mailto:${contact.press}`}>
              {contact.press}
            </a>
          ) : (
            <>
              <p className={styles.pending}>{c.journalists.contactPending}</p>
              <Button href="/#newsletter" variant="outline" tone="light">
                {c.journalists.notify}
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
