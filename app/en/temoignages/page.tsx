// ============================================================
// FEDPAWA — Page /en/temoignages (EN) — nouvelle UI avec TestimonialsExplorer
// ============================================================
import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import TestimonialsExplorer from "@/components/TestimonialsExplorer";
import { CtaBand, LinksRow, Breadcrumb, SectionHeader, Icon, Newsletter } from "@/components/ui";
import { getTemoignages, getCaseStudies, testimonialSkeletons } from "@/lib/content/testimonials";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Client reviews and case studies | FEDPAWA" },
  description: "They created or developed their company in Cameroon with FEDPAWA: verifiable testimonials and concrete results.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/temoignages",
    languages: {
      fr: "https://www.fedpawa.com/temoignages",
      en: "https://www.fedpawa.com/en/temoignages",
      "x-default": "https://www.fedpawa.com/temoignages",
    },
  },
};

export default function TemoignagesPage() {
  const locale = "en";
  const t = getTemoignages(locale);
  const cases = getCaseStudies(locale);
  const p = "/en";

  const badges = { diaspora: "Diaspora", local: "Local", investisseur: "Investor", pme: "SME" };

  const profileLinks = [
    { href: `${p}/profils/diaspora`, label: "Diaspora profile" },
    { href: `${p}/profils/entrepreneur-local`, label: "Local entrepreneur profile" },
    { href: `${p}/profils/investisseur-etranger`, label: "Foreign investor profile" },
    { href: `${p}/profils/pme-existante`, label: "Existing SME profile" },
  ];

  return (
    <>
      <Hero
        locale={locale}
        badge={t.hero.badge}
        title={t.hero.h1}
        subtitle={t.hero.subtitle}
        text={t.hero.text}
      />

      <TestimonialsExplorer
        stats={t.stats}
        skeletons={testimonialSkeletons}
        labels={{ filterAll: t.filterAll, filterLabel: t.testimonialsTitle }}
        badges={{ diaspora: "Diaspora", local: "Local", investisseur: "Investor", pme: "SME" }}
      />

      <section className="section-padding section-alt" id="etudes-de-cas">
        <div className="container">
          <SectionHeader kicker="B3" title={t.casesTitle} text={t.casesText} />
          <div className="case-list">
            {cases.map((c) => (
              <article className="case-card" id={c.anchor} key={c.anchor}>
                <div className="case-story">
                  <span className={`profile-pill profile-pill-${c.badge}`}>{badges[c.badge]}</span>
                  <h3>{c.title}</h3>
                  <dl>
                    <dt>{t.caseLabels.contexte}</dt>
                    <dd>{c.contexte}</dd>
                    <dt>{t.caseLabels.besoin}</dt>
                    <dd>{c.besoin}</dd>
                    <dt>{t.caseLabels.reponse}</dt>
                    <dd>{c.reponse}</dd>
                  </dl>
                </div>
                <div className="case-results">
                  <h4>{t.caseLabels.resultat}</h4>
                  <p>{c.resultat}</p>
                  <p className="case-result-note">{t.caseResultNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="rules-card">
            <h3>
              <Icon name="shield" size={18} /> {t.editorialRules.title}
            </h3>
            <ul>
              {t.editorialRules.items.map((r, i) => (
                <li key={i}>
                  <Icon name="check" size={14} /> {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand text={t.ctaFinal.text} primary={t.ctaFinal.button} primaryHref="/en/contact" />

      <Newsletter
        title="Receive our next case studies"
        text="One email per month max: a real case, a key figure, a practical tip. No spam, instant unsubscribe."
        buttonText="Subscribe"
        placeholder="Your professional email"
        successText="Thanks! You'll receive our next case studies."
        errorText="Error, please try again."
      />

      <section className="section-padding section-alt">
        <div className="container">
          <LinksRow title={t.linksTitle} links={profileLinks} />
          <div className="links-row">
            <ul>
              <li><a href={p + "/nos-services"}>Our services</a></li>
            </ul>
          </div>
        </div>
      </section>

      <Breadcrumb
        items={[{ name: t.hero.badge, path: "/en/temoignages" }]}
        homeLabel="Home"
        siteUrl={SITE_URL}
        pagePath="/en/temoignages"
      />
    </>
  );
}