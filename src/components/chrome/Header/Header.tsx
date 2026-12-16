"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/common/Logo/Logo";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import { homeHash, primaryNav } from "@/data/navigation";
import { volumeOne } from "@/data/books";
import { site } from "@/data/site";
import { lockScroll, scrollToHash, ui, useUi } from "@/lib/store";
import styles from "./Header.module.css";

const EASE = [0.76, 0, 0.24, 1] as const;
const MotionLink = motion.create(Link);

/**
 * Fixed chrome: monogram + wordmark, the order action and a menu. It hides
 * while reading down, returns on the way up, and flips to ink over the
 * ivory chapters (sections with data-tone="light").
 */
export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const menuOpen = useUi((s) => s.menuOpen);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 500);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which chapter sits under the header band? Re-read on every page.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    if (!sections.length) return;
    const active = new Map<Element, boolean>();
    const update = () => {
      const current = sections.find((s) => active.get(s));
      setLight(current?.dataset.tone === "light");
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => active.set(e.target, e.isIntersecting));
        update();
      },
      { rootMargin: "-38px 0px -94% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    // Chapters whose tone changes mid-scroll (data-tone-live) announce it.
    window.addEventListener("swm:tone", update);
    return () => {
      io.disconnect();
      window.removeEventListener("swm:tone", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && ui.set({ menuOpen: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [menuOpen]);

  // Homepage chapters scroll smoothly when already on the homepage;
  // everything else is a normal page navigation.
  const go = (href: string) => (e: React.MouseEvent) => {
    const hash = href === "/" ? "#top" : homeHash(href);
    const wasOpen = ui.get().menuOpen;
    ui.set({ menuOpen: false });
    if (!isHome || !hash) return;
    e.preventDefault();
    window.setTimeout(() => scrollToHash(hash), wasOpen ? 420 : 0);
  };

  const cls = [
    styles.header,
    scrolled && styles.scrolled,
    hidden && !menuOpen && styles.hidden,
    light && !menuOpen && styles.light,
    menuOpen && styles.open,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} onClick={go("/")} aria-label={isHome ? `${site.author} — back to top` : `${site.author} — home`}>
          <Logo />
        </Link>
        <div className={styles.end}>
          <OrderButton variant="text" className={styles.order}>
            Order Vol. I
          </OrderButton>
          <button
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => ui.set({ menuOpen: !menuOpen })}
          >
            <span className={styles.toggleLabel}>{menuOpen ? "Close" : "Menu"}</span>
            <span className={styles.toggleLines} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            className={styles.menu}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <nav aria-label="Primary" className={styles.menuNav}>
              <ol>
                {primaryNav.map((item, i) => (
                  <li key={item.href} className={styles.menuItem}>
                    <MotionLink
                      href={item.href}
                      onClick={go(item.href)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-110%" }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.18 + i * 0.05 }}
                    >
                      {item.label}
                    </MotionLink>
                  </li>
                ))}
              </ol>
            </nav>
            <motion.aside
              className={styles.menuAside}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <p className="label">Volume I · the first of ten</p>
              <p className={styles.menuTitle}>
                {volumeOne.title}
                <em>{volumeOne.titleLine}</em>
              </p>
              <OrderButton variant="primary" />
              <p className={styles.menuNote}>{site.tagline}</p>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
