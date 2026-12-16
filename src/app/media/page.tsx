import Screen from "@/components/media/Screen";
import Programme from "@/components/media/Programme";
import PressRoom from "@/components/media/PressRoom";
import Related from "@/components/inner/Related/Related";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { mediaPage } from "@/data/insights-page";
import { related } from "@/data/series";
import { getMedia } from "@/lib/insights";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

const PATH = "/media";

export const metadata = pageMetadata({
  title: mediaPage.metaTitle,
  description: mediaPage.metaDescription,
  path: PATH,
});

const trail: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Media & Interviews", href: PATH },
];

export default async function MediaPage() {
  const items = await getMedia();
  const featured = items.find((m) => m.featured) ?? items.find((m) => m.embed) ?? items[0] ?? null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absUrl(PATH),
        url: absUrl(PATH),
        name: mediaPage.metaTitle,
        description: mediaPage.metaDescription,
        isPartOf: { "@id": absUrl("/#website") },
        about: { "@type": "Person", "@id": absUrl("/#author"), name: "Stephen W. Milhouse" },
        breadcrumb: breadcrumbLd(trail, absUrl),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main id="main" tabIndex={-1}>
        <Screen trail={trail} featured={featured} />
        <Programme items={items} />
        <PressRoom />
        <Related label={mediaPage.relatedLabel} title="Background reading" links={[related.stephen, related.series, related.insights]} />
      </main>
      <Footer />
    </>
  );
}
