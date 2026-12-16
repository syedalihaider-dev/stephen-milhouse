"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { lockScroll, scrollToHash, ui, useUi } from "@/lib/store";
import { volumeOne } from "@/data/books";
import { featured } from "@/data/content";
import Button from "../Button/Button";
import styles from "./OrderDialog.module.css";

/**
 * Honest pending state for "Order Volume 1": no checkout, no retailer links
 * and no prices until the client confirms purchasing arrangements.
 */
export default function OrderDialog() {
  const open = useUi((s) => s.orderOpen);
  const panel = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    lockScroll(true);
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") ui.set({ orderOpen: false });
      if (e.key !== "Tab" || !panel.current) return;
      // Keep focus inside the dialog.
      const f = panel.current.querySelectorAll<HTMLElement>("button, a[href]");
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      returnFocus.current?.focus?.();
    };
  }, [open]);

  const close = () => ui.set({ orderOpen: false });
  // The sign-up form lives on the homepage.
  const toNewsletter = () => {
    close();
    if (document.querySelector("#newsletter")) window.setTimeout(() => scrollToHash("#newsletter"), 120);
    else router.push("/#newsletter");
  };

  const cover = volumeOne.assets!;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={close}
        >
          <motion.div
            ref={panel}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-title"
            aria-describedby="order-desc"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.cover}>
              <Image src={cover.front} alt="" width={cover.width} height={cover.height} sizes="160px" />
            </div>
            <div className={styles.body}>
              <p className="label">Volume 1 · {volumeOne.title}</p>
              <h2 id="order-title" className={styles.title}>
                Ordering opens soon
              </h2>
              <p id="order-desc" className={styles.text}>
                {featured.pendingNote} Nothing can be purchased on this site yet, and no payment details are ever requested here.
              </p>
              <div className={styles.actions}>
                <Button variant="primary" onClick={toNewsletter} data-autofocus>
                  Get notified
                </Button>
                <Button variant="text" onClick={close}>
                  Close
                </Button>
              </div>
            </div>
            <button className={styles.close} onClick={close} aria-label="Close dialog">
              <span />
              <span />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
