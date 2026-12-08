// ============================================================
// FEDPAWA — Page /faq (FR) — données depuis API Laravel
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

interface FaqItem {
  theme: string;
  q: string;
  a: string;
}

interface FaqResponse {
  faqs: FaqItem[];
}

async function fetchFaq(): Promise<FaqItem[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/faq`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = (await res.json()) as FaqResponse;
    return data.faqs;
  } catch {
    return [
      {
        theme: "Domiciliation",
        q: "Qu'est-ce que la domiciliation d'entreprise ?",
        a: "Elle permet d'installer le siège social de votre entreprise à une adresse commerciale établie - ici, au cœur de Logpom à Douala - sans louer un bureau dédié. Vous disposez d'une adresse crédible pour vos documents, vos clients et l'administration, avec réception et numérisation du courrier.",
      },
      {
        theme: "Domiciliation",
        q: "Combien coûte une domiciliation chez FEDPAWA ?",
        a: "Notre grille comprend plusieurs formules adaptées à vos besoins. Le devis détaillé est remis avant tout engagement, sans frais cachés.",
      },
      {
        theme: "Création d'entreprise",
        q: "Peut-on créer son entreprise sans venir au Cameroun ?",
        a: "Oui : signature électronique des mandats et des statuts, dossier instruit à distance, suivi dans l'espace client.",
      },
    ];
  }
}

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

export default async function FAQPage() {
  const locale = "fr";
  const t = getPageDictionary(locale, "faq");
  const faqs = await fetchFaq();

  const themes = [...new Set(faqs.map((f) => f.theme))];

  return (
    <div className="faq-page">
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Questions fréquentes"}
        title={t.heroTitle || "Questions fréquentes | FEDPAWA Corporate Solutions"}
        subtitle={t.heroSubtitle || "Réponses claires à vos questions."}
        ctaLabel={t.heroCta || "Nous contacter"}
        ctaHref="/contact"
      />
      <section className="faq-search">
        <div className="faq-search-wrapper">
          <input type="text" placeholder={t.recherchePlaceholder || "Rechercher une question..."} className="faq-search-input" />
        </div>
      </section>
      <section className="faq-themes">
        {themes.map((theme) => {
          const items = faqs.filter((f) => f.theme === theme);
          return (
            <section key={theme} className="faq-theme-section">
              <h3 className="faq-theme-title">{theme}</h3>
              <div className="faq-items">
                {items.map((item) => (
                  <div key={item.q} className="faq-item">
                    <div className="faq-question">{item.q}</div>
                    <div className="faq-answer">{item.a}</div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </section>
      <section className="faq-relance">
        <h3 className="faq-relance-title">{t.relanceTitre || "Une question sans réponse ?"}</h3>
        <p className="faq-relance-text">{t.relanceText || "Prénom, e-mail, question - nous vous recontactons rapidement."}</p>
        <a href="/contact" className="faq-relance-btn">{t.relanceBtn || "Envoyer ma question"}</a>
      </section>
      <section className="faq-maillage">
        <h3 className="faq-maillage-title">{t.maillageTitle || "En savoir plus"}</h3>
        <div className="faq-maillage-links">
          <a href="/nos-services" className="faq-link">Nos services</a>
          <a href="/profils" className="faq-link">Nos profils</a>
          <a href="/contact" className="faq-link">Nous contacter</a>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((item) => ({
              "@type": "Question",
              "name": item.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
