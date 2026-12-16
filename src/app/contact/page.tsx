import ContactHero from "@/components/contact/ContactHero";
import Correspondence from "@/components/contact/Correspondence";
import ContactClosing from "@/components/contact/ContactClosing";
import Footer from "@/components/sections/Footer/Footer";
import { breadcrumbLd, type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { contactPage } from "@/data/contact";
import { legalPages } from "@/data/navigation";
import { site } from "@/data/site";
import { absUrl, jsonLdString, pageMetadata } from "@/lib/seo";

const PATH = "/contact";

export const metadata = pageMetadata({
  title: contactPage.metaTitle,
  description: contactPage.metaDescription,
  path: PATH,
});

const trail: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Contact", href: PATH },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": absUrl(PATH),
      url: absUrl(PATH),
      name: contactPage.metaTitle,
      description: contactPage.metaDescription,
      isPartOf: { "@id": absUrl("/#website") },
      about: { "@type": "Person", "@id": absUrl("/#author"), name: site.author },
      breadcrumb: breadcrumbLd(trail, absUrl),
    },
  ],
};

export default function ContactPage() {
  const privacy = legalPages.find((p) => p.href === "/privacy");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main id="main" tabIndex={-1}>
        <ContactHero trail={trail} />
        <Correspondence privacyHref={privacy?.ready ? privacy.href : null} />
        <ContactClosing />
      </main>
      <Footer />
    </>
  );
}
