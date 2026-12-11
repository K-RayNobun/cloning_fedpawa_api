// ============================================================
// FEDPAWA — Page /en/faq (EN) — nouvelle UI avec FaqExplorer
// ============================================================
import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import FaqExplorer from "@/components/FaqExplorer";
import { LinksRow, Breadcrumb } from "@/components/ui";
import { getFaq, getFaqPage, getFaqFlat } from "@/lib/content/faq";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Frequently asked questions | FEDPAWA Corporate Solutions" },
  description: "Clear answers to the most frequent questions about domiciliation, company formation, taxation and the OAPI in Cameroon.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/faq",
    languages: {
      fr: "https://www.fedpawa.com/faq",
      en: "https://www.fedpawa.com/en/faq",
      "x-default": "https://www.fedpawa.com/faq",
    },
  },
};

export default function FAQPage() {
  const locale = "en";
  const t = getFaqPage(locale);
  const themes = getFaq(locale);
  const flat = getFaqFlat(locale);
  const p = "/en";

  const serviceLinks = [
    { href: p + "/nos-services", label: "Our services" },
    { href: p + "/profils", label: "Client profiles" },
  ];

  const profileLinks = [
    { href: p + "/profils/diaspora", label: "Diaspora profile" },
    { href: p + "/profils/entrepreneur-local", label: "Local entrepreneur profile" },
    { href: p + "/profils/investisseur-etranger", label: "Foreign investor profile" },
    { href: p + "/profils/pme-existante", label: "Existing SME profile" },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: flat.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <Hero
        locale="en"
        badge={t.hero.badge}
        title={t.hero.h1}
        subtitle={t.hero.subtitle}
        text={t.hero.text}
      />

      <FaqExplorer
        themes={themes}
        page={t}
        ui={{ contact: { name: "First name", email: "Email", message: "Question", send: "Send", sending: "Sending…", success: "Question sent!", error: "Error, please try again." } }}
      />

      <section className="section-padding section-alt">
        <div className="container">
          <LinksRow title={t.linksTitle} links={serviceLinks} />
          <LinksRow title="Your profile, your page" links={profileLinks} />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      <Breadcrumb
        items={[{ name: t.hero.badge, path: "/en/faq" }]}
        homeLabel="Home"
        siteUrl={SITE_URL}
        pagePath="/en/faq"
      />
    </>
  );
}