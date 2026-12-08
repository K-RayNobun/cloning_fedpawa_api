// ============================================================
// FEDPAWA — Page /faq (FR)
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const FAQ_ITEMS = [
  { theme: "Domiciliation", q: "Qu'est-ce que la domiciliation d'entreprise ?", a: "Elle permet d'installer le siège social de votre entreprise à une adresse commerciale établie - ici, au cœur de Logpom à Douala - sans louer un bureau dédié. Vous disposez d'une adresse crédible pour vos documents, vos clients et l'administration, avec réception et numérisation du courrier." },
  { theme: "Domiciliation", q: "Combien coûte une domiciliation chez FEDPAWA ?", a: "Notre grille comprend plusieurs formules adaptées à vos besoins. Le devis détaillé est remis avant tout engagement, sans frais cachés." },
  { theme: "Domiciliation", q: "Puis-je créer mon entreprise en étant domicilié chez vous ?", a: "Oui. L'attestation de domiciliation est précisément l'un des documents exigés à l'immatriculation. Nous enchaînons domiciliation et création dans un seul parcours, avec un seul devis." },
  { theme: "Domiciliation", q: "Que devient mon courrier professionnel ?", a: "Il est reçu à l'adresse du siège, numérisé et rendu consultable dans votre espace client. Les originaux sont conservés puis remis sur demande ou lors de votre venue en agence." },
  { theme: "Création d'entreprise", q: "Quelle forme juridique choisir : SARL, SA ou autre ?", a: "Le choix dépend du nombre d'associés, du capital, de la fiscalité visée et du niveau de responsabilité souhaité. Lors du diagnostic, nous recommandons une forme argumentée par écrit." },
  { theme: "Création d'entreprise", q: "Combien de temps faut-il pour créer mon entreprise ?", a: "Le délai dépend du greffe et de la complétude de vos pièces ; l'espace client affiche l'avancement en temps réel." },
  { theme: "Création d'entreprise", q: "Peut-on créer son entreprise sans venir au Cameroun ?", a: "Oui : signature électronique des mandats et des statuts, dossier instruit à distance, suivi dans l'espace client. La plupart de nos clients de la diaspora n'ont pas voyagé pendant la procédure." },
  { theme: "Création d'entreprise", q: "Quels documents dois-je fournir ?", a: "Une pièce d'identité en cours de validité, un justificatif adapté à votre situation, et les informations sur l'activité et les associés. La liste exacte vous est remise après le diagnostic." },
  { theme: "Fiscalité", q: "FEDPAWA peut-elle tenir ma comptabilité et mes déclarations ?", a: "L'offre fiscale couvre la tenue comptable, les déclarations périodiques et l'assistance en cas de contrôle, avec un calendrier qui vous est remis dès le démarrage." },
  { theme: "Fiscalité", q: "Que se passe-t-il si mes déclarations sont en retard ?", a: "Nous établissons d'abord l'état exact de votre situation, puis un plan de régularisation chiffré. L'objectif est de reprendre le contrôle du calendrier le plus vite possible." },
  { theme: "Fiscalité", q: "Quelles sont mes obligations fiscales après la création ?", a: "Elles dépendent de votre régime et de votre activité. Nous posons votre calendrier fiscal dès la remise du kit du dirigeant, et chaque échéance est rappelée dans l'espace client." },
  { theme: "OAPI", q: "Pourquoi passer par l'OAPI plutôt qu'un dépôt national ?", a: "L'OAPI regroupe 17 États membres dont le Cameroun : un seul dépôt protège votre droit sur l'ensemble de cet espace, ce qui est bien plus efficace que des dépôts pays par pays." },
  { theme: "OAPI", q: "Combien de temps dure la protection d'une marque ?", a: "La durée légale de protection d'une marque OAPI est de 10 ans, renouvelable. Nous suivons les échéances pour vous et vous alertons avant chaque renouvellement." },
  { theme: "Diaspora", q: "Dois-je obligatoirement avoir un associé local au Cameroun ?", a: "Selon la forme juridique et le secteur d'activité, un associé local peut être requis. Le point est tranché dès le diagnostic, avec la recommandation écrite de la structure adaptée à votre cas." },
  { theme: "Diaspora", q: "Comment vérifier que mon entreprise existe réellement ?", a: "Vous recevez vos documents d'immatriculation officiels, vérifiables auprès des registres compétents. Nous vous accompagnons dans cette vérification - c'est votre garantie, pas la nôtre." },
  { theme: "Diaspora", q: "Comment être sûr de ne pas me faire arnaquer ?", a: "Paiement par étapes franchies, documents officiels remis, espace client qui trace chaque action, interlocuteur identifié. La confiance se vérifie, elle ne se promet pas." },
  { theme: "Espace client", q: "Comment suivre mon dossier en ligne ?", a: "Chaque étape franchie est enregistrée dans votre espace client : statut du dossier, documents à transmettre, courrier reçu, attestations disponibles au téléchargement." },
  { theme: "Espace client", q: "Mes documents sont-ils en sécurité ?", a: "Accès personnel protégé par authentification, transmission chiffrée, hébergement sécurisé. Vos documents sont protégés selon les standards de sécurité en vigueur." },
];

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

  const themes = [...new Set(FAQ_ITEMS.map((f) => f.theme))];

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
