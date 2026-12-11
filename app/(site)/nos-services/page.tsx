// ============================================================
// FEDPAWA — Page /nos-services (FR) — nouvelle UI avec ServicesExplorer
// ============================================================
import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import ServicesExplorer from "@/components/ServicesExplorer";
import { ComparisonTable } from "@/components/ui";
import { SectionHeader, CtaBand, Breadcrumb } from "@/components/ui";
import { getNosServices, getServices } from "@/lib/content/services";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Nos services et notre méthode | FEDPAWA" },
  description: "Domiciliation, création d'entreprise, fiscalité, OAPI et contrats : découvrez ce que nous faisons et le déroulement de chaque parcours.",
  alternates: {
    canonical: "https://www.fedpawa.com/nos-services",
    languages: {
      fr: "https://www.fedpawa.com/nos-services",
      en: "https://www.fedpawa.com/en/nos-services",
      "x-default": "https://www.fedpawa.com/nos-services",
    },
  },
};

export default function NosServicesPage() {
  const locale = "fr";
  const t = getNosServices(locale);
  const services = getServices(locale);

  const rows = services.map((s) => ({
    service: s.name,
    pourQui: s.pourQui,
    delai: s.delai,
    livrable: s.livrable,
  }));

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.hero.badge}
        title={t.hero.h1}
        subtitle={t.hero.subtitle}
        ctaLabel={t.hero.cta}
        ctaHref={t.hero.ctaHref}
      />

      <ServicesExplorer
        services={services}
        labels={t}
        parcoursTodo={t.parcoursTodo}
      />

      <section className="section-padding">
        <div className="container">
          <SectionHeader kicker="B4" title={t.compareTitle} text={t.compareText} />
          <ComparisonTable headers={t.compareHeaders} rows={rows} />
        </div>
      </section>

      <CtaBand
        text={t.ctaFinal.text}
        primary={t.ctaFinal.primary}
        secondary={t.ctaFinal.secondary}
        faqLink={t.ctaFinal.faqLink}
        primaryHref="/contact"
        secondaryHref="/contact"
        faqHref="/faq"
      />

      <Breadcrumb
        items={[{ name: t.hero.badge, path: "/nos-services" }]}
        homeLabel="Accueil"
        siteUrl={SITE_URL}
        pagePath="/nos-services"
      />
    </>
  );
}