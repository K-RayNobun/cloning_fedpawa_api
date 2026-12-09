// ============================================================
// FEDPAWA — Page /nos-services (FR) — nouvelle UI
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
      "Une adresse commerciale crédible et pérenne au cœur de Logpom, Douala : siège social, réception et numérisation du courrier, salle de réunion sur rendez-vous. Inclus : contrat de domiciliation, attestation d'adresse, suivi du courrier dans l'espace client.",
    prix: "Dès 45 000 FCFA/mois",
    delai: "48 heures",
  },
  {
    id: "creation",
    title: "Création d'entreprise",
    text:
      "De la forme juridique à l'immatriculation : diagnostic, préparation des statuts, dépôts au greffe et kit du dirigeant. Conçu pour les entrepreneurs locaux, la diaspora et les investisseurs.",
    prix: "Dès 150 000 FCFA",
    delai: "7 à 15 jours ouvrés",
  },
  {
    id: "fiscalite",
    title: "Fiscalité",
    text:
      "Le calendrier fiscal tenu pour vous : déclarations périodiques déposées à temps, assistance en cas de contrôle, rattrapage de situations en retard.",
    prix: "Dès 35 000 FCFA/mois",
    delai: "Engagement mensuel",
  },
  {
    id: "oapi",
    title: "OAPI",
    text:
      "Protection de vos marques, brevets et dessins industriels à l'échelle des 17 États membres de l'OAPI, depuis le dépôt jusqu'au renouvellement.",
    prix: "Dès 400 000 FCFA",
    delai: "3 à 6 mois (délai OAPI)",
  },
  {
    id: "contrats",
    title: "Contrats",
    text:
      "Rédaction et relecture de vos contrats commerciaux, de travail et de partenariat, avec des modèles adaptés au droit OHADA en vigueur.",
    prix: "Dès 75 000 FCFA",
    delai: "3 à 10 jours ouvrés",
  },
];

const COMPARATIF = [
  {
    service: "Domiciliation",
    pourQui: "Toute entreprise sans siège stable",
    delai: "48 heures à 1 semaine",
    livrable: "Contrat et attestation de domiciliation",
  },
  {
    service: "Création d'entreprise",
    pourQui: "Porteurs de projet, diaspora, investisseurs",
    delai: "Variable selon le dossier",
    livrable: "Documents d'immatriculation",
  },
  {
    service: "Fiscalité",
    pourQui: "Entreprises en activité",
    delai: "Engagement mensuel",
    livrable: "Déclarations déposées à temps",
  },
  {
    service: "OAPI",
    pourQui: "Créateurs de marque, innovateurs",
    delai: "Variable selon le dépôt",
    livrable: "Certificat de dépôt",
  },
  {
    service: "Contrats",
    pourQui: "Toutes entreprises",
    delai: "3 à 10 jours",
    livrable: "Contrat prêt à signer",
  },
];

const PARCOURS_DOMICILIATION = [
  { titre: "Souscription en ligne", texte: "Choix de l'offre et démarrage depuis le tunnel de souscription sécurisé ; vous créez votre accès espace client." },
  { titre: "Signature et documents", texte: "Contrat de domiciliation signé électroniquement, pièces justificatives transmises." },
  { titre: "Installation", texte: "Mise à disposition de l'adresse, activation de la réception du courrier." },
  { titre: "Mise en service", texte: "Courrier numérisé visible dans l'espace client, attestation d'adresse disponible au téléchargement." },
];

const PARCOURS_CREATION = [
  { titre: "Diagnostic", texte: "Appel de cadrage et recommandation écrite de la forme juridique." },
  { titre: "Constitution du dossier", texte: "Statuts, déclarations et pièces préparés par nos équipes, validés par signature électronique." },
  { titre: "Dépôt et immatriculation", texte: "Dépôt au greffe, suivi du registre du commerce, publications requises." },
  { titre: "Remise du kit", texte: "Documents officiels, attestation d'adresse si domicilié, accès espace client et calendrier fiscal de première année." },
];

export const metadata: Metadata = {
  title: { absolute: "Nos services et notre méthode | FEDPAWA" },
  description:
    "Domiciliation, création d'entreprise, fiscalité, OAPI et contrats : découvrez ce que nous faisons et le déroulement de chaque parcours.",
  alternates: {
    canonical: "https://www.fedpawa.com/nos-services",
    languages: {
      fr: "https://www.fedpawa.com/nos-services",
      en: "https://www.fedpawa.com/en/nos-services",
      "x-default": "https://www.fedpawa.com/nos-services",
    },
  },
};

export default function NosServicesPage() {
  const locale = "fr";
  const t = getPageDictionary(locale, "nos_services");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Accueil", href: "/" },
          { label: "Nos services", href: "/nos-services" },
        ]}
      />
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Nos services"}
        title={t.heroTitle || "Tout ce que FEDPAWA fait pour votre entreprise - et comment."}
        subtitle={
          t.heroSubtitle ||
          "Domicilier, créer, déclarer, protéger, contractualiser : cinq métiers, une seule équipe, à Douala Logpom."
        }
        ctaLabel={t.heroCta || "Trouver le service qu'il me faut"}
        ctaHref="#services"
      />

      {/* B2 - Grille de services */}
      <section id="services" className="services-grid-section">
        <div className="container">
          <h2 className="section-title">Nos cinq services</h2>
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

      {/* B4 - Tableau comparatif */}
      <section className="comparatif-section">
        <div className="container">
          <h2 className="section-title">Comparatif des services</h2>
          <table className="comparatif-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Pour qui</th>
                <th>Délai indicatif</th>
                <th>Livrable principal</th>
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

      {/* B5 - Comment ça marche */}
      <section className="parcours-section">
        <div className="container">
          <h2 className="section-title">Comment ça marche</h2>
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
              <h3>Création d'entreprise</h3>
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
          <h2>Prêt à démarrer ?</h2>
          <p>
            Choisissez le service adapté à votre besoin et commencez votre dossier en ligne.
          </p>
          <a href="/contact" className="cta-btn">
            Créer mon dossier
          </a>
        </div>
      </section>
    </>
  );
}
