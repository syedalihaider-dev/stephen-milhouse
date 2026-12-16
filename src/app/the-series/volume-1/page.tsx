import VolumeHero from "@/components/volume/VolumeHero";
import About from "@/components/volume/About";
import Sequence from "@/components/volume/Sequence";
import Genesis from "@/components/volume/Genesis";
import Reading from "@/components/volume/Reading";
import Passages from "@/components/volume/Passages";
import Details from "@/components/volume/Details";
import Related from "@/components/inner/Related/Related";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { volumeOne } from "@/data/books";
import { related } from "@/data/series";
import { site } from "@/data/site";
import { volumeOnePage } from "@/data/volume-one";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: volumeOnePage.metaTitle,
  description: volumeOnePage.metaDescription,
  path: volumeOne.href,
  type: "book",
});

const trail: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "The Series", href: "/the-series" },
  { label: "Volume 1", href: volumeOne.href },
];

/** Structured data: verified fields only (no ISBN, publisher, date, format or offer). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": absUrl(volumeOne.href),
      url: absUrl(volumeOne.href),
      name: volumeOnePage.metaTitle,
      description: volumeOnePage.metaDescription,
      isPartOf: { "@id": absUrl("/#website") },
      about: { "@id": absUrl("/#volume-1") },
      breadcrumb: breadcrumbLd(trail, absUrl),
    },
    {
      "@type": "Book",
      "@id": absUrl("/#volume-1"),
      name: `${volumeOne.title}: ${volumeOne.titleLine}`,
      url: absUrl(volumeOne.href),
      author: { "@type": "Person", "@id": absUrl("/#author"), name: site.author },
      isPartOf: { "@type": "BookSeries", "@id": absUrl("/#series"), name: site.series },
      position: 1,
      about: "Genesis 1–9",
      image: absUrl(volumeOne.assets!.frontJpg!),
      inLanguage: "en",
    },
  ],
};

export default function VolumeOnePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main id="main" tabIndex={-1}>
        <VolumeHero trail={trail} />
        <About />
        <Sequence />
        <Genesis />
        <Reading />
        <Passages />
        <Details />
        <Related label={volumeOnePage.relatedLabel} title="Read on" links={[related.series, related.stephen, related.bigPicture]} />
      </main>
      <Footer />
    </>
  );
}
