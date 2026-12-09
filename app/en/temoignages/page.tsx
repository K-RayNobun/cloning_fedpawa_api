// ============================================================
// FEDPAWA — Page /en/temoignages (EN) — nouvelle UI
// Design system bleu nuit + Or, témoignages, études de cas, chiffres
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

const CHIFFRES = [
  { valeur: "250", label: "companies supported" },
  { valeur: "12", label: "countries of origin of clients" },
  { valeur: "9", label: "average creation time (days)" },
  { valeur: "96", label: "satisfaction rate" },
];

const TEMOIGNAGES = [
  {
    badge: "diaspora",
    citation:
      "Articles signed from Paris on a Tuesday, company incorporated within 11 business days. I tracked every step from my client area like a parcel.",
    author: "Emmanuel T. — Paris, IT consulting",
  },
  {
    badge: "local",
    citation:
      "Three weeks between the free diagnostic and my trade register. My customers finally have their invoices, and I won two public contracts.",
    author: "Michèle N. — Douala, restaurant-bar in Bonabéri",
  },
  {
    badge: "investisseur",
    citation:
      "Subsidiary incorporated and brand filed with the OAPI, one single contact from start to finish. The monthly report saved me two round trips from Brussels.",
    author: "Sophie D. — Brussels, Europe–Africa import-export",
  },
  {
    badge: "pme",
    citation:
      "Eighteen months without a single late declaration. My single contact knows my file better than I do.",
    author: "Jean-Paul K. — Douala, construction, 14 employees",
  },
];

const ETUDES_DE_CAS = [
  {
    anchor: "etude-diaspora",
    badge: "diaspora",
    title: "Incorporating a consulting SARL from Lyon",
    contexte: "Software engineer in Lyon, Emmanuel wanted a consulting SARL in Douala without quitting his job or multiplying intermediaries.",
    besoin: "Incorporation without travel, target timeframe under one month, verifiable official documents and a credible address for the bank.",
    reponse: "Complete diaspora journey: articles of association prepared and signed remotely, incorporation followed at the registry, Logpom domiciliation, client area activated from the first week.",
    resultat: "SARL incorporated in 11 business days, professional bank account opened the following week, first invoice issued 4 weeks after first contact.",
  },
  {
    anchor: "etude-local",
    badge: "local",
    title: "Formalising an informal business in Douala",
    contexte: "Trader in Douala for three years, Michèle was losing contracts: her clients required invoices that an informal activity cannot issue.",
    besoin: "Fast incorporation, choice of legal form, professional bank account and clear tax calendar to start in compliance.",
    reponse: "Free diagnostic, written recommendation of a SARL, single file prepared and filed by FEDPAWA, manager's kit handed over with the first-year tax calendar.",
    resultat: "Company incorporated in 21 days, two tenders won the following quarter thanks to compliant invoices, monthly declarations kept without incident.",
  },
  {
    anchor: "etude-investisseur",
    badge: "investisseur",
    title: "Structuring a market entry and protecting a brand",
    contexte: "A Brussels import-export group was preparing its entry into the Cameroonian market and feared wild trademark filings across the OAPI area.",
    besoin: "Incorporated subsidiary, domiciliation, trademark filing across the 17 OAPI states and a single French- and English-speaking contact.",
    reponse: "Market entry study, constitutive acts prepared by our teams, incorporation at the registry, OAPI filing followed up, licence agreement drafted in French and English.",
    resultat: "Subsidiary operational in 6 weeks, trademark filed and OAPI registration certificate obtained, monthly reporting for 14 months without incident.",
  },
  {
    anchor: "etude-pme",
    badge: "pme",
    title: "Bringing a construction SME back into compliance",
    contexte: "Construction SME of 14 employees in Douala: late tax declarations, improvised site contracts, residential business address.",
    besoin: "Regain control of the filing calendar, secure client contracts and give the company a durable professional address.",
    reponse: "Free foundation audit, costed compliance plan in three priorities, catch-up filings, redrafted contract templates and commercial domiciliation in Logpom.",
    resultat: "Situation regularised in 5 weeks, zero penalties for 18 months, three new contracts won with demanding clients requiring compliance.",
  },
];

const BADGES_LABEL: Record<string, string> = {
  diaspora: "Diaspora",
  local: "Local",
  investisseur: "Investor",
  pme: "SME",
};

export const metadata: Metadata = {
  title: { absolute: "Client reviews and case studies | FEDPAWA" },
  description:
    "They created or developed their company in Cameroon with FEDPAWA: verifiable testimonials and concrete results.",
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
  const t = getPageDictionary(locale, "temoignages");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/en" },
          { label: "Testimonials", href: "/en/temoignages" },
        ]}
      />
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Client reviews and case studies | FEDPAWA"}
        title={t.heroTitle || "Client reviews and case studies | FEDPAWA"}
        subtitle={
          t.heroSubtitle ||
          "They created or developed their company in Cameroon with FEDPAWA: verifiable testimonials and concrete results."
        }
        ctaLabel={t.heroCta || "Schedule a diagnostic"}
        ctaHref="/en/contact"
      />

      {/* B1 - Key figures */}
      <section className="chiffres-section">
        <div className="container">
          <h2 className="section-title">FEDPAWA in figures</h2>
          <div className="chiffres-grid">
            {CHIFFRES.map((c, i) => (
              <div key={i} className="chiffre-card">
                <div className="chiffre-valeur">{c.valeur}</div>
                <div className="chiffre-label">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2 - Testimonials */}
      <section className="temoignages-section">
        <div className="container">
          <h2 className="section-title">{t.temoignagesTitle || "Testimonials"}</h2>
          <div className="filtres">
            {[t.temoignagesFiltreDiaspora, t.temoignagesFiltreLocal, t.temoignagesFiltreInvestisseur, t.temoignagesFiltrePme].map((f, i) => (
              <button key={i} className={`filtre-btn ${i === 0 ? "active" : ""}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="temoignages-grid">
            {TEMOIGNAGES.map((tm, i) => (
              <div key={i} className="temoignage-card">
                <span className="temoignage-badge">{BADGES_LABEL[tm.badge]}</span>
                <p className="temoignage-citation">{tm.citation}</p>
                <p className="temoignage-author">{tm.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B3 - Case studies */}
      <section className="etudes-section">
        <div className="container">
          <h2 className="section-title">{t.etudesTitle || "Case studies"}</h2>
          <div className="etudes-grid">
            {ETUDES_DE_CAS.map((c) => (
              <article key={c.anchor} className="etude-card" id={c.anchor}>
                <span className="etude-badge">{BADGES_LABEL[c.badge]}</span>
                <h3>{c.title}</h3>
                <dl className="etude-dl">
                  <dt>Context</dt>
                  <dd>{c.contexte}</dd>
                  <dt>Need</dt>
                  <dd>{c.besoin}</dd>
                  <dt>FEDPAWA response</dt>
                  <dd>{c.reponse}</dd>
                </dl>
                <div className="etude-resultat">
                  <h4>Result</h4>
                  <p>{c.resultat}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* B4 - CTA final */}
      <section className="cta-temoignages-section">
        <div className="container">
          <h2>{t.ctaText || "Your company could be the next case study."}</h2>
          <a href="/en/contact" className="cta-btn">
            {t.ctaBtn || "Book a diagnostic"}
          </a>
        </div>
      </section>

      {/* B5 - Internal linking */}
      <section className="maillage-section">
        <div className="container">
          <h3 className="maillage-title">{t.maillageTitle || "Learn more"}</h3>
          <div className="maillage-links">
            <a href="/en/profils" className="maillage-link">Client profiles</a>
            <a href="/en/nos-services" className="maillage-link">Our services</a>
            <a href="/en/contact" className="maillage-link">Contact us</a>
          </div>
        </div>
      </section>
    </>
  );
}
