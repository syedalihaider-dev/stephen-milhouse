import { Cinzel, Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";

/**
 * Brand typefaces — the single place fonts are defined. They are taken from
 * the Volume 1 cover:
 *
 *  - Cinzel: inscriptional Roman capitals, the same Trajan lineage as the
 *    cover's "I KNOW WHERE GOD LIVES" and "STEPHEN MILHOUSE". Used only for
 *    the wordmark and a few monumental lines of capitals.
 *  - Cormorant Garamond: a fine, high-contrast Garamond for headings and
 *    quotations; its italic answers the cover's italic subtitle lines.
 *  - Hanken Grotesk: a quiet, open sans for reading text, navigation, labels
 *    and buttons.
 *
 * Each exposes a CSS variable; globals.css maps them to --font-display,
 * --font-serif, --font-sans and --font-label.
 */
export const display = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

export const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const sans = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

export const fontVariables = [display.variable, serif.variable, sans.variable].join(" ");
