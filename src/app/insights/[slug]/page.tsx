import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleView from "@/components/insights/ArticleView";
import ArticleNav from "@/components/insights/ArticleNav";
import Related from "@/components/inner/Related/Related";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { categories } from "@/data/articles";
import { insightsPage } from "@/data/insights-page";
import { related } from "@/data/series";
import { site } from "@/data/site";
import { articleHref, getAdjacent, getArticle, getArticles, readingMinutes } from "@/lib/insights";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

/**
 * With Cache Components, generateStaticParams must return at least one
 * entry. While no articles exist, a reserved placeholder is returned; it
 * matches no article, so it renders the 404 page.
 */
const PLACEHOLDER = "__no-articles-yet__";

export async function generateStaticParams() {
  const list = await getArticles();
  return list.length ? list.map((a) => ({ slug: a.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Not found", robots: { index: false } };
  return pageMetadata({
    title: article.title,
    description: article.standfirst,
    path: articleHref(article.slug),
    type: "article",
    noindex: article.status !== "published",
    article: {
      publishedTime: article.publishedAt ?? undefined,
      modifiedTime: article.updatedAt,
      section: categories[article.category].name,
    },
  });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const { prev, next } = await getAdjacent(slug);
  const path = articleHref(article.slug);
  const trail: Crumb[] = [
    { label: "Home", href: "/" },
    { label: "Insights & Updates", href: "/insights" },
    { label: article.title, href: path },
  ];

  // Structured data only for published pieces: drafts are not offered to search engines.
  const jsonLd =
    article.status === "published"
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": absUrl(path),
              url: absUrl(path),
              headline: article.title,
              description: article.standfirst,
              datePublished: article.publishedAt,
              ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
              articleSection: categories[article.category].name,
              author: { "@type": "Person", "@id": absUrl("/#author"), name: article.author },
              publisher: { "@type": "Person", "@id": absUrl("/#author"), name: site.author },
              isPartOf: { "@id": absUrl("/insights") },
              ...(article.image ? { image: absUrl(article.image.src) } : {}),
            },
            breadcrumbLd(trail, absUrl),
          ],
        }
      : null;

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />}
      <main id="main" tabIndex={-1}>
        <ArticleView article={article} trail={trail} minutes={readingMinutes(article)} />
        <ArticleNav prev={prev} next={next} />
        <Related label={insightsPage.relatedLabel} title="Where the writing comes from" links={[related.series, related.bigPicture, related.volumeOne]} />
      </main>
      <Footer />
    </>
  );
}
