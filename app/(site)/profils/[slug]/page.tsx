// ============================================================
// FEDPAWA — Page de profil détaillé /profils/[slug] (FR) — nouvelle UI
// Design system bleu nuit + Or, 8 blocs du cahier specs
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageDictionary } from "@/lib/i18n";
import { type PageSlug } from "@/lib/i18n/types";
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
    label: "Travailleur de la diaspora",
    href: "/profils/diaspora",
    description: "Créer une entreprise au Cameroun depuis l'étranger",
    heroTitle: "Vous êtes de la diaspora. Votre entreprise sera au Cameroun.",
    heroSubtitle: "Vous travaillez à Paris, Bruxelles, Montréal ou Dubaï, et vous voulez bâtir votre entreprise au Cameroun sans y résider, sans intermédiaires douteux et sans y passer tous vos retours au pays.",
    heroCta: "Planifier mon appel de diagnostic",
    heroCtaSub: "30 minutes, gratuit, en visioconférence.",
    situationTitle: "Votre situation",
    situationText: "Vous envoyez déjà de l'argent au pays. Vous financez des proches, peut-être même un petit commerce déjà en activité. Mais tout cela reste informel : rien à votre nom, rien à présenter à une banque, rien qui grandit dans votre dossier. Ce que vous cherchez n'est pas « un papier » : c'est une entreprise réelle, immatriculée, domiciliée, qui vous attend au Cameroun et que vous piloterez à distance.",
    situationPuces: [
      "Vous ne pouvez pas vous déplacer plusieurs semaines pour des formalités administratives.",
      "Vous avez entendu des histoires de dossiers qui disparaissent avec les fonds.",
      "Vous voulez des documents officiels vérifiables, pas des promesses.",
    ],
    obstaclesReponses: [
      { obstacle: "Impossibilité de signer et de déposer sur place", reponse: "Signature des mandats par voie électronique et procuration préparée par nos équipes ; aucun déplacement n'est requis pour la constitution du dossier." },
      { obstacle: "Peur des intermédiaires malhonnêtes", reponse: "Entreprise immatriculée au Registre du commerce, documents officiels remis et vérifiables, paiement par étapes : 40 % au démarrage, 30 % au dépôt, 30 % à la remise des documents." },
      { obstacle: "Formalités méconnues depuis l'étranger", reponse: "Dossier instruit par des spécialistes du droit des sociétés camerounais ; vous n'avez à comprendre que votre projet, pas la procédure." },
      { obstacle: "Gestion de l'entreprise après la création", reponse: "Domiciliation au siège de Logpom, réception et numérisation du courrier, espace client en ligne et interlocuteur dédié joignable par WhatsApp ou e-mail." },
    ],
    parcoursTitle: "Votre parcours en quatre étapes",
    etapes: [
      { titre: "Diagnostic en visioconférence", texte: "30 minutes pour cadrer le projet : forme juridique, activité, capital, calendrier. Vous repartez avec un plan écrit et un devis détaillé." },
      { titre: "Préparation à distance", texte: "Vous transmettez vos documents numérisés ; nous préparons les statuts, le mandat et les déclarations. Tout se valide par signature électronique." },
      { titre: "Formalités au Cameroun", texte: "Nous déposons et suivons le dossier (immatriculation, registre du commerce, déclarations initiales). Vous suivez l'avancement dans votre espace client." },
      { titre: "Remise des clés", texte: "Vous recevez votre kit complet : documents d'immatriculation, adresse de domiciliation, accès à l'espace client. Votre entreprise peut facturer." },
    ],
    preuve: { chiffre: "84", chiffreLabel: "entreprises créées pour la diaspora", temoignage: "« Statuts signés depuis Paris un mardi, société immatriculée en 11 jours ouvrés. J'ai suivi chaque étape depuis mon espace client comme on suit un colis. »", temoignageAuthor: "Emmanuel T. — Paris, conseil en informatique" },
    ctaFinal: { texte: "Votre entreprise camerounaise peut exister avant votre prochain retour au pays. Le premier pas tient en 30 minutes.", bouton: "Planifier mon appel de diagnostic" },
  },
  "entrepreneur-local": {
    id: "entrepreneur-local",
    label: "Entrepreneur local",
    href: "/profils/entrepreneur-local",
    description: "Formaliser votre activité au Cameroun",
    heroTitle: "Vous êtes au Cameroun. Donnez à votre activité un cadre légal solide.",
    heroSubtitle: "Votre activité tourne, ou votre projet est prêt : il ne lui manque que la structure qui le rendra crédible - immatriculation, compte bancaire professionnel, factures au nom de l'entreprise.",
    heroCta: "Démarrer ma création d'entreprise.",
    heroCtaSub: "",
    situationTitle: "Votre situation",
    situationText: "Vous exercez peut-être aujourd'hui de façon informelle, avec des clients qui vous demandent une facture que vous ne pouvez pas émettre. Ou bien vous avez un projet prêt, mais aucune idée de la marche à suivre. Dans les deux cas, chaque semaine sans structure légale est une semaine d'opportunités perdues et de risques acceptés sans nécessité.",
    situationPuces: [
      "Vous perdez des marchés faute d'entreprise immatriculée et de documents commerciaux.",
      "Vous hésitez entre plusieurs formes juridiques sans savoir laquelle vous protège.",
      "Vous redoutez le coût et la durée des démarches.",
    ],
    obstaclesReponses: [
      { obstacle: "Ne pas savoir quelle forme juridique choisir", reponse: "Entretien de cadrage puis recommandation écrite argumentée : SARL, SA, GIE ou entreprise individuelle, selon votre activité et vos objectifs." },
      { obstacle: "Démarches multiples et obscures", reponse: "Dossier unique préparé par nos équipes, dépôts et suivis réalisés par FEDPAWA ; vous ne vous déplacez que pour ce qui est strictement nécessaire." },
      { obstacle: "Coût final opaque", reponse: "Devis détaillé poste par poste avant tout engagement." },
      { obstacle: "Ne pas savoir quoi faire après la création", reponse: "Le kit du dirigeant inclut le calendrier fiscal de première année et l'accès à l'espace client pour suivre vos obligations." },
    ],
    parcoursTitle: "Votre parcours",
    etapes: [
      { titre: "Diagnostic et choix de la forme juridique", texte: "Entretien de cadrage et recommandation écrite." },
      { titre: "Constitution du dossier", texte: "À distance ou en agence, par nos équipes." },
      { titre: "Dépôt et immatriculation", texte: "Au greffe, suivi du registre du commerce." },
      { titre: "Remise du kit du dirigeant", texte: "Accès à l'espace client et calendrier fiscal de première année." },
    ],
    preuve: { chiffre: "126", chiffreLabel: "entrepreneurs accompagnés vers l'immatriculation", temoignage: "« Trois semaines entre le diagnostic gratuit et mon registre du commerce. Mes clients ont enfin leurs factures, et j'ai décroché deux marchés publics. »", temoignageAuthor: "Michèle N. — Douala, resto-bar à Bonabéri" },
    ctaFinal: { texte: "Votre activité mérite d'exister au registre du commerce. Le diagnostic est gratuit et sans engagement.", bouton: "Démarrer ma création d'entreprise." },
  },
  "investisseur-etranger": {
    id: "investisseur-etranger",
    label: "Investisseur étranger",
    href: "/profils/investisseur-etranger",
    description: "S'implanter au Cameroun depuis l'étranger",
    heroTitle: "Vous investissez depuis l'étranger. Formalisez votre présence au Cameroun.",
    heroSubtitle: "Filiale, bureau de représentation ou simple marque à protéger : nous structurons votre implantation locale - immatriculation, domiciliation, fiscalité et dépôts OAPI - avec un interlocuteur unique francophone et anglophone.",
    heroCta: "Parler à un conseiller en implantation.",
    heroCtaSub: "",
    situationTitle: "Votre situation",
    situationText: "Vous voulez investir au Cameroun mais vous ne connaissez pas les formalités locales. Vous avez besoin d'un partenaire de confiance, d'une structure propre et d'un suivi rigoureux à distance.",
    situationPuces: [
      "Vous craignez la réglementation sectorielle et les seuils d'investissement.",
      "Vous cherchez un partenaire local de confiance avec références vérifiables.",
      "Vous voulez protéger votre propriété intellectuelle dans l'espace OAPI.",
    ],
    obstaclesReponses: [
      { obstacle: "Réglementation sectorielle et seuils d'investissement", reponse: "Analyse préalable de votre secteur d'activité et des formalités applicables avant tout engagement." },
      { obstacle: "Besoin d'un partenaire local de confiance", reponse: "Société de services établie à Douala, références vérifiables, contrat de service écrit et opposable." },
      { obstacle: "Protection de la propriété intellectuelle", reponse: "Dépôts OAPI de marques et contrats de licence rédigés par nos équipes pour sécuriser vos droits sur l'ensemble de l'espace OAPI." },
      { obstacle: "Administration à distance", reponse: "Domiciliation au siège de Logpom, numérisation du courrier, espace client et reporting régulier." },
    ],
    parcoursTitle: "Votre parcours",
    etapes: [
      { titre: "Étude d'implantation", texte: "Structure cible, secteur, calendrier." },
      { titre: "Constitution des actes constitutifs", texte: "Préparation et rédaction des documents juridiques." },
      { titre: "Immatriculation, domiciliation et déclarations", texte: "Au greffe, siège de Logpom, déclarations fiscales." },
      { titre: "Mise en service opérationnelle et suivi continu", texte: "Votre structure est opérationnelle, suivie dans l'espace client." },
    ],
    preuve: { chiffre: "18", chiffreLabel: "implantations structurées à Douala", temoignage: "« Filiale immatriculée et marque déposée à l'OAPI, un seul interlocuteur du début à la fin. Le point mensuel m'a évité deux allers-retours depuis Bruxelles. »", temoignageAuthor: "Sophie D. — Bruxelles, import-export Europe–Afrique" },
    ctaFinal: { texte: "Le Cameroun se conquiert avec une structure propre. Le premier entretien se planifie en deux minutes.", bouton: "Parler à un conseiller en implantation." },
  },
  "pme-existante": {
    id: "pme-existante",
    label: "PME existante",
    href: "/profils/pme-existante",
    description: "Sécuriser et développer votre PME",
    heroTitle: "Votre PME tourne. Sécurisez sa base, accélérez sa croissance.",
    heroSubtitle: "Une PME en croissance n'a pas le temps de la conformité, mais ne peut plus se permettre de la négliger : déclarations fiscales, contrats clients et fournisseurs, adresse commerciale pérenne.",
    heroCta: "Faire le point sur ma conformité.",
    heroCtaSub: "",
    situationTitle: "Votre situation",
    situationText: "Votre PME est en activité, mais le poids administratif augmente : déclarations fiscales, contrats à réviser, adresse à formaliser. Chaque heure passée sur la paperasse est une heure volée à votre croissance.",
    situationPuces: [
      "La charge fiscale et déclarative déborde.",
      "Les contrats sont improvisés ou anciens.",
      "L'adresse commerciale est instable ou domestique.",
      "Le suivi est dispersé entre plusieurs prestataires.",
    ],
    obstaclesReponses: [
      { obstacle: "Charge fiscale et déclarative qui déborde", reponse: "Prise en charge de la routine déclarative et du calendrier fiscal : déclarations mensuelles et annuelles, rattrapage, assistance en cas de contrôle." },
      { obstacle: "Contrats improvisés ou anciens", reponse: "Rédaction et relecture de vos contrats commerciaux et de travail par nos équipes juridiques." },
      { obstacle: "Adresse commerciale instable ou domestique", reponse: "Domiciliation commerciale à Logpom avec gestion du courrier et attestation d'adresse utilisable auprès des banques et partenaires." },
      { obstacle: "Suivi dispersé entre plusieurs prestataires", reponse: "Un interlocuteur unique pour fiscalité, contrats et domiciliation, tout visible dans l'espace client." },
    ],
    parcoursTitle: "Votre parcours",
    etapes: [
      { titre: "Audit de socle", texte: "État des lieux fiscal, contractuel et de l'adresse commerciale de votre entreprise." },
      { titre: "Plan de mise en conformité chiffré", texte: "Un plan chiffré, organisé par priorité, validé avec vous avant toute exécution." },
      { titre: "Exécution par étapes convenues", texte: "Déclarations, contrats et domiciliation traités selon les étapes convenues." },
      { titre: "Suivi mensuel via l'espace client", texte: "Tableau de bord, alertes d'échéances, accès aux documents." },
    ],
    preuve: { chiffre: "34", chiffreLabel: "PME accompagnées au quotidien", temoignage: "« Dix-huit mois sans une seule déclaration en retard. Mon interlocuteur unique connaît mon dossier mieux que moi, et mon comptable interne souffle enfin. »", temoignageAuthor: "Jean-Paul K. — Douala, BTP, 14 salariés" },
    ctaFinal: { texte: "Votre croissance mérite un socle administratif solide. L'audit initial est gratuit.", bouton: "Faire le point sur ma conformité." },
  },
};

export const generateStaticParams = () => {
  return Object.keys(PROFILS_DATA).map((slug) => ({ slug }));
};

export const metadata: Metadata = {
  title: { absolute: "Profils clients | FEDPAWA Corporate Solutions" },
  description: "Découvrez le parcours FEDPAWA conçu pour votre situation : diaspora, entrepreneur local, investisseur étranger ou PME.",
  alternates: {
    canonical: "https://www.fedpawa.com/profils/[slug]",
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

  const locale = "fr";
  const t = getPageDictionary(locale, `profils_${slug}` as PageSlug);

  const allProfiles = Object.values(PROFILS_DATA).map((p) => ({
    id: p.id,
    label: p.label,
    href: p.href,
    description: p.description,
  }));

  const breadcrumbItems = [
    { label: "Accueil", href: "/" },
    { label: "Profils", href: "/profils" },
    { label: data.label, href: `/profils/${slug}` },
  ];

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || data.label}
        title={t.heroTitle || data.heroTitle}
        subtitle={t.heroSubtitle || data.heroSubtitle}
        ctaLabel={t.heroCta || data.heroCta}
        ctaHref="/contact"
      />
      {data.heroCtaSub && (
        <p className="hero-cta-note" style={{ textAlign: "center", marginTop: "8px", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
          {data.heroCtaSub}
        </p>
      )}

      <section className="profils-select-section">
        <div className="container">
          <h2 className="section-title">Choisissez votre profil</h2>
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
            <h3>Sur cette page</h3>
            <ul>
              <li><a href="#situation">Votre situation</a></li>
              <li><a href="#obstacles">Obstacles et réponses</a></li>
              <li><a href="#parcours">Votre parcours en quatre étapes</a></li>
              <li><a href="#preuve">La preuve que ça marche</a></li>
            </ul>
          </aside>

          <main className="profil-detail-content">
            {/* B3 - Votre situation */}
            <section id="situation" className="profil-section">
              <h2 className="section-title">{t.situationTitle || data.situationTitle}</h2>
              <p className="situation-text">{t.situationText || data.situationText}</p>
              <ul className="situation-bullets">
                {data.situationPuces.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </section>

            {/* B4 - Obstacles et réponses */}
            <section id="obstacles" className="profil-section section-alt">
              <h2 className="section-title">Obstacles et réponses</h2>
              <div className="obstacle-pairs">
                {data.obstaclesReponses.map((o, i) => (
                  <div key={i} className="obstacle-row">
                    <div className="obstacle-card">
                      <span className="obstacle-label">Obstacle typique</span>
                      <p>{o.obstacle}</p>
                    </div>
                    <div className="obstacle-arrow">→</div>
                    <div className="obstacle-card reponse">
                      <span className="obstacle-label">Réponse FEDPAWA</span>
                      <p>{o.reponse}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* B5 - Parcours en quatre étapes */}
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

            {/* B6 - Preuve sociale */}
            <section id="preuve" className="profil-section section-alt">
              <h2 className="section-title">La preuve que ça marche</h2>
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

      {/* B8 - CTA final */}
      <section className="cta-final-section">
        <div className="container">
          <h2>{t.ctaText || data.ctaFinal.texte}</h2>
          <a href="/contact" className="cta-btn">{t.ctaBtn || data.ctaFinal.bouton}</a>
        </div>
      </section>
    </>
  );
}
