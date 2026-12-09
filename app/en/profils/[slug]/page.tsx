// ============================================================
// FEDPAWA — Page de profil détaillé /en/profils/[slug] (EN) — nouvelle UI
// Design system bleu nuit + Or, 8 blocs du cahier specs
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const PROFILS_DATA: Record<string, {
  id: string;
  label: string;
  href: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroCtaSub: string;
  situationTitle: string;
  situationText: string;
  situationPuces: string[];
  obstaclesReponses: Array<{ obstacle: string; reponse: string }>;
  parcoursTitle: string;
  etapes: Array<{ titre: string; texte: string }>;
  preuve: { chiffre: string; chiffreLabel: string; temoignage: string; temoignageAuthor: string };
  ctaFinal: { texte: string; bouton: string };
}> = {
  diaspora: {
    id: "diaspora",
    label: "Diaspora worker",
    href: "/en/profils/diaspora",
    description: "Create a company in Cameroon from abroad",
    heroTitle: "You are from the diaspora. Your company will be in Cameroon.",
    heroSubtitle: "You work in Paris, Brussels, Montreal or Dubai, and you want to build your company in Cameroon without residing there.",
    heroCta: "Schedule my diagnostic call",
    heroCtaSub: "30 minutes, free, by videoconference.",
    situationTitle: "Your situation",
    situationText: "You already send money back home. You finance loved ones, perhaps even a small business already in operation. But it all remains informal: nothing in your name, nothing to show a bank, nothing that grows in your file. What you are looking for is not just a piece of paper: it is a real company, registered, domiciled, waiting for you in Cameroon and that you will run from a distance.",
    situationPuces: [
      "You cannot travel for weeks to handle administrative formalities.",
      "You have heard stories of files disappearing along with the funds.",
      "You want official, verifiable documents, not promises.",
    ],
    obstaclesReponses: [
      { obstacle: "Inability to sign and deposit in person", reponse: "Mandates signed electronically and a power of attorney prepared by our teams; no travel is required to put the file together." },
      { obstacle: "Fear of dishonest middlemen", reponse: "Company registered in the Trade Register, official documents handed over and verifiable, payment as milestones are reached: 40% on commencement, 30% on filing, 30% on handover." },
      { obstacle: "Procedures poorly understood from abroad", reponse: "Your file is handled by specialists in Cameroonian company law; you only need to understand your project, not the procedure." },
      { obstacle: "Running the company after incorporation", reponse: "Domiciliation at the Logpom head office, mail receipt and digitisation, online client area and a dedicated contact reachable on WhatsApp or email." },
    ],
    parcoursTitle: "Your journey in four steps",
    etapes: [
      { titre: "Diagnostic by videoconference", texte: "30 minutes to frame the project: legal form, activity, capital, timeline. You leave with a written plan and a detailed quote." },
      { titre: "Remote preparation", texte: "You send your scanned documents; we prepare the articles of association, the mandate and the declarations. Everything is validated by electronic signature." },
      { titre: "Formalities in Cameroon", texte: "We file and follow up the application (incorporation, trade register, initial declarations). You track progress in your client area." },
      { titre: "Handover", texte: "You receive your full kit: incorporation documents, domiciliation address, client area access. Your company can start invoicing." },
    ],
    preuve: { chiffre: "84", chiffreLabel: "companies created for diaspora clients", temoignage: "« Articles signed from Paris on a Tuesday, company incorporated within 11 business days. I tracked every step from my client area like a parcel. »", temoignageAuthor: "Emmanuel T. — Paris, IT consulting" },
    ctaFinal: { texte: "Your Cameroonian company can exist before your next trip home. The first step takes 30 minutes.", bouton: "Book my diagnostic call" },
  },
  "entrepreneur-local": {
    id: "entrepreneur-local",
    label: "Local entrepreneur",
    href: "/en/profils/entrepreneur-local",
    description: "Formalize your activity in Cameroon",
    heroTitle: "You are in Cameroon. Give your activity a solid legal framework.",
    heroSubtitle: "Your business is running, or your project is ready: all it lacks is the structure that will make it credible — incorporation, a professional bank account, invoices in the company's name.",
    heroCta: "Start my company formation.",
    heroCtaSub: "",
    situationTitle: "Your situation",
    situationText: "You may be operating informally today, with customers asking for an invoice you cannot issue. Or your project is ready, but you have no idea where to start. In both cases, every week without a legal structure is a week of lost opportunities and risks accepted for no reason.",
    situationPuces: [
      "You are losing contracts for lack of a registered company and commercial documents.",
      "You hesitate between several legal forms without knowing which one protects you.",
      "You worry about the cost and duration of the procedures.",
    ],
    obstaclesReponses: [
      { obstacle: "Not knowing which legal form to choose", reponse: "A scoping interview followed by a written, reasoned recommendation: SARL, SA, GIE or sole proprietorship, depending on your activity and goals." },
      { obstacle: "Multiple, opaque procedures", reponse: "A single file prepared by our teams, filings and follow-ups handled by FEDPAWA; you only travel for what is strictly necessary." },
      { obstacle: "Opaque final cost", reponse: "A detailed, line-by-line quote before any commitment: SARL from 150,000 FCFA, all legal forms included." },
      { obstacle: "Not knowing what to do after incorporation", reponse: "The directors' kit includes the first-year tax calendar and access to the client area to track your obligations." },
    ],
    parcoursTitle: "Your journey",
    etapes: [
      { titre: "Diagnostic and choice of legal form", texte: "A scoping interview, then a written, reasoned recommendation: SARL, SA, GIE or sole proprietorship, depending on your activity and goals." },
      { titre: "Building the file", texte: "Remotely or at the agency, your supporting documents and articles of association are prepared and checked by our teams." },
      { titre: "Filing and incorporation", texte: "Filing with the registry and follow-up of the incorporation through to the trade register." },
      { titre: "Handover of the directors' kit", texte: "Official documents, first-year tax calendar and access to the client area to track your obligations." },
    ],
    preuve: { chiffre: "126", chiffreLabel: "entrepreneurs supported to incorporation", temoignage: "« Three weeks between the free diagnostic and my trade register. My customers finally have their invoices, and I won two public contracts. »", temoignageAuthor: "Michèle N. — Douala, restaurant-bar in Bonabéri" },
    ctaFinal: { texte: "Your activity deserves to exist in the trade register. The diagnostic is free and with no commitment.", bouton: "Start my company formation." },
  },
  "investisseur-etranger": {
    id: "investisseur-etranger",
    label: "Foreign investor",
    href: "/en/profils/investisseur-etranger",
    description: "Establish your presence in Cameroon from abroad",
    heroTitle: "You invest from abroad. Formalise your presence in Cameroon.",
    heroSubtitle: "A subsidiary, a representative office or simply a brand to protect: we structure your local presence — incorporation, domiciliation, taxation and OAPI filings — with a single French- and English-speaking contact.",
    heroCta: "Talk to a market-entry advisor.",
    heroCtaSub: "",
    situationTitle: "Your situation",
    situationText: "You know your market and your entry strategy: what you are missing is a local partner who turns that plan into registered, declared and protected entities. We play that role: a single contact who speaks your language, covers the formalities and reports to you through your client area.",
    situationPuces: [
      "You must choose between a subsidiary, a representative office or a partnership, without detailed knowledge of OHADA law.",
      "You are looking for a reliable local partner with verifiable references.",
      "You want your brands and contracts secured from day one on the market.",
    ],
    obstaclesReponses: [
      { obstacle: "Sector regulation and investment thresholds", reponse: "Prior analysis of your sector of activity and the applicable formalities before any commitment." },
      { obstacle: "The need for a trustworthy local partner", reponse: "A service company established in Douala, verifiable references, a written and enforceable service contract." },
      { obstacle: "Intellectual property protection", reponse: "OAPI trademark filings and licence agreements drafted by our teams to secure your rights across the whole OAPI area." },
      { obstacle: "Remote administration", reponse: "Domiciliation at the Logpom head office, mail digitisation, client area and a written monthly status report." },
    ],
    parcoursTitle: "Your journey",
    etapes: [
      { titre: "Entry study", texte: "Target structure, sector of activity, timeline: we analyse your situation before any commitment." },
      { titre: "Drafting of constitutive acts", texte: "Articles of association, declarations and constitutive acts prepared by our legal teams." },
      { titre: "Incorporation and domiciliation", texte: "Registry filings, registered address and initial declarations handled for you." },
      { titre: "Go-live and follow-up", texte: "Operations launched, mail digitised, written monthly report and reporting on demand." },
    ],
    preuve: { chiffre: "18", chiffreLabel: "presences structured in Douala", temoignage: "« Subsidiary incorporated and brand filed with the OAPI, one single contact from start to finish. The monthly report saved me two round trips from Brussels. »", temoignageAuthor: "Sophie D. — Brussels, Europe–Africa import-export" },
    ctaFinal: { texte: "Cameroon is won over with a clean structure. The first meeting can be booked in two minutes.", bouton: "Talk to a market-entry advisor." },
  },
  "pme-existante": {
    id: "pme-existante",
    label: "Existing SME",
    href: "/en/profils/pme-existante",
    description: "Secure and grow your SME",
    heroTitle: "Your SME is running. Secure its base, speed up its growth.",
    heroSubtitle: "A growing SME has no time for compliance, but can no longer afford to neglect it: tax declarations, customer and supplier contracts, a durable business address.",
    heroCta: "Review my compliance.",
    heroCtaSub: "",
    situationTitle: "Your situation",
    situationText: "Your company hires, invoices, grows — and the daily paperwork piles up as fast as revenue. Overdue declarations, improvised contracts, an unstable business address: each of these becomes a risk exactly when you need it least. Our role is to secure that foundation, with a single contact and full visibility in the client area.",
    situationPuces: [
      "Your tax and filing workload is eating into your time as a manager.",
      "Your customer and supplier contracts are outdated or improvised.",
      "Your business address is residential or unstable.",
      "Follow-up is scattered among several providers.",
    ],
    obstaclesReponses: [
      { obstacle: "Tax and filing workload that overflows", reponse: "We take over routine filings and the tax calendar: monthly and annual declarations, catch-up, assistance during audits." },
      { obstacle: "Improvised or outdated contracts", reponse: "Drafting and review of your commercial and employment contracts by our legal teams." },
      { obstacle: "Unstable or residential business address", reponse: "Commercial domiciliation in Logpom with mail management and an address certificate accepted by banks and partners." },
      { obstacle: "Follow-up scattered across several providers", reponse: "One single contact for tax, contracts and domiciliation, all visible in the client area." },
    ],
    parcoursTitle: "Your journey",
    etapes: [
      { titre: "Foundation audit", texte: "A review of your company's tax, contractual and business-address situation." },
      { titre: "Compliance plan", texte: "A costed plan, organised by priority, validated with you before any execution." },
      { titre: "Step-by-step execution", texte: "Declarations, contracts and domiciliation handled according to the agreed milestones." },
      { titre: "Monthly follow-up", texte: "Everything is visible in the client area, with one single contact for tax, contracts and domiciliation." },
    ],
    preuve: { chiffre: "34", chiffreLabel: "SMEs supported day to day", temoignage: "« Eighteen months without a single late declaration. My single contact knows my file better than I do, and my in-house accountant can finally breathe. »", temoignageAuthor: "Jean-Paul K. — Douala, construction, 14 employees" },
    ctaFinal: { texte: "Your growth deserves a solid administrative foundation. The initial audit is free.", bouton: "Review my compliance." },
  },
};

export const generateStaticParams = () => {
  return Object.keys(PROFILS_DATA).map((slug) => ({ slug }));
};

export const metadata: Metadata = {
  title: { absolute: "Client profiles | FEDPAWA Corporate Solutions" },
  description: "Discover the FEDPAWA journey designed for your situation: diaspora, local entrepreneur, foreign investor or SME.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/profils/[slug]",
    languages: {
      fr: "https://www.fedpawa.com/profils/[slug]",
      en: "https://www.fedpawa.com/en/profils/[slug]",
      "x-default": "https://www.fedpawa.com/profils/[slug]",
    },
  },
};

export default async function ProfilPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const data = PROFILS_DATA[slug];

  if (!data) {
    notFound();
  }

  const locale = "en";
  const t = getPageDictionary(locale, `profils_${slug}` as any);

  const allProfiles = Object.values(PROFILS_DATA).map((p) => ({
    id: p.id,
    label: p.label,
    href: p.href,
    description: p.description,
  }));

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || data.label}
        title={t.heroTitle || data.heroTitle}
        subtitle={t.heroSubtitle || data.heroSubtitle}
        ctaLabel={t.heroCta || data.heroCta}
        ctaHref="/en/contact"
      />
      {data.heroCtaSub && (
        <p className="hero-cta-note" style={{ textAlign: "center", marginTop: "8px", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
          {data.heroCtaSub}
        </p>
      )}

      <section className="profils-select-section">
        <div className="container">
          <h2 className="section-title">Choose your profile</h2>
          <div className="profile-grid">
            {allProfiles.map((p) => (
              <a key={p.id} href={p.href} className={`profile-card ${p.id === slug ? "active" : ""}`}>
                <span className="profile-card-arrow">{p.id === slug ? "●" : "→"}</span>
                <strong>{p.label}</strong>
                <span className="profile-card-tagline">{p.description}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="profil-detail-layout">
          <aside className="profil-detail-toc">
            <h3>On this page</h3>
            <ul>
              <li><a href="#situation">Your situation</a></li>
              <li><a href="#obstacles">Obstacles and answers</a></li>
              <li><a href="#parcours">Your journey in four steps</a></li>
              <li><a href="#preuve">Proof it works</a></li>
            </ul>
          </aside>

          <main className="profil-detail-content">
            <section id="situation" className="profil-section">
              <h2 className="section-title">{t.situationTitle || data.situationTitle}</h2>
              <p className="situation-text">{t.situationText || data.situationText}</p>
              <ul className="situation-bullets">
                {data.situationPuces.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </section>

            <section id="obstacles" className="profil-section section-alt">
              <h2 className="section-title">Obstacles and answers</h2>
              <div className="obstacle-pairs">
                {data.obstaclesReponses.map((o, i) => (
                  <div key={i} className="obstacle-row">
                    <div className="obstacle-card">
                      <span className="obstacle-label">Typical obstacle</span>
                      <p>{o.obstacle}</p>
                    </div>
                    <div className="obstacle-arrow">→</div>
                    <div className="obstacle-card reponse">
                      <span className="obstacle-label">FEDPAWA answer</span>
                      <p>{o.reponse}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="parcours" className="profil-section">
              <h2 className="section-title">{t.parcoursTitle || data.parcoursTitle}</h2>
              <div className="process-stepper">
                {data.etapes.map((e, i) => (
                  <div key={i} className="step-item">
                    <span className="step-num">{i + 1}</span>
                    <div>
                      <strong>{e.titre}</strong>
                      <p>{e.texte}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="preuve" className="profil-section section-alt">
              <h2 className="section-title">Proof it works</h2>
              <div className="proof-band">
                <div className="proof-stat">
                  <span className="proof-stat-value">{t.preuveChiffre || data.preuve.chiffre}</span>
                  <strong>{t.preuveChiffreLabel || data.preuve.chiffreLabel}</strong>
                </div>
                <figure className="testimonial-card proof-quote">
                  <span className="quote-mark">“</span>
                  <blockquote>{t.preuveTemoignage || data.preuve.temoignage}</blockquote>
                  <figcaption className="testimonial-author">
                    <span className="author-avatar">N</span>
                    <small>{data.preuve.temoignageAuthor}</small>
                  </figcaption>
                </figure>
              </div>
            </section>
          </main>
        </div>
      </div>

      <section className="cta-final-section">
        <div className="container">
          <h2>{t.ctaText || data.ctaFinal.texte}</h2>
          <a href="/en/contact" className="cta-btn">{t.ctaBtn || data.ctaFinal.bouton}</a>
        </div>
      </section>
    </>
  );
}
