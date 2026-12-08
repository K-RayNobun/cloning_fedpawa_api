// ============================================================
// FEDPAWA — Page de profil dynamique /profils/[slug] (FR)
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageDictionary } from "@/lib/i18n";
import { type PageSlug } from "@/lib/i18n/types";
import Hero from "@/components/ui/Hero";
import ProfilePage from "@/components/profils/ProfilePage";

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
  preuve: { chiffre: string; chiffreLabel: string; temoignage: string };
  ctaFinal: { texte: string; bouton: string };
}> = {
  diaspora: {
    id: "diaspora",
    label: "Travailleur de la diaspora",
    href: "/profils/diaspora",
    description: "Créer une entreprise au Cameroun depuis l'étranger",
    heroTitle: "Vous êtes de la diaspora. Votre entreprise sera au Cameroun.",
    heroSubtitle:
      "Vous travaillez à Paris, Bruxelles, Montréal ou Dubaï, et vous voulez bâtir votre entreprise au Cameroun sans y résider, sans intermédiaires douteux et sans y passer tous vos retours au pays.",
    heroCta: "Planifier mon appel de diagnostic",
    heroCtaSub: "30 minutes, gratuit, en visioconférence.",
    situationTitle: "Votre situation",
    situationText:
      "Vous envoyez déjà de l'argent au pays. Vous financez des proches, peut-être même un petit commerce déjà en activité. Mais tout cela reste informel : rien à votre nom, rien à présenter à une banque, rien qui grandit dans votre dossier.",
    situationPuces: [
      "Vous ne pouvez pas vous déplacer plusieurs semaines pour des formalités administratives.",
      "Vous avez entendu des histoires de dossiers qui disparaissent avec les fonds.",
      "Vous voulez des documents officiels vérifiables, pas des promesses.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Impossibilité de signer et de déposer sur place",
        reponse: "Signature des mandats par voie électronique et procuration préparée par nos équipes ; aucun déplacement n'est requis pour la constitution du dossier.",
      },
      {
        obstacle: "Peur des intermédiaires malhonnêtes",
        reponse: "Entreprise immatriculée au Registre du commerce, documents officiels remis et vérifiables, paiement par étapes franchies.",
      },
      {
        obstacle: "Formalités méconnues depuis l'étranger",
        reponse: "Dossier instruit par des spécialistes du droit des sociétés camerounais ; vous n'avez à comprendre que votre projet, pas la procédure.",
      },
      {
        obstacle: "Gestion de l'entreprise après la création",
        reponse: "Domiciliation au siège de Logpom, réception et numérisation du courrier, espace client en ligne et interlocuteur dédié.",
      },
    ],
    parcoursTitle: "Votre parcours en quatre étapes",
    etapes: [
      {
        titre: "Diagnostic en visioconférence",
        texte: "30 minutes pour cadrer le projet : forme juridique, activité, capital, calendrier. Vous repartez avec un plan écrit et un devis détaillé.",
      },
      {
        titre: "Préparation à distance",
        texte: "Vous transmettez vos documents numérisés ; nous préparons les statuts, le mandat et les déclarations. Tout se valide par signature électronique.",
      },
      {
        titre: "Formalités au Cameroun",
        texte: "Nous déposons et suivons le dossier (immatriculation, registre du commerce, déclarations initiales). Vous suivez l'avancement dans votre espace client.",
      },
      {
        titre: "Remise des clés",
        texte: "Vous recevez votre kit complet : documents d'immatriculation, adresse de domiciliation, accès à l'espace client. Votre entreprise peut facturer.",
      },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "entreprises créées pour la diaspora",
      temoignage: "« Témoignage réel d'un client de la diaspora, avec prénom, ville de résidence et délai de création. »",
    },
    ctaFinal: {
      texte: "Votre entreprise camerounaise peut exister avant votre prochain retour au pays. Le premier pas tient en 30 minutes.",
      bouton: "Planifier mon appel de diagnostic",
    },
  },
  "entrepreneur-local": {
    id: "entrepreneur-local",
    label: "Entrepreneur local",
    href: "/profils/entrepreneur-local",
    description: "Formaliser votre activité au Cameroun",
    heroTitle: "Vous êtes au Cameroun. Donnez à votre activité un cadre légal solide.",
    heroSubtitle:
      "Votre activité tourne, ou votre projet est prêt : il ne lui manque que la structure qui le rendra crédible - immatriculation, compte bancaire professionnel, factures au nom de l'entreprise.",
    heroCta: "Démarrer ma création d'entreprise.",
    heroCtaSub: "",
    situationTitle: "Votre situation",
    situationText:
      "Vous exercez peut-être aujourd'hui de façon informelle, avec des clients qui vous demandent une facture que vous ne pouvez pas émettre. Ou bien vous avez un projet prêt, mais aucune idée de la marche à suivre.",
    situationPuces: [
      "Vous perdez des marchés faute d'entreprise immatriculée et de documents commerciaux.",
      "Vous hésitez entre plusieurs formes juridiques sans savoir laquelle vous protège.",
      "Vous redoutez le coût et la durée des démarches.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Ne pas savoir quelle forme juridique choisir",
        reponse: "Entretien de cadrage puis recommandation écrite argumentée : SARL, SA, GIE ou entreprise individuelle, selon votre activité et vos objectifs.",
      },
      {
        obstacle: "Démarches multiples et obscures",
        reponse: "Dossier unique préparé par nos équipes, dépôts et suivis réalisés par FEDPAWA ; vous ne vous déplacez que pour ce qui est strictement nécessaire.",
      },
      {
        obstacle: "Coût final opaque",
        reponse: "Devis détaillé poste par poste avant tout engagement.",
      },
      {
        obstacle: "Ne pas savoir quoi faire après la création",
        reponse: "Le kit du dirigeant inclut le calendrier fiscal de première année et l'accès à l'espace client pour suivre vos obligations.",
      },
    ],
    parcoursTitle: "Votre parcours",
    etapes: [
      {
        titre: "Diagnostic et choix de la forme juridique",
        texte: "Entretien de cadrage et recommandation écrite.",
      },
      {
        titre: "Constitution du dossier",
        texte: "À distance ou en agence, par nos équipes.",
      },
      {
        titre: "Dépôt et immatriculation",
        texte: "Au greffe, suivi du registre du commerce.",
      },
      {
        titre: "Remise du kit du dirigeant",
        texte: "Accès à l'espace client et calendrier fiscal de première année.",
      },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "entreprises créées pour entrepreneurs locaux",
      temoignage: "« Témoignage réel d'un entrepreneur local, avec prénom, ville et délai de création. »",
    },
    ctaFinal: {
      texte: "Votre activité mérite d'exister au registre du commerce. Le diagnostic est gratuit et sans engagement.",
      bouton: "Démarrer ma création d'entreprise.",
    },
  },
  "investisseur-etranger": {
    id: "investisseur-etranger",
    label: "Investisseur étranger",
    href: "/profils/investisseur-etranger",
    description: "S'implanter au Cameroun depuis l'étranger",
    heroTitle: "Vous investissez depuis l'étranger. Formalisez votre présence au Cameroun.",
    heroSubtitle:
      "Filiale, bureau de représentation ou simple marque à protéger : nous structurons votre implantation locale - immatriculation, domiciliation, fiscalité et dépôts OAPI - avec un interlocuteur unique francophone et anglophone.",
    heroCta: "Parler à un conseiller en implantation.",
    heroCtaSub: "",
    situationTitle: "Votre situation",
    situationText:
      "Vous voulez investir au Cameroun mais vous ne connaissez pas les formalités locales. Vous avez besoin d'un partenaire de confiance, d'une structure propre et d'un suivi rigoureux à distance.",
    situationPuces: [
      "Vous craignez la réglementation sectorielle et les seuils d'investissement.",
      "Vous cherchez un partenaire local de confiance avec références vérifiables.",
      "Vous voulez protéger votre propriété intellectuelle dans l'espace OAPI.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Réglementation sectorielle et seuils d'investissement",
        reponse: "Analyse préalable de votre secteur d'activité et des formalités applicables avant tout engagement.",
      },
      {
        obstacle: "Besoin d'un partenaire local de confiance",
        reponse: "Société de services établie à Douala, références vérifiables, contrat de service écrit et opposable.",
      },
      {
        obstacle: "Protection de la propriété intellectuelle",
        reponse: "Dépôts OAPI de marques et contrats de licence rédigés par nos équipes pour sécuriser vos droits sur l'ensemble de l'espace OAPI.",
      },
      {
        obstacle: "Administration à distance",
        reponse: "Domiciliation au siège de Logpom, numérisation du courrier, espace client et reporting régulier.",
      },
    ],
    parcoursTitle: "Votre parcours",
    etapes: [
      {
        titre: "Étude d'implantation",
        texte: "Structure cible, secteur, calendrier.",
      },
      {
        titre: "Constitution des actes constitutifs",
        texte: "Préparation et rédaction des documents juridiques.",
      },
      {
        titre: "Immatriculation, domiciliation et déclarations",
        texte: "Au greffe, siège de Logpom, déclarations fiscales.",
      },
      {
        titre: "Mise en service opérationnelle et suivi continu",
        texte: "Votre structure est opérationnelle, suivie dans l'espace client.",
      },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "investisseurs accompagnés",
      temoignage: "« Témoignage réel d'un investisseur étranger, avec prénom, ville et délai d'implantation. »",
    },
    ctaFinal: {
      texte: "Le Cameroun se conquiert avec une structure propre. Le premier entretien se planifie en deux minutes.",
      bouton: "Parler à un conseiller en implantation.",
    },
  },
  "pme-existante": {
    id: "pme-existante",
    label: "PME existante",
    href: "/profils/pme-existante",
    description: "Sécuriser et développer votre PME",
    heroTitle: "Votre PME tourne. Sécurisez sa base, accélérez sa croissance.",
    heroSubtitle:
      "Une PME en croissance n'a pas le temps de la conformité, mais ne peut plus se permettre de la négliger : déclarations fiscales, contrats clients et fournisseurs, adresse commerciale pérenne.",
    heroCta: "Faire le point sur ma conformité.",
    heroCtaSub: "",
    situationTitle: "Votre situation",
    situationText:
      "Votre PME est en activité, mais le poids administratif augmente : déclarations fiscales, contrats à réviser, adresse à formaliser. Chaque heure passée sur la paperasse est une heure volée à votre croissance.",
    situationPuces: [
      "La charge fiscale et déclarative déborde.",
      "Les contrats sont improvisés ou anciens.",
      "L'adresse commerciale est instable ou domestique.",
      "Le suivi est dispersé entre plusieurs prestataires.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Charge fiscale et déclarative qui déborde",
        reponse: "Prise en charge de la routine déclarative et du calendrier fiscal.",
      },
      {
        obstacle: "Contrats improvisés ou anciens",
        reponse: "Rédaction et relecture de vos contrats commerciaux et de travail par nos équipes juridiques.",
      },
      {
        obstacle: "Adresse commerciale instable ou domestique",
        reponse: "Domiciliation commerciale à Logpom avec gestion du courrier et attestation d'adresse utilisable auprès des banques et partenaires.",
      },
      {
        obstacle: "Suivi dispersé entre plusieurs prestataires",
        reponse: "Un interlocuteur unique pour fiscalité, contrats et domiciliation, tout visible dans l'espace client.",
      },
    ],
    parcoursTitle: "Votre parcours",
    etapes: [
      {
        titre: "Audit de socle",
        texte: "Fiscal, contractuel, adresse.",
      },
      {
        titre: "Plan de mise en conformité chiffré",
        texte: "Devis détaillé poste par poste.",
      },
      {
        titre: "Exécution par étapes convenues",
        texte: "Déploiement progressif des services.",
      },
      {
        titre: "Suivi mensuel via l'espace client",
        texte: "Tableau de bord, alertes d'échéances, accès aux documents.",
      },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "PME accompagnées",
      temoignage: "« Témoignage réel d'un dirigeant de PME, avec prénom, ville et bénéfice constaté. »",
    },
    ctaFinal: {
      texte: "Votre croissance mérite un socle administratif solide. L'audit initial est gratuit.",
      bouton: "Faire le point sur ma conformité.",
    },
  },
};

export const generateStaticParams = () => {
  return Object.keys(PROFILS_DATA).map((slug) => ({ slug }));
};

export const metadata: Metadata = {
  title: { absolute: "Profils clients | FEDPAWA Corporate Solutions" },
  description:
    "Découvrez le parcours FEDPAWA conçu pour votre situation : diaspora, entrepreneur local, investisseur étranger ou PME.",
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
    <ProfilePage
      locale={locale}
      heroTitle={data.heroTitle}
      heroSubtitle={data.heroSubtitle}
      heroCta={data.heroCta}
      heroCtaSub={data.heroCtaSub}
      activeProfileId={data.id}
      profiles={allProfiles}
      situationTitle={data.situationTitle}
      situationText={data.situationText}
      situationPuces={data.situationPuces}
      obstaclesReponses={data.obstaclesReponses}
      parcoursTitle={data.parcoursTitle}
      etapes={data.etapes}
      preuve={data.preuve}
      ctaFinal={data.ctaFinal}
      breadcrumbItems={breadcrumbItems}
    />
  );
}
