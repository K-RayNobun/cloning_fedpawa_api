// ============================================================
// FEDPAWA — Page /en/nos-services (EN) — nouvelle UI
// Design system bleu nuit + Or, contenu enrichi du cahier specs
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

const SERVICES = [
  {
    id: "domiciliation",
    title: "Domiciliation",
    text:
      "A credible and permanent business address in the heart of Logpom, Douala: registered office, receipt and digitization of mail, meeting room by appointment. Includes: domiciliation contract, address certificate, mail tracking in the client area.",
    prix: "From 45,000 FCFA/month",
    delai: "48 hours",
  },
  {
    id: "creation",
    title: "Company Formation",
    text:
      "From legal form to registration: diagnostic, preparation of articles of association, filings at the registry and manager's kit. Designed for local entrepreneurs, the diaspora and investors.",
    prix: "From 150,000 FCFA",
    delai: "7 to 15 business days",
  },
  {
    id: "fiscalite",
    title: "Tax Advisory",
    text:
      "The tax calendar handled for you: periodic declarations filed on time, assistance in case of audit, catch-up of late situations.",
    prix: "From 35,000 FCFA/month",
    delai: "Monthly commitment",
  },
  {
    id: "oapi",
    title: "OAPI",
    text:
      "Protection of your trademarks, patents and industrial designs across the 17 OAPI member countries, from filing to renewal.",
    prix: "From 400,000 FCFA",
    delai: "3 to 6 months (OAPI lead time)",
  },
  {
    id: "contrats",
    title: "Contracts",
    text:
      "Drafting and review of your commercial, employment and partnership contracts, with models adapted to OHADA law in force.",
    prix: "From 75,000 FCFA",
    delai: "3 to 10 business days",
  },
];

const COMPARATIF = [
  {
    service: "Domiciliation",
    pourQui: "Any company without a stable address",
    delai: "48 hours to 1 week",
    livrable: "Contract and domiciliation certificate",
  },
  {
    service: "Company Formation",
    pourQui: "Project leaders, diaspora, investors",
    delai: "Variable depending on file",
    livrable: "Registration documents",
  },
  {
    service: "Tax Advisory",
    pourQui: "Companies in activity",
    delai: "Monthly commitment",
    livrable: "Declarations filed on time",
  },
  {
    service: "OAPI",
    pourQui: "Trademark creators, innovators",
    delai: "Variable depending on filing",
    livrable: "Filing certificate",
  },
  {
    service: "Contracts",
    pourQui: "All companies",
    delai: "3 to 10 days",
    livrable: "Contract ready to sign",
  },
];

const PARCOURS_DOMICILIATION = [
  { titre: "Online subscription", texte: "Choice of offer and start from the secure subscription tunnel; you create your client area access." },
  { titre: "Signature and documents", texte: "Domiciliation contract signed electronically, supporting documents transmitted." },
  { titre: "Installation", texte: "Provision of the address, activation of mail receipt." },
  { titre: "Commissioning", texte: "Digitized mail visible in the client area, address certificate available for download." },
];

const PARCOURS_CREATION = [
  { titre: "Diagnostic", texte: "Framing call and written recommendation of the legal form." },
  { titre: "File constitution", texte: "Articles of association, declarations and documents prepared by our teams, validated by electronic signature." },
  { titre: "Filing and registration", texte: "Filing at the registry, trade registry follow-up, required publications." },
  { titre: "Kit handover", texte: "Official documents, address certificate if domiciled, client area access and first year tax calendar." },
];

export const metadata: Metadata = {
  title: { absolute: "Our services and our method | FEDPAWA" },
  description:
    "Domiciliation, company formation, taxation, OAPI and contracts: discover what we do and how each journey runs.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/nos-services",
    languages: {
      fr: "https://www.fedpawa.com/nos-services",
      en: "https://www.fedpawa.com/en/nos-services",
      "x-default": "https://www.fedpawa.com/nos-services",
    },
  },
};

export default function NosServicesPage() {
  const locale = "en";
  const t = getPageDictionary(locale, "nos_services");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/en" },
          { label: "Our services", href: "/en/nos-services" },
        ]}
      />
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Our services"}
        title={
          t.heroTitle ||
          "Everything FEDPAWA does for your company - and how."
        }
        subtitle={
          t.heroSubtitle ||
          "Domicile, create, declare, protect, contractualize: five professions, one team, in Douala Logpom. Choose a service to see what it includes and how your file proceeds, step by step."
        }
        ctaLabel={t.heroCta || "Find the service I need"}
        ctaHref="#services"
      />

      {/* B2 - Services grid */}
      <section id="services" className="services-grid-section">
        <div className="container">
          <h2 className="section-title">Our five services</h2>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div key={s.id} className="service-card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="service-meta">
                  <span className="meta-prix">{s.prix}</span>
                  <span className="meta-delai">{s.delai}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B4 - Comparison table */}
      <section className="comparatif-section">
        <div className="container">
          <h2 className="section-title">Service comparison</h2>
          <table className="comparatif-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>For whom</th>
                <th>Indicative timeframe</th>
                <th>Main deliverable</th>
              </tr>
            </thead>
            <tbody>
              {COMPARATIF.map((row, i) => (
                <tr key={i}>
                  <td>{row.service}</td>
                  <td>{row.pourQui}</td>
                  <td>{row.delai}</td>
                  <td>{row.livrable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* B5 - How it works */}
      <section className="parcours-section">
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <div className="parcours-cols">
            <div className="parcours-col">
              <h3>Domiciliation</h3>
              {PARCOURS_DOMICILIATION.map((e, i) => (
                <div key={i} className="etape">
                  <span className="etape-num">{i + 1}</span>
                  <div>
                    <strong>{e.titre}</strong>
                    <p>{e.texte}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="parcours-col">
              <h3>Company Formation</h3>
              {PARCOURS_CREATION.map((e, i) => (
                <div key={i} className="etape">
                  <span className="etape-num">{i + 1}</span>
                  <div>
                    <strong>{e.titre}</strong>
                    <p>{e.texte}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* B6 - CTA final */}
      <section className="cta-final-section">
        <div className="container">
          <h2>Ready to get started?</h2>
          <p>
            Choose the service adapted to your need and start your file online.
          </p>
          <a href="/en/contact" className="cta-btn">
            Create my file
          </a>
        </div>
      </section>
    </>
  );
}
