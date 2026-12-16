import Aperture from "@/components/big-picture/Aperture";
import Origin from "@/components/big-picture/Origin";
import GenesisMap from "@/components/big-picture/GenesisMap";
import FourVoices from "@/components/big-picture/FourVoices";
import Conclusions from "@/components/big-picture/Conclusions";
import Answer from "@/components/big-picture/Answer";
import Related from "@/components/inner/Related/Related";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { bigPicturePage } from "@/data/big-picture";
import { related } from "@/data/series";
import { site } from "@/data/site";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

const PATH = "/the-big-picture";

export const metadata = pageMetadata({
  title: bigPicturePage.metaTitle,
  description: bigPicturePage.metaDescription,
  path: PATH,
});

const trail: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "The Big Picture", href: PATH },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": absUrl(PATH),
      url: absUrl(PATH),
      name: bigPicturePage.metaTitle,
      description: bigPicturePage.metaDescription,
      isPartOf: { "@id": absUrl("/#website") },
      about: { "@type": "BookSeries", "@id": absUrl("/#series"), name: site.series },
      author: { "@type": "Person", "@id": absUrl("/#author"), name: site.author },
      breadcrumb: breadcrumbLd(trail, absUrl),
    },
  ],
};

export default function BigPicturePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main id="main" tabIndex={-1}>
        <Aperture trail={trail} />
        <Origin />
        <GenesisMap />
        <FourVoices />
        <Conclusions />
        <Answer />
        <Related label={bigPicturePage.relatedLabel} title="Read on" links={[related.series, related.volumeOne, related.stephen]} />
      </main>
      <Footer />
    </>
  );
}
