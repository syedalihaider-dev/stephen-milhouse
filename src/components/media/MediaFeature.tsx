"use client";

import { useState } from "react";
import Image from "next/image";
import { mediaKinds, type MediaItem } from "@/data/media";
import { formatDate } from "@/lib/insights-format";
import styles from "./MediaFeature.module.css";

const embedSrc = (e: NonNullable<MediaItem["embed"]>) =>
  e.provider === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(e.id)}?autoplay=1&rel=0`
    : `https://player.vimeo.com/video/${encodeURIComponent(e.id)}?autoplay=1&dnt=1`;

/**
 * A genuine featured item on the screen. Video loads only when the visitor
 * presses play (no third-party requests before that). Without a supplied
 * still, the screen shows the item's real details in type, never a mock
 * thumbnail. Items without an embed link out to the source.
 */
export default function MediaFeature({ item }: { item: MediaItem }) {
  const [playing, setPlaying] = useState(false);
  const kind = mediaKinds[item.kind];

  if (playing && item.embed) {
    return (
      <iframe
        className={styles.player}
        src={embedSrc(item.embed)}
        title={`${item.title}, ${item.outlet}`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  const details = (
    <span className={styles.details}>
      <span className={styles.kind}>
        {kind.name} · {item.outlet}
      </span>
      <span className={styles.title}>{item.title}</span>
      <span className={styles.meta}>
        <time dateTime={item.date}>{formatDate(item.date)}</time>
        {item.duration && <> · {item.duration}</>}
      </span>
    </span>
  );

  const still = item.image && (
    <Image className={styles.still} src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 992px) 78rem, 100vw" />
  );

  if (item.embed) {
    return (
      <button type="button" className={styles.feature} onClick={() => setPlaying(true)} aria-label={`Play: ${item.title}, ${item.outlet}`}>
        {still}
        <span className={styles.play} aria-hidden="true" />
        {details}
      </button>
    );
  }

  return (
    <a className={styles.feature} href={item.url} target="_blank" rel="noopener noreferrer">
      {still}
      {details}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
