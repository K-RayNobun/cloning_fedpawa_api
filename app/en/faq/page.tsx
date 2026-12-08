// ============================================================
// FEDPAWA — Page /en/faq (EN)
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const FAQ_ITEMS = [
  { theme: "Domiciliation", q: "What is company domiciliation?", a: "It allows you to set up your company's registered office at an established business address - here, in the heart of Logpom in Douala - without renting a dedicated office." },
  { theme: "Domiciliation", q: "How much does domiciliation cost at FEDPAWA?", a: "Our grid includes several formulas adapted to your needs. The detailed quote is provided before any commitment, without hidden fees." },
  { theme: "Domiciliation", q: "Can I create my company while domiciled with you?", a: "Yes. The domiciliation certificate is precisely one of the documents required for registration. We combine domiciliation and formation in a single journey, with a single quote." },
  { theme: "Création d'entreprise", q: "Which legal form to choose: SARL, SA or other?", a: "The choice depends on the number of partners, the capital, the targeted taxation and the desired level of liability." },
  { theme: "Création d'entreprise", q: "How long does it take to create my company?", a: "The time depends on the registry and the completeness of your documents; the client area shows progress in real time." },
  { theme: "Création d'entreprise", q: "Can I create my company without coming to Cameroon?", a: "Yes: electronic signature of mandates and articles of association, file handled remotely, follow-up in the client area." },
  { theme: "Fiscalité", q: "Can FEDPAWA handle my accounting and declarations?", a: "The tax offer covers bookkeeping, periodic declarations and assistance in case of audit." },
  { theme: "OAPI", q: "Why go through OAPI rather than a national filing?", a: "OAPI groups 17 member countries including Cameroon: a single filing protects your right across the entire area." },
  { theme: "OAPI", q: "How long does trademark protection last?", a: "Trademark protection under OAPI lasts 10 years, renewable. We follow the deadlines for you and alert you before each renewal." },
  { theme: "Diaspora", q: "Do I absolutely need a local partner in Cameroon?", a: "Depending on the legal form and sector of activity, a local partner may be required." },
  { theme: "Espace client", q: "How to track my file online?", a: "Every completed step is recorded in your client area: file status, documents to send, mail received, certificates available for download." },
  { theme: "Espace client", q: "Are my documents secure?", a: "Personal access protected by authentication, encrypted transmission, secure hosting." },
];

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

export default function FAQPage() {
  const locale = "en";
  const t = getPageDictionary(locale, "faq");

  const themes = [...new Set(FAQ_ITEMS.map((f) => f.theme))];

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
        {themes.map((theme, ti) => {
          const items = FAQ_ITEMS.filter((f) => f.theme === theme);
          return (
            <section key={theme} className="faq-theme-section">
              <h3 className="faq-theme-title">{theme}</h3>
              <div className="faq-items">
                {items.map((item, ii) => (
                  <div key={ti + "-" + ii} className="faq-item">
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
            "mainEntity": FAQ_ITEMS.map((item) => ({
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
