// ============================================================
// FEDPAWA — Page /temoignages (FR) — nouvelle UI avec TestimonialsExplorer
// ============================================================
import type { Metadata } from "next";
import Hero from "@/components/ui/Hero";
import TestimonialsExplorer from "@/components/TestimonialsExplorer";
import { CtaBand, LinksRow, Breadcrumb, SectionHeader, Icon, Newsletter } from "@/components/ui";
import { getTemoignages, getCaseStudies, testimonialSkeletons } from "@/lib/content/testimonials";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Avis clients et études de cas | FEDPAWA" },
  description: "Ils ont créé ou développé leur entreprise au Cameroun avec FEDPAWA : témoignages vérifiables et résultats concrets.",
  alternates: {
    canonical: "https://www.fedpawa.com/temoignages",
    languages: {
      fr: "https://www.fedpawa.com/temoignages",
      en: "https://www.fedpawa.com/en/temoignages",
      "x-default": "https://www.fedpawa.com/temoignages",
    },
  },
};

export default function TemoignagesPage() {
  const locale = "fr";
  const t = getTemoignages(locale);
  const cases = getCaseStudies(locale);
  const p = "";

  const badges = { diaspora: "Diaspora", local: "Local", investisseur: "Investisseur", pme: "PME" };

  const profileLinks = [
    { href: `${p}/profils/diaspora`, label: "Profil Diaspora" },
    { href: `${p}/profils/entrepreneur-local`, label: "Profil Entrepreneur local" },
    { href: `${p}/profils/investisseur-etranger`, label: "Profil Investisseur étranger" },
    { href: `${p}/profils/pme-existante`, label: "Profil PME existante" },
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
        badges={{ diaspora: "Diaspora", local: "Local", investisseur: "Investisseur", pme: "PME" }}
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

      <CtaBand text={t.ctaFinal.text} primary={t.ctaFinal.button} primaryHref="/contact" />

      <Newsletter
        title="Recevez nos prochaines études de cas"
        text="Un email par mois maximum : un cas réel, un chiffre clé, un conseil pratique. Pas de spam, désabonnement instantané."
        buttonText="S'inscrire"
        placeholder="Votre email professionnel"
        successText="Merci ! Vous recevrez nos prochaines études de cas."
        errorText="Erreur, veuillez réessayer."
      />

      <section className="section-padding section-alt">
        <div className="container">
          <LinksRow title={t.linksTitle} links={profileLinks} />
          <div className="links-row">
            <ul>
              <li><a href="/nos-services">Nos services</a></li>
            </ul>
          </div>
        </div>
      </section>

      <Breadcrumb
        items={[{ name: t.hero.badge, path: "/temoignages" }]}
        homeLabel="Accueil"
        siteUrl={SITE_URL}
        pagePath="/temoignages"
      />
    </>
  );
}