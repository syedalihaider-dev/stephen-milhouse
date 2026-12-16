import SeriesHero from "@/components/series/SeriesHero";
import Ledger from "@/components/series/Ledger";
import LeadVolume from "@/components/series/LeadVolume";
import Closing from "@/components/inner/Closing/Closing";
import Related from "@/components/inner/Related/Related";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { books, volumeOne } from "@/data/books";
import { related, seriesClosing, seriesPage } from "@/data/series";
import { site } from "@/data/site";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: seriesPage.metaTitle,
  description: seriesPage.metaDescription,
  path: "/the-series",
});

const trail: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "The Series", href: "/the-series" },
];

/** Structured data: verified fields only. Volumes 2–10 are counted, never described. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": absUrl("/the-series"),
      url: absUrl("/the-series"),
      name: seriesPage.metaTitle,
      description: seriesPage.metaDescription,
      isPartOf: { "@id": absUrl("/#website") },
      about: { "@id": absUrl("/#series") },
      breadcrumb: breadcrumbLd(trail, absUrl),
    },
    {
      "@type": "BookSeries",
      "@id": absUrl("/#series"),
      name: site.series,
      url: absUrl("/the-series"),
      author: { "@type": "Person", "@id": absUrl("/#author"), name: site.author },
      numberOfItems: books.length,
      hasPart: [{ "@id": absUrl("/#volume-1") }],
    },
    {
      "@type": "Book",
      "@id": absUrl("/#volume-1"),
      name: `${volumeOne.title}: ${volumeOne.titleLine}`,
      url: absUrl(volumeOne.href),
      author: { "@id": absUrl("/#author") },
      isPartOf: { "@id": absUrl("/#series") },
      position: 1,
      image: absUrl(volumeOne.assets!.frontJpg!),
      inLanguage: "en",
    },
  ],
};

export default function SeriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main id="main" tabIndex={-1}>
        <SeriesHero trail={trail} />
        <Ledger />
        <LeadVolume />
        <Closing label="From the author" extract={seriesClosing} />
        <Related label={seriesPage.relatedLabel} title="Read on" links={[related.volumeOne, related.stephen, related.bigPicture]} />
      </main>
      <Footer />
    </>
  );
}
