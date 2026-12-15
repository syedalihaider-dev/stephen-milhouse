import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import Header from "@/components/chrome/Header/Header";
import Opening from "@/components/chrome/Opening/Opening";
import ChapterRail from "@/components/chrome/ChapterRail/ChapterRail";
import SmoothScroll from "@/components/common/SmoothScroll/SmoothScroll";
import OrderDialog from "@/components/common/OrderDialog/OrderDialog";
import { site } from "@/data/site";
import "./globals.css";

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.series} — ${site.author}`,
    template: `%s · ${site.author}`,
  },
  description: site.description,
  applicationName: site.author,
  authors: [{ name: site.author }],
  creator: site.author,
  keywords: ["Stephen W. Milhouse", "I Know Where GOD Lives", "Genesis", "exegesis", "King James Version", "Demystifying The Mistery"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.author,
    title: `${site.series} — ${site.author}`,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.series} — ${site.author}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050608",
  colorScheme: "dark",
};

/**
 * Before first paint:
 *  - data-intro="seen": the opening already played this session — never flash it.
 *  - data-motion="on": motion is allowed, so chapters may switch to their
 *    scroll-driven (sticky, tall) layouts. Without JS or under reduced motion
 *    every chapter stays a plain, fully readable stacked layout.
 */
const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem("swm-intro-seen")==="1")d.dataset.intro="seen";if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.motion="on"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Opening />
        <Header />
        <ChapterRail />
        {children}
        <OrderDialog />
        <SmoothScroll />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
