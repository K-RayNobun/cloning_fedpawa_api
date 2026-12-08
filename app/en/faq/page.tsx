// ============================================================
// FEDPAWA — Page /en/faq (EN) — données depuis API Laravel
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
        q: "What is company domiciliation?",
        a: "It allows you to set up your company's registered office at an established business address - here, in the heart of Logpom in Douala - without renting a dedicated office.",
      },
      {
        theme: "Domiciliation",
        q: "How much does domiciliation cost at FEDPAWA?",
        a: "Our grid includes several formulas adapted to your needs. The detailed quote is provided before any commitment, without hidden fees.",
      },
      {
        theme: "Création d'entreprise",
        q: "Can I create my company without coming to Cameroon?",
        a: "Yes: electronic signature of mandates and articles of association, file handled remotely, follow-up in the client area.",
      },
    ];
  }
}

export const metadata: Metadata = {
  title: { absolute: "Frequently asked questions | FEDPAWA Corporate Solutions" },
  description: "Clear answers to the most frequent questions about domiciliation, company formation, taxation and OAPI in Cameroon.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/faq",
    languages: {
      fr: "https://www.fedpawa.com/faq",
      en: "https://www.fedpawa.com/en/faq",
      "x-default": "https://www.fedpawa.com/faq",
    },
  },
};

export default async function FAQPage() {
  const locale = "en";
  const t = getPageDictionary(locale, "faq");
  const faqs = await fetchFaq();

  const themes = [...new Set(faqs.map((f) => f.theme))];

  return (
    <div className="faq-page">
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Frequently asked questions"}
        title={t.heroTitle || "Frequently asked questions | FEDPAWA Corporate Solutions"}
        subtitle={t.heroSubtitle || "Clear answers to your questions."}
        ctaLabel={t.heroCta || "Contact us"}
        ctaHref="/en/contact"
      />
      <section className="faq-search">
        <div className="faq-search-wrapper">
          <input type="text" placeholder={t.recherchePlaceholder || "Search for a question..."} className="faq-search-input" />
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
        <h3 className="faq-relance-title">{t.relanceTitre || "A question without an answer?"}</h3>
        <p className="faq-relance-text">{t.relanceText || "First name, email, question - we will contact you quickly."}</p>
        <a href="/en/contact" className="faq-relance-btn">{t.relanceBtn || "Send my question"}</a>
      </section>
      <section className="faq-maillage">
        <h3 className="faq-maillage-title">{t.maillageTitle || "Learn more"}</h3>
        <div className="faq-maillage-links">
          <a href="/en/nos-services" className="faq-link">Our services</a>
          <a href="/en/profils" className="faq-link">Our profiles</a>
          <a href="/en/contact" className="faq-link">Contact us</a>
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
