// ============================================================
// FEDPAWA — Page /faq (FR) — nouvelle UI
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
      { slug: "q1", q: "Qu'est-ce que la domiciliation d'entreprise ?", a: "Elle permet d'installer le siège social de votre entreprise à une adresse commerciale établie - ici, au cœur de Logpom à Douala - sans louer un bureau dédié. Vous disposez d'une adresse crédible pour vos documents, vos clients et l'administration, avec réception et numérisation du courrier." },
      { slug: "q2", q: "Combien coûte une domiciliation chez FEDPAWA ?", a: "Deux formules au choix : Essentielle à 45 000 FCFA par mois (adresse, courrier numérisé, attestation) et Business à 95 000 FCFA par mois (avec salle de réunion 4 h/mois et téléphone dédié). Le devis détaillé est remis avant tout engagement, sans frais cachés." },
      { slug: "q3", q: "Puis-je créer mon entreprise en étant domicilié chez vous ?", a: "Oui. L'attestation de domiciliation est précisément l'un des documents exigés à l'immatriculation. Nous enchaînons domiciliation et création dans un seul parcours, avec un seul devis." },
      { slug: "q4", q: "Que devient mon courrier professionnel ?", a: "Il est reçu à l'adresse du siège, numérisé et rendu consultable dans votre espace client. Les originaux sont conservés puis remis sur demande ou lors de votre venue en agence." },
    ],
  },
  {
    slug: "creation",
    title: "Création d'entreprise",
    items: [
      { slug: "q5", q: "Quelle forme juridique choisir : SARL, SA ou autre ?", a: "Le choix dépend du nombre d'associés, du capital, de la fiscalité visée et du niveau de responsabilité souhaité. Lors du diagnostic, nous recommandons une forme argumentée par écrit." },
      { slug: "q6", q: "Combien de temps faut-il pour créer mon entreprise ?", a: "En moyenne 7 à 15 jours ouvrés après réception de votre dossier complet (9 jours en moyenne constatée en 2024). Le délai dépend du greffe et de la complétude de vos pièces ; l'espace client affiche l'avancement en temps réel." },
      { slug: "q7", q: "Peut-on créer son entreprise sans venir au Cameroun ?", a: "Oui : signature électronique des mandats et des statuts, dossier instruit à distance, suivi dans l'espace client. La plupart de nos clients de la diaspora n'ont pas voyagé pendant la procédure." },
      { slug: "q8", q: "Quels documents dois-je fournir ?", a: "Une pièce d'identité en cours de validité, un justificatif adapté à votre situation, et les informations sur l'activité et les associés. La liste exacte vous est remise après le diagnostic." },
    ],
  },
  {
    slug: "fiscalite",
    title: "Fiscalité",
    items: [
      { slug: "q9", q: "FEDPAWA peut-elle tenir ma comptabilité et mes déclarations ?", a: "Oui : tenue comptable, déclarations mensuelles et annuelles, rattrapage des situations en retard et assistance en cas de contrôle. Un calendrier fiscal complet vous est remis dès le démarrage du contrat." },
      { slug: "q10", q: "Que se passe-t-il si mes déclarations sont en retard ?", a: "Nous établissons d'abord l'état exact de votre situation, puis un plan de régularisation chiffré, poste par poste, avec l'administration. L'objectif est de reprendre le contrôle du calendrier le plus vite possible." },
      { slug: "q11", q: "Quelles sont mes obligations fiscales après la création ?", a: "Elles dépendent de votre régime et de votre activité. Nous posons votre calendrier fiscal dès la remise du kit du dirigeant, et chaque échéance est rappelée dans l'espace client." },
    ],
  },
  {
    slug: "oapi",
    title: "OAPI",
    items: [
      { slug: "q12", q: "Pourquoi passer par l'OAPI plutôt qu'un dépôt national ?", a: "L'OAPI regroupe 17 États membres dont le Cameroun : un seul dépôt protège votre droit sur l'ensemble de cet espace, ce qui est bien plus efficace que des dépôts pays par pays." },
      { slug: "q13", q: "Combien de temps dure la protection d'une marque ?", a: "Un dépôt auprès de l'OAPI protège votre marque 10 ans à compter de la date de dépôt, renouvelable indéfiniment par périodes de 10 ans. Nous suivons les échéances pour vous et vous alertons avant chaque renouvellement." },
    ],
  },
  {
    slug: "diaspora",
    title: "Diaspora",
    items: [
      { slug: "q14", q: "Dois-je obligatoirement avoir un associé local au Cameroun ?", a: "Non, pas obligatoirement : un associé étranger peut détenir la totalité d'une SARL au Cameroun dans la plupart des secteurs. Certaines activités restent réservées ou encadrées ; le point est tranché dès le diagnostic, avec la recommandation écrite de la structure adaptée à votre cas." },
      { slug: "q15", q: "Comment vérifier que mon entreprise existe réellement ?", a: "Vous recevez vos documents d'immatriculation officiels, vérifiables auprès des registres compétents. Nous vous accompagnons dans cette vérification - c'est votre garantie, pas la nôtre." },
      { slug: "q16", q: "Comment être sûr de ne pas me faire arnaquer ?", a: "Paiement par étapes franchies : 40 % au démarrage, 30 % au dépôt, 30 % à la remise des documents. Chaque action est tracée dans l'espace client, les documents officiels vous sont remis et l'interlocuteur est identifié. La confiance se vérifie, elle ne se promet pas." },
    ],
  },
  {
    slug: "espace-client",
    title: "Espace client",
    items: [
      { slug: "q17", q: "Comment suivre mon dossier en ligne ?", a: "Chaque étape franchie est enregistrée dans votre espace client : statut du dossier, documents à transmettre, courrier reçu, attestations disponibles au téléchargement." },
      { slug: "q18", q: "Mes documents sont-ils en sécurité ?", a: "Accès personnel protégé par authentification, transmission chiffrée (TLS), hébergement sécurisé avec sauvegardes quotidiennes et journalisation des accès." },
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

export default function FAQPage() {
  const locale = "fr";
  const t = getPageDictionary(locale, "faq");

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

      <section className="faq-search-section">
        <div className="container">
          <input
            type="text"
            className="faq-search-input"
            placeholder={t.recherchePlaceholder || "Rechercher une question..."}
          />
        </div>
      </section>

      <section className="faq-themes-section">
        <div className="container">
          <h2 className="section-title">{t.themesTitle || "Les 6 thèmes de la FAQ"}</h2>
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
          <h3 className="faq-relance-title">{t.relanceTitre || "Une question sans réponse ?"}</h3>
          <p className="faq-relance-text">{t.relanceText || "Prénom, e-mail, question - nous vous recontactons rapidement."}</p>
          <a href="/contact" className="faq-relance-btn">{t.relanceBtn || "Envoyer ma question"}</a>
        </div>
      </section>

      <section className="faq-maillage-section">
        <div className="container">
          <h3 className="faq-maillage-title">{t.linksTitle || "Pour aller plus loin"}</h3>
          <div className="faq-maillage-links">
            <a href="/nos-services" className="faq-link">Nos services</a>
            <a href="/profils" className="faq-link">Nos profils</a>
            <a href="/temoignages" className="faq-link">Témoignages</a>
            <a href="/contact" className="faq-link">Nous contacter</a>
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
