import Portrait from "@/components/about/Portrait";
import Stations from "@/components/about/Stations";
import Road from "@/components/about/Road";
import Perspective from "@/components/about/Perspective";
import Manuscript from "@/components/about/Manuscript";
import Closing from "@/components/inner/Closing/Closing";
import Related from "@/components/inner/Related/Related";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { aboutClosing, aboutPage } from "@/data/about-stephen";
import { related } from "@/data/series";
import { site } from "@/data/site";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

const PATH = "/about-stephen";

export const metadata = pageMetadata({
  title: aboutPage.metaTitle,
  description: aboutPage.metaDescription,
  path: PATH,
  type: "profile",
});

const trail: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "About Stephen", href: PATH },
];

/** Structured data: only what the published cover states. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": absUrl(PATH),
      url: absUrl(PATH),
      name: aboutPage.metaTitle,
      description: aboutPage.metaDescription,
      isPartOf: { "@id": absUrl("/#website") },
      mainEntity: { "@id": absUrl("/#author") },
      breadcrumb: breadcrumbLd(trail, absUrl),
    },
    {
      "@type": "Person",
      "@id": absUrl("/#author"),
      name: site.author,
      url: absUrl(PATH),
      birthDate: "1959-07-06",
      jobTitle: "Author",
      subjectOf: { "@id": absUrl("/#series") },
    },
  ],
};

export default function AboutStephenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main id="main" tabIndex={-1}>
        <Portrait trail={trail} />
        <Stations />
        <Road />
        <Perspective />
        <Manuscript />
        <Closing label="In his words" extract={aboutClosing} />
        <Related label={aboutPage.relatedLabel} title="Read on" links={[related.series, related.volumeOne, related.bigPicture]} />
      </main>
      <Footer />
    </>
  );
}
