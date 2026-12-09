// ============================================================
// FEDPAWA — Page /temoignages (FR) — nouvelle UI
// Design system bleu nuit + Or, témoignages, études de cas, chiffres
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

const CHIFFRES = [
  { valeur: "250", label: "entreprises accompagnées" },
  { valeur: "12", label: "pays d'origine des clients" },
  { valeur: "9", label: "délai moyen de création (jours)" },
  { valeur: "96", label: "taux de satisfaction" },
];

const TEMOIGNAGES = [
  {
    badge: "diaspora",
    citation:
      "Statuts signés depuis Paris un mardi, société immatriculée en 11 jours ouvrés. J'ai suivi chaque étape depuis mon espace client comme on suit un colis.",
    author: "Emmanuel T. — Paris, conseil en informatique",
  },
  {
    badge: "local",
    citation:
      "Trois semaines entre le diagnostic gratuit et mon registre du commerce. Mes clients ont enfin leurs factures, et j'ai décroché deux marchés publics.",
    author: "Michèle N. — Douala, resto-bar à Bonabéri",
  },
  {
    badge: "investisseur",
    citation:
      "Filiale immatriculée et marque déposée à l'OAPI, un seul interlocuteur du début à la fin. Le point mensuel m'a évité deux allers-retours depuis Bruxelles.",
    author: "Sophie D. — Bruxelles, import-export Europe–Afrique",
  },
  {
    badge: "pme",
    citation:
      "Dix-huit mois sans une seule déclaration en retard. Mon interlocuteur unique connaît mon dossier mieux que moi.",
    author: "Jean-Paul K. — Douala, BTP, 14 salariés",
  },
];

const ETUDES_DE_CAS = [
  {
    anchor: "etude-diaspora",
    badge: "diaspora",
    title: "Créer une SARL de conseil depuis Lyon",
    contexte: "Ingénieur informaticien à Lyon, Emmanuel voulait une SARL de conseil à Douala sans quitter son poste ni multiplier les intermédiaires.",
    besoin: "Création sans déplacement, délai cible inférieur à un mois, documents officiels vérifiables et adresse crédible pour la banque.",
    reponse: "Parcours diaspora complet : statuts préparés et signés à distance, immatriculation suivie au greffe, domiciliation Logpom, espace client activé dès la première semaine.",
    resultat: "SARL immatriculée en 11 jours ouvrés, compte bancaire professionnel ouvert la semaine suivante, première facture émise 4 semaines après le premier contact.",
  },
  {
    anchor: "etude-local",
    badge: "local",
    title: "Formaliser un commerce informel à Douala",
    contexte: "Commerçante à Douala depuis trois ans, Michèle perdait des marchés : ses clients exigeaient des factures qu'une activité informelle ne peut pas émettre.",
    besoin: "Immatriculation rapide, choix de la forme juridique, compte bancaire professionnel et calendrier fiscal clair pour démarrer en règle.",
    reponse: "Diagnostic gratuit, recommandation écrite d'une SARL, dossier unique préparé et déposé par FEDPAWA, kit du dirigeant remis avec le calendrier fiscal de première année.",
    resultat: "Entreprise immatriculée en 21 jours, deux appels d'offres remportés le trimestre suivant grâce aux factures conformes, déclarations mensuelles tenues sans incident.",
  },
  {
    anchor: "etude-investisseur",
    badge: "investisseur",
    title: "Structurer une implantation et protéger une marque",
    contexte: "Un groupe d'import-export bruxellois préparait son entrée sur le marché camerounais et craignait les dépôts de marque sauvages sur l'espace OAPI.",
    besoin: "Filiale immatriculée, domiciliation, dépôt de marque sur les 17 États OAPI et interlocuteur unique francophone.",
    reponse: "Étude d'implantation, actes constitutifs préparés par nos équipes, immatriculation au greffe, dépôt OAPI suivi et contrat de licence rédigé en français et en anglais.",
    resultat: "Filiale opérationnelle en 6 semaines, marque déposée et certificat de dépôt OAPI obtenu, reporting mensuel depuis 14 mois sans incident.",
  },
  {
    anchor: "etude-pme",
    badge: "pme",
    title: "Remettre une PME de BTP en conformité",
    contexte: "Entreprise de BTP de 14 salariés à Douala : déclarations fiscales en retard, contrats de chantier improvisés, adresse commerciale domestique.",
    besoin: "Reprendre le contrôle du calendrier déclaratif, sécuriser les contrats clients et donner à l'entreprise une adresse professionnelle pérenne.",
    reponse: "Audit de socle gratuit, plan de mise en conformité chiffré en trois priorités, rattrapage déclaratif, contrats types redraftés et domiciliation commerciale à Logpom.",
    resultat: "Situation régularisée en 5 semaines, zéro pénalité depuis 18 mois, trois nouveaux contrats gagnés avec des donneurs d'ordre exigeant la conformité.",
  },
];

const BADGES_LABEL: Record<string, string> = {
  diaspora: "Diaspora",
  local: "Local",
  investisseur: "Investisseur",
  pme: "PME",
};

export const metadata: Metadata = {
  title: { absolute: "Avis clients et études de cas | FEDPAWA" },
  description:
    "Ils ont créé ou développé leur entreprise au Cameroun avec FEDPAWA : témoignages vérifiables et résultats concrets.",
  alternates: {
    canonical: "https://www.fedpawa.com/temoignages",
    languages: {
      fr: "https://www.fedpawa.com/temoignages",
      en: "https://www.fedpawa.com/en/temoignages",
      "x-default": "https://www.fedpawa.com/temoignages",
    },
  },
};

export default function TemoignagesPage() {
  const locale = "fr";
  const t = getPageDictionary(locale, "temoignages");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Accueil", href: "/" },
          { label: "Témoignages", href: "/temoignages" },
        ]}
      />
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Avis clients et études de cas | FEDPAWA"}
        title={t.heroTitle || "Avis clients et études de cas | FEDPAWA"}
        subtitle={
          t.heroSubtitle ||
          "Ils ont créé ou développé leur entreprise au Cameroun avec FEDPAWA : témoignages vérifiables et résultats concrets."
        }
        ctaLabel={t.heroCta || "Planifier un diagnostic"}
        ctaHref="/contact"
      />

      {/* B1 - Chiffres clés */}
      <section className="chiffres-section">
        <div className="container">
          <h2 className="section-title">{t.chiffre4Label || "FEDPAWA en chiffres"}</h2>
          <div className="chiffres-grid">
            {CHIFFRES.map((c, i) => (
              <div key={i} className="chiffre-card">
                <div className="chiffre-valeur">{c.valeur}</div>
                <div className="chiffre-label">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2 - Témoignages */}
      <section className="temoignages-section">
        <div className="container">
          <h2 className="section-title">{t.temoignagesTitle || "Témoignages"}</h2>
          <div className="filtres">
            {[t.temoignagesFiltreDiaspora, t.temoignagesFiltreLocal, t.temoignagesFiltreInvestisseur, t.temoignagesFiltrePme].map((f, i) => (
              <button key={i} className={`filtre-btn ${i === 0 ? "active" : ""}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="temoignages-grid">
            {TEMOIGNAGES.map((tm, i) => (
              <div key={i} className="temoignage-card">
                <span className="temoignage-badge">{BADGES_LABEL[tm.badge]}</span>
                <p className="temoignage-citation">{tm.citation}</p>
                <p className="temoignage-author">{tm.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B3 - Études de cas */}
      <section className="etudes-section">
        <div className="container">
          <h2 className="section-title">{t.etudesTitle || "Études de cas"}</h2>
          <div className="etudes-grid">
            {ETUDES_DE_CAS.map((c) => (
              <article key={c.anchor} className="etude-card" id={c.anchor}>
                <span className="etude-badge">{BADGES_LABEL[c.badge]}</span>
                <h3>{c.title}</h3>
                <dl className="etude-dl">
                  <dt>Contexte</dt>
                  <dd>{c.contexte}</dd>
                  <dt>Besoin</dt>
                  <dd>{c.besoin}</dd>
                  <dt>Réponse FEDPAWA</dt>
                  <dd>{c.reponse}</dd>
                </dl>
                <div className="etude-resultat">
                  <h4>Résultat</h4>
                  <p>{c.resultat}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* B4 - CTA final */}
      <section className="cta-temoignages-section">
        <div className="container">
          <h2>{t.ctaText || "Votre entreprise peut être la prochaine étude de cas."}</h2>
          <a href="/contact" className="cta-btn">{t.ctaBtn || "Planifier un diagnostic"}</a>
        </div>
      </section>

      {/* B5 - Maillage */}
      <section className="maillage-section">
        <div className="container">
          <h3 className="maillage-title">{t.maillageTitle || "En savoir plus"}</h3>
          <div className="maillage-links">
            <a href="/profils" className="maillage-link">Nos profils</a>
            <a href="/nos-services" className="maillage-link">Nos services</a>
            <a href="/contact" className="maillage-link">Nous contacter</a>
          </div>
        </div>
      </section>
    </>
  );
}
