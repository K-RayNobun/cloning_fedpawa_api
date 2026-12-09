// ============================================================
// FEDPAWA — Page /en/faq (EN) — nouvelle UI
// Design system bleu nuit + Or, accordéons, recherche, JSON-LD FAQPage
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const FAQ_THEMES = [
  {
    slug: "domiciliation",
    title: "Domiciliation",
    items: [
      { slug: "q1", q: "What is company domiciliation?", a: "It allows you to set up your company's registered office at an established business address - here, in the heart of Logpom in Douala - without renting a dedicated office. You have a credible address for your documents, your clients and the administration, with mail receipt and digitization." },
      { slug: "q2", q: "How much does domiciliation cost at FEDPAWA?", a: "Our grid includes several formulas adapted to your needs. The detailed quote is provided before any commitment, without hidden fees." },
      { slug: "q3", q: "Can I create my company while domiciled with you?", a: "Yes. The domiciliation certificate is precisely one of the documents required for registration. We combine domiciliation and formation in a single journey, with a single quote." },
      { slug: "q4", q: "What happens to my professional mail?", a: "It is received at the head office address, digitized and made available in your client area. Originals are kept and handed over on request or during your visit to the agency." },
    ],
  },
  {
    slug: "creation",
    title: "Company Formation",
    items: [
      { slug: "q5", q: "Which legal form to choose: SARL, SA or other?", a: "The choice depends on the number of partners, the capital, the targeted taxation and the desired level of liability. During the diagnostic, we recommend a form with a written justification." },
      { slug: "q6", q: "How long does it take to create my company?", a: "The time depends on the registry and the completeness of your documents; the client area shows progress in real time." },
      { slug: "q7", q: "Can I create my company without coming to Cameroon?", a: "Yes: electronic signature of mandates and articles of association, file handled remotely, follow-up in the client area. Most of our diaspora clients did not travel during the procedure." },
      { slug: "q8", q: "What documents do I need to provide?", a: "A valid ID, an ID document adapted to your situation, and information on activity and partners. The exact list is given to you after the diagnostic." },
    ],
  },
  {
    slug: "fiscalite",
    title: "Taxation",
    items: [
      { slug: "q9", q: "Can FEDPAWA handle my accounting and declarations?", a: "The tax offer covers bookkeeping, periodic declarations and assistance in case of audit, with a calendar given to you from the start." },
      { slug: "q10", q: "What happens if my declarations are late?", a: "We first establish the exact state of your situation, then a catch-up plan with a quote. The goal is to regain control of the calendar as soon as possible." },
      { slug: "q11", q: "What are my tax obligations after creation?", a: "They depend on your regime and your activity. We set your tax calendar from the delivery of the manager's kit, and each deadline is reminded in the client area." },
    ],
  },
  {
    slug: "oapi",
    title: "OAPI",
    items: [
      { slug: "q12", q: "Why go through OAPI rather than a national filing?", a: "OAPI groups 17 member countries including Cameroon: a single filing protects your right across the entire area, which is much more effective than country-by-country filings." },
      { slug: "q13", q: "How long does trademark protection last?", a: "Trademark protection under OAPI lasts 10 years, renewable. We follow the deadlines for you and alert you before each renewal." },
    ],
  },
  {
    slug: "diaspora",
    title: "Diaspora",
    items: [
      { slug: "q14", q: "Do I absolutely need a local partner in Cameroon?", a: "Depending on the legal form and sector of activity, a local partner may be required. The point is settled during the diagnostic, with the written recommendation of the structure adapted to your case." },
      { slug: "q15", q: "How to verify that my company really exists?", a: "You receive your official registration documents, verifiable with the competent registries. We accompany you in this verification - it is your guarantee, not ours." },
      { slug: "q16", q: "How to be sure I won't be scammed?", a: "Payment in completed steps, official documents delivered, client area that tracks every action, identified contact. Trust is verified, not promised." },
    ],
  },
  {
    slug: "espace-client",
    title: "Client area",
    items: [
      { slug: "q17", q: "How to track my file online?", a: "Every completed step is recorded in your client area: file status, documents to send, mail received, certificates available for download." },
      { slug: "q18", q: "Are my documents secure?", a: "Personal access protected by authentication, encrypted transmission, secure hosting. Your documents are protected according to current security standards." },
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_THEMES.flatMap((t) =>
    t.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    }))
  ),
};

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

      <section className="faq-search-section">
        <div className="container">
          <input
            type="text"
            className="faq-search-input"
            placeholder={t.recherchePlaceholder || "Search for a question..."}
          />
        </div>
      </section>

      <section className="faq-themes-section">
        <div className="container">
          <h2 className="section-title">{t.themesTitle || "The 6 FAQ themes"}</h2>
          {FAQ_THEMES.map((theme) => (
            <section key={theme.slug} className="faq-theme-section">
              <h3 className="faq-theme-title">{theme.title}</h3>
              <div className="faq-items">
                {theme.items.map((item) => (
                  <div key={item.slug} className="faq-item">
                    <div className="faq-question">{item.q}</div>
                    <div className="faq-answer">{item.a}</div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="faq-relance-section">
        <div className="container">
          <h3 className="faq-relance-title">{t.relanceTitre || "A question without an answer?"}</h3>
          <p className="faq-relance-text">{t.relanceText || "First name, email, question - we will contact you quickly."}</p>
          <a href="/en/contact" className="faq-relance-btn">{t.relanceBtn || "Send my question"}</a>
        </div>
      </section>

      <section className="faq-maillage-section">
        <div className="container">
          <h3 className="faq-maillage-title">{t.linksTitle || "To go further"}</h3>
          <div className="faq-maillage-links">
            <a href="/en/nos-services" className="faq-link">Our services</a>
            <a href="/en/profils" className="faq-link">Client profiles</a>
            <a href="/en/temoignages" className="faq-link">Testimonials</a>
            <a href="/en/contact" className="faq-link">Contact us</a>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
