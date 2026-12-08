// ============================================================
// FEDPAWA — Page /nos-services (FR)
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

const SERVICES = [
  {
    id: "domiciliation",
    title: "Domiciliation",
    text: "Une adresse commerciale crédible et pérenne au cœur de Logpom, Douala : siège social, réception et numérisation du courrier, salle de réunion sur rendez-vous. Inclus : contrat de domiciliation, attestation d'adresse, suivi du courrier dans l'espace client.",
  },
  {
    id: "creation",
    title: "Création d'entreprise",
    text: "De la forme juridique à l'immatriculation : diagnostic, préparation des statuts, dépôts au greffe et kit du dirigeant. Conçu pour les entrepreneurs locaux, la diaspora et les investisseurs.",
  },
  {
    id: "fiscalite",
    title: "Fiscalité",
    text: "Le calendrier fiscal tenu pour vous : déclarations périodiques déposées à temps, assistance en cas de contrôle, rattrapage de situations en retard.",
  },
  {
    id: "oapi",
    title: "OAPI",
    text: "Protection de vos marques, brevets et dessins industriels à l'échelle des 17 États membres de l'OAPI, depuis le dépôt jusqu'au renouvellement.",
  },
  {
    id: "contrats",
    title: "Contrats",
    text: "Rédaction et relecture de vos contrats commerciaux, de travail et de partenariat, avec des modèles adaptés au droit OHADA en vigueur.",
  },
];

const COMPARATIF = [
  { service: "Domiciliation", pourQui: "Toute entreprise sans siège stable", delai: "48 heures à 1 semaine", livrable: "Contrat et attestation de domiciliation" },
  { service: "Création d'entreprise", pourQui: "Porteurs de projet, diaspora, investisseurs", delai: "Variable selon le dossier", livrable: "Documents d'immatriculation" },
  { service: "Fiscalité", pourQui: "Entreprises en activité", delai: "Engagement mensuel", livrable: "Déclarations déposées à temps" },
  { service: "OAPI", pourQui: "Créateurs de marque, innovateurs", delai: "Variable selon le dépôt", livrable: "Certificat de dépôt" },
  { service: "Contrats", pourQui: "Toutes entreprises", delai: "3 à 10 jours", livrable: "Contrat prêt à signer" },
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
  description: "Domiciliation, création d'entreprise, fiscalité, OAPI et contrats : découvrez ce que nous faisons et le déroulement de chaque parcours.",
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
        subtitle={t.heroSubtitle || "Domicilier, créer, déclarer, protéger, contractualiser : cinq métiers, une seule équipe, à Douala Logpom."}
        ctaLabel={t.heroCta || "Trouver le service qu'il me faut"}
        ctaHref="#services"
      />

      {/* B2 - Grille de services */}
      <section id="services" style={{ padding: "48px 20px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "32px", color: "#0A1424" }}>
          Nos cinq services
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {SERVICES.map((s) => (
            <div
              key={s.id}
              style={{
                border: "1px solid #E2DDD5",
                borderRadius: 12,
                padding: "24px",
                background: "#fff",
                transition: "all 0.2s",
              }}
            >
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0A1424", margin: "0 0 12px 0" }}>
                {s.title}
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.5, margin: 0 }}>
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* B4 - Tableau comparatif */}
      <section style={{ padding: "48px 20px", background: "#F8F7F4" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "32px", color: "#0A1424" }}>
          Comparatif des services
        </h2>
        <table
          style={{
            width: "100%",
            maxWidth: "1000px",
            margin: "0 auto",
            borderCollapse: "collapse",
            background: "#fff",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <thead>
            <tr style={{ background: "#15294D", color: "#fff" }}>
              {["Service", "Pour qui", "Délai indicatif", "Livrable principal"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.9rem" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARATIF.map((row, i) => (
              <tr
                key={i}
                style={{
                  borderBottom: "1px solid #E2DDD5",
                  background: i % 2 === 0 ? "#fff" : "#fafafa",
                }}
              >
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0A1424" }}>{row.service}</td>
                <td style={{ padding: "12px 16px", color: "#374151" }}>{row.pourQui}</td>
                <td style={{ padding: "12px 16px", color: "#374151" }}>{row.delai}</td>
                <td style={{ padding: "12px 16px", color: "#374151" }}>{row.livrable}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* B5 - Comment ça marche */}
      <section style={{ padding: "48px 20px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "40px", color: "#0A1424" }}>
          Comment ça marche
        </h2>
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "32px",
          }}
        >
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0A1424", marginBottom: "20px" }}>
              Domiciliation
            </h3>
            {PARCOURS_DOMICILIATION.map((e, i) => (
              <div key={i} style={{ marginBottom: "24px" }}>
                <span style={{ display: "inline-block", background: "#15294D", color: "#fff", width: "32px", height: "32px", borderRadius: "50%", textAlign: "center", lineHeight: "32px", marginBottom: "8px", fontWeight: 700 }}>
                  {i + 1}
                </span>
                <div style={{ fontWeight: 700, color: "#0A1424", marginBottom: "6px" }}>{e.titre}</div>
                <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.5, margin: 0 }}>{e.texte}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0A1424", marginBottom: "20px" }}>
              Création d'entreprise
            </h3>
            {PARCOURS_CREATION.map((e, i) => (
              <div key={i} style={{ marginBottom: "24px" }}>
                <span style={{ display: "inline-block", background: "#15294D", color: "#fff", width: "32px", height: "32px", borderRadius: "50%", textAlign: "center", lineHeight: "32px", marginBottom: "8px", fontWeight: 700 }}>
                  {i + 1}
                </span>
                <div style={{ fontWeight: 700, color: "#0A1424", marginBottom: "6px" }}>{e.titre}</div>
                <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.5, margin: 0 }}>{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B6 - CTA final */}
      <section
        style={{
          background: "#15294D",
          color: "#fff",
          padding: "48px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "16px" }}>
          Prêt à démarrer ?
        </h2>
        <p style={{ fontSize: "1rem", marginBottom: "24px", opacity: 0.9 }}>
          Choisissez le service adapté à votre besoin et commencez votre dossier en ligne.
        </p>
        <a
          href="/contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#D4AF37",
            color: "#0A1424",
            padding: "14px 32px",
            borderRadius: 8,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Créer mon dossier
        </a>
      </section>
    </>
  );
}
