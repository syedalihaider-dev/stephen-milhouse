import Hero from "@/components/sections/Hero/Hero";
import Question from "@/components/sections/Question/Question";
import Exhibition from "@/components/sections/Exhibition/Exhibition";
import Book from "@/components/sections/Book/Book";
import Collection from "@/components/sections/Collection/Collection";
import Featured from "@/components/sections/Featured/Featured";
import Stephen from "@/components/sections/Stephen/Stephen";
import Voice from "@/components/sections/Voice/Voice";
import Notebook from "@/components/sections/Notebook/Notebook";
import Finale from "@/components/sections/Finale/Finale";
import Footer from "@/components/sections/Footer/Footer";
import { site } from "@/data/site";
import { books, volumeOne } from "@/data/books";

const abs = (path: string) => new URL(path, site.url).href;

/** Structured data: the site, the author, the series and Volume 1 (verified fields only). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: site.author, description: site.description, inLanguage: "en" },
    { "@type": "Person", "@id": abs("/#author"), name: site.author, url: abs("/") },
    {
      "@type": "BookSeries",
      "@id": abs("/#series"),
      name: site.series,
      author: { "@id": abs("/#author") },
      numberOfItems: books.length,
    },
    {
      "@type": "Book",
      "@id": abs("/#volume-1"),
      name: `${volumeOne.title}: ${volumeOne.titleLine}`,
      alternativeHeadline: volumeOne.subtitle,
      author: { "@id": abs("/#author") },
      isPartOf: { "@id": abs("/#series") },
      position: 1,
      image: abs(volumeOne.assets!.frontJpg!),
      inLanguage: "en",
    },
  ],
};

/**
 * Phase 1: the homepage — "Not where you think." Ten chapters (data/chapters.ts),
 * each its own component and its own world, joined by one identity: type
 * displaced by the things it names, and the 6 × 9 frame of a book.
 */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Question />
        <Exhibition />
        <Book />
        <Collection />
        <Featured />
        <Stephen />
        <Voice />
        <Notebook />
        <Finale />
      </main>
      <Footer />
    </>
  );
}
