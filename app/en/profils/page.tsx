// ============================================================
// FEDPAWA — Hub /en/profils (EN) — nouvelle UI
// Design system bleu nuit + Or, sélecteur de 4 profils, quiz
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const PROFILES = [
  {
    slug: "diaspora",
    icon: "globe",
    label: "Diaspora worker",
    tagline: "Build a business in Cameroon from abroad",
    href: "/en/profils/diaspora",
    description: "Create a company in Cameroon from abroad",
  },
  {
    slug: "entrepreneur-local",
    icon: "rocket",
    label: "Local entrepreneur",
    tagline: "Formalise your activity in Cameroon",
    href: "/en/profils/entrepreneur-local",
    description: "Formalize your activity in Cameroon",
  },
  {
    slug: "investisseur-etranger",
    icon: "building",
    label: "Foreign investor",
    tagline: "Structure your entry into Cameroon",
    href: "/en/profils/investisseur-etranger",
    description: "Establish your presence in Cameroon from abroad",
  },
  {
    slug: "pme-existante",
    icon: "chart",
    label: "Existing SME",
    tagline: "Tax, contracts, domiciliation",
    href: "/en/profils/pme-existante",
    description: "Secure and grow your SME",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Client profiles | FEDPAWA Corporate Solutions" },
  description:
    "Diaspora, local entrepreneur, foreign investor or SME: discover the FEDPAWA journey designed for your situation.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/profils",
    languages: {
      fr: "https://www.fedpawa.com/profils",
      en: "https://www.fedpawa.com/en/profils",
      "x-default": "https://www.fedpawa.com/profils",
    },
  },
};

export default function ProfilsHubPage() {
  const locale = "en";
  const t = getPageDictionary(locale, "profils");

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.hubTitle || "Client profiles"}
        title={t.hubH1 || "What is your profile?"}
        subtitle={t.hubSubtitle || "Choose the page that matches your situation."}
        ctaLabel={t.ctaDiaspora || "I am from the diaspora"}
        ctaHref="/en/profils/diaspora"
      />

      <section className="profils-select-section">
        <div className="container">
          <h2 className="section-title">Four profiles, four journeys</h2>
          <p className="profils-select-text">
            Pick the situation closest to yours. A full page is waiting for you, with answers to your questions and the step-by-step process.
          </p>
          <div className="profile-grid">
            {PROFILES.map((p) => (
              <a key={p.slug} href={p.href} className="profile-card">
                <span className="profile-card-icon">{p.icon}</span>
                <strong>{p.label}</strong>
                <span className="profile-card-tagline">{p.tagline}</span>
                <span className="profile-card-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="profils-parcours-section">
        <div className="container">
          <h2 className="section-title">The same reliable journey, whatever your profile</h2>
          <p className="profils-parcours-text">
            Diagnostic, remote preparation, formalities in Cameroon, handover: the detailed process is on each profile page.
          </p>
          <div className="profils-links">
            <a href="/en/nos-services" className="profils-link">Discover our services</a>
            <a href="/en/temoignages" className="profils-link">Read testimonials</a>
            <a href="/en/faq" className="profils-link">Browse the FAQ</a>
          </div>
        </div>
      </section>

      <section className="cta-final-section">
        <div className="container">
          <h2>Torn between two profiles?</h2>
          <p>
            A 30-minute diagnostic call settles it, free of charge.
          </p>
          <a href="/en/contact" className="cta-btn">
            Book my diagnostic call
          </a>
        </div>
      </section>
    </>
  );
}
