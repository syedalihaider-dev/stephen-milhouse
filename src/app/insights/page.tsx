import Masthead from "@/components/insights/Masthead";
import InsightsIndex from "@/components/insights/InsightsIndex";
import Departments from "@/components/insights/Departments";
import Related from "@/components/inner/Related/Related";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import type { CardData } from "@/components/insights/ArticleCard";
import { categoryOrder, type ArticleCategory } from "@/data/articles";
import { insightsPage } from "@/data/insights-page";
import { related } from "@/data/series";
import { articleHref, categoriesInUse, draftsEnabled, getArticles, pickFeatured, readingMinutes } from "@/lib/insights";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

const PATH = "/insights";

export const metadata = pageMetadata({
  title: insightsPage.metaTitle,
  description: insightsPage.metaDescription,
  path: PATH,
  noindex: draftsEnabled,
});

const trail: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Insights & Updates", href: PATH },
];

export default async function InsightsPage() {
  const list = await getArticles();
  // Cards travel to the client without their bodies.
  const items: CardData[] = list.map(({ body, sources, ...rest }) => ({ ...rest, minutes: readingMinutes({ ...rest, body, sources }) }));
  const featured = pickFeatured(list)?.slug ?? null;
  const counts = Object.fromEntries(categoryOrder.map((k) => [k, list.filter((a) => a.category === k).length])) as Record<ArticleCategory, number>;
  const published = list.filter((a) => a.status === "published");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absUrl(PATH),
        url: absUrl(PATH),
        name: insightsPage.metaTitle,
        description: insightsPage.metaDescription,
        isPartOf: { "@id": absUrl("/#website") },
        author: { "@type": "Person", "@id": absUrl("/#author"), name: "Stephen W. Milhouse" },
        breadcrumb: breadcrumbLd(trail, absUrl),
        ...(published.length
          ? { mainEntity: { "@type": "ItemList", itemListElement: published.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: absUrl(articleHref(a.slug)), name: a.title })) } }
          : {}),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main id="main" tabIndex={-1}>
        <Masthead trail={trail} />
        <InsightsIndex items={items} featured={featured} inUse={categoriesInUse(list)} drafts={draftsEnabled} />
        <Departments counts={counts} />
        <Related label={insightsPage.relatedLabel} title="Where the writing comes from" links={[related.series, related.bigPicture, related.stephen]} />
      </main>
      <Footer />
    </>
  );
}
