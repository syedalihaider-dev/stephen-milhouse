import type { Metadata, Viewport } from "next";
import Header from "@/components/chrome/Header/Header";
import Opening from "@/components/chrome/Opening/Opening";
import SmoothScroll from "@/components/common/SmoothScroll/SmoothScroll";
import OrderDialog from "@/components/common/OrderDialog/OrderDialog";
import { site } from "@/data/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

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
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Opening />
        <Header />
        {children}
        <OrderDialog />
        <SmoothScroll />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
