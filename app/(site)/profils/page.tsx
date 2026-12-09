// ============================================================
// FEDPAWA — Hub /profils (FR) — nouvelle UI
// Design system bleu nuit + Or, sélecteur de 4 profils, quiz
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const PROFILES = [
  {
    slug: "diaspora",
    icon: "globe",
    label: "Travailleur de la diaspora",
    tagline: "Créer au Cameroun depuis l'étranger",
    href: "/profils/diaspora",
    description: "Créer une entreprise au Cameroun depuis l'étranger",
  },
  {
    slug: "entrepreneur-local",
    icon: "rocket",
    label: "Entrepreneur local",
    tagline: "Formaliser votre activité au Cameroun",
    href: "/profils/entrepreneur-local",
    description: "Formaliser votre activité au Cameroun",
  },
  {
    slug: "investisseur-etranger",
    icon: "building",
    label: "Investisseur étranger",
    tagline: "Structurer son implantation au Cameroun",
    href: "/profils/investisseur-etranger",
    description: "S'implanter au Cameroun depuis l'étranger",
  },
  {
    slug: "pme-existante",
    icon: "chart",
    label: "PME existante",
    tagline: "Fiscalité, contrats, domiciliation",
    href: "/profils/pme-existante",
    description: "Sécuriser et développer votre PME",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Profils clients | FEDPAWA Corporate Solutions" },
  description:
    "Diaspora, entrepreneur local, investisseur étranger ou PME : découvrez le parcours FEDPAWA conçu pour votre situation.",
  alternates: {
    canonical: "https://www.fedpawa.com/profils",
    languages: {
      fr: "https://www.fedpawa.com/profils",
      en: "https://www.fedpawa.com/en/profils",
      "x-default": "https://www.fedpawa.com/profils",
    },
  },
};

export default function ProfilsHubPage() {
  const locale = "fr";
  const t = getPageDictionary(locale, "profils");

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.hubTitle || "Profils clients"}
        title={t.hubH1 || "Quel est votre profil ?"}
        subtitle={t.hubSubtitle || "Choisissez la page qui correspond à votre situation."}
        ctaLabel={t.ctaDiaspora || "Je suis de la diaspora"}
        ctaHref="/profils/diaspora"
      />

      <section className="profils-select-section">
        <div className="container">
          <h2 className="section-title">Quatre profils, quatre parcours</h2>
          <p className="profils-select-text">
            Choisissez la situation la plus proche de la vôtre. Une page entière vous attend, avec les réponses à vos questions et le déroulé de votre dossier.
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
          <h2 className="section-title">Le même parcours fiable, quel que soit votre profil</h2>
          <p className="profils-parcours-text">
            Diagnostic, préparation à distance, formalités au Cameroun, remise des clés : le déroulé détaillé figure sur chaque page profil.
          </p>
          <div className="profils-links">
            <a href="/nos-services" className="profils-link">Découvrir nos services</a>
            <a href="/temoignages" className="profils-link">Voir les témoignages</a>
            <a href="/faq" className="profils-link">Consulter la FAQ</a>
          </div>
        </div>
      </section>

      <section className="cta-final-section">
        <div className="container">
          <h2>Vous hésitez entre deux profils ?</h2>
          <p>
            Un appel de diagnostic de 30 minutes permet de trancher, gratuitement.
          </p>
          <a href="/contact" className="cta-btn">
            Planifier mon appel de diagnostic
          </a>
        </div>
      </section>
    </>
  );
}
