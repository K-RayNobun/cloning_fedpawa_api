// ============================================================
// FEDPAWA — Page /faq (FR) — nouvelle UI avec FaqExplorer
// ============================================================
import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import FaqExplorer from "@/components/FaqExplorer";
import { LinksRow, Breadcrumb } from "@/components/ui";
import { getFaq, getFaqPage, getFaqFlat } from "@/lib/content/faq";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Questions fréquentes | FEDPAWA Corporate Solutions" },
  description: "Réponses claires aux questions les plus fréquentes sur la domiciliation, la création d'entreprise, la fiscalité et l'OAPI au Cameroun.",
  alternates: {
    canonical: "https://www.fedpawa.com/faq",
    languages: {
      fr: "https://www.fedpawa.com/faq",
      en: "https://www.fedpawa.com/en/faq",
      "x-default": "https://www.fedpawa.com/faq",
    },
  },
};

export default function FAQPage() {
  const locale = "fr";
  const t = getFaqPage(locale);
  const themes = getFaq(locale);
  const flat = getFaqFlat(locale);
  const p = "";

  const serviceLinks = [
    { href: `${p}/nos-services`, label: "Nos services" },
    { href: `${p}/profils`, label: "Nos profils" },
  ];

  const profileLinks = [
    { href: `${p}/profils/diaspora`, label: "Profil Diaspora" },
    { href: `${p}/profils/entrepreneur-local`, label: "Profil Entrepreneur local" },
    { href: `${p}/profils/investisseur-etranger`, label: "Profil Investisseur étranger" },
    { href: `${p}/profils/pme-existante`, label: "Profil PME existante" },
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
        locale={locale}
        badge={t.hero.badge}
        title={t.hero.h1}
        subtitle={t.hero.subtitle}
        text={t.hero.text}
      />

      <FaqExplorer
        themes={themes}
        page={t}
        ui={{ contact: { name: "Prénom", email: "E-mail", message: "Question", send: "Envoyer", sending: "Envoi…", success: "Question envoyée !", error: "Erreur, réessayez." } }}
      />

      <section className="section-padding section-alt">
        <div className="container">
          <LinksRow title={t.linksTitle} links={serviceLinks} />
          <LinksRow title="Votre profil, votre page" links={profileLinks} />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      <Breadcrumb
        items={[{ name: t.hero.badge, path: "/faq" }]}
        homeLabel="Accueil"
        siteUrl={SITE_URL}
        pagePath="/faq"
      />
    </>
  );
}