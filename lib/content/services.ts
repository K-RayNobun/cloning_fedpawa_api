// Contenus de la page /nos-services — panorama des services et parcours.
// Textes FR issus du cahier des specifications (chapitre 4).

export interface ServiceContent {
  slug: string;
  icon: string;
  fr: {
    name: string;
    card: string;
    inclus: string[];
    delai: string;
    prix: string;
    pourQui: string;
    livrable: string;
    parcours: [string, string][] | null;
  };
  en: {
    name: string;
    card: string;
    inclus: string[];
    delai: string;
    prix: string;
    pourQui: string;
    livrable: string;
    parcours: [string, string][] | null;
  };
}

export const services: ServiceContent[] = [
  {
    slug: "domiciliation",
    icon: "home",
    fr: {
      name: "Domiciliation",
      card: "Une adresse commerciale crédible et pérenne au cœur de Logpom, Douala : siège social, réception et numérisation du courrier, salle de réunion sur rendez-vous. Inclus : contrat de domiciliation, attestation d'adresse, suivi du courrier dans l'espace client. [A CONFIRMER : liste exacte des inclus]",
      inclus: [
        "Contrat de domiciliation",
        "Attestation d'adresse",
        "Réception et numérisation du courrier",
        "Suivi du courrier dans l'espace client",
        "Salle de réunion sur rendez-vous",
        "[A CONFIRMER : liste exacte des inclus]",
      ],
      delai: "48 heures à 1 semaine [A CONFIRMER]",
      prix: "Devis sous 24 h",
      pourQui: "Toute entreprise sans siège stable",
      livrable: "Contrat et attestation de domiciliation",
      parcours: [
        ["Souscription en ligne", "Choix de l'offre et démarrage depuis le tunnel de souscription sécurisé ; vous créez votre accès espace client."],
        ["Signature et documents", "Contrat de domiciliation signé électroniquement, pièces justificatives transmises."],
        ["Installation", "Mise à disposition de l'adresse, activation de la réception du courrier."],
        ["Mise en service", "Courrier numérisé visible dans l'espace client, attestation d'adresse disponible au téléchargement."],
      ],
    },
    en: {
      name: "Domiciliation",
      card: "A credible, durable business address in the heart of Logpom, Douala: registered office, mail receipt and digitisation, meeting room on appointment. Included: domiciliation contract, address certificate, mail tracking in the client area. [TO BE CONFIRMED: exact list of inclusions]",
      inclus: [
        "Domiciliation contract",
        "Address certificate",
        "Mail receipt and digitisation",
        "Mail tracking in the client area",
        "Meeting room on appointment",
        "[TO BE CONFIRMED: exact list of inclusions]",
      ],
      delai: "48 hours to 1 week [TO BE CONFIRMED]",
      prix: "Quote within 24 h",
      pourQui: "Any company without a stable registered office",
      livrable: "Contract and domiciliation certificate",
      parcours: [
        ["Online subscription", "Choose your plan and start from the secure subscription tunnel; you create your client area access."],
        ["Signature and documents", "Domiciliation contract signed electronically, supporting documents submitted."],
        ["Set-up", "Address made available, mail reception activated."],
        ["Go-live", "Digitised mail visible in the client area, address certificate available for download."],
      ],
    },
  },
  {
    slug: "creation",
    icon: "rocket",
    fr: {
      name: "Création d'entreprise",
      card: "De la forme juridique à l'immatriculation : diagnostic, préparation des statuts, dépôts au greffe et kit du dirigeant. Conçu pour les entrepreneurs locaux, la diaspora et les investisseurs.",
      inclus: [
        "Diagnostic et recommandation écrite de la forme juridique",
        "Préparation des statuts et des déclarations",
        "Dépôts au greffe et suivi du registre du commerce",
        "Kit du dirigeant",
        "Calendrier fiscal de première année",
      ],
      delai: "[A CONFIRMER : délai moyen constaté]",
      prix: "Devis sous 24 h",
      pourQui: "Porteurs de projet, diaspora, investisseurs",
      livrable: "Documents d'immatriculation",
      parcours: [
        ["Diagnostic", "Appel de cadrage et recommandation écrite de la forme juridique."],
        ["Constitution du dossier", "Statuts, déclarations et pièces préparés par nos équipes, validés par signature électronique."],
        ["Dépôt et immatriculation", "Dépôt au greffe, suivi du registre du commerce, publications requises."],
        ["Remise du kit", "Documents officiels, attestation d'adresse si domicilié, accès espace client et calendrier fiscal de première année."],
      ],
    },
    en: {
      name: "Company formation",
      card: "From the legal form to incorporation: diagnostic, preparation of the articles of association, registry filings and the directors' kit. Designed for local entrepreneurs, the diaspora and investors.",
      inclus: [
        "Diagnostic and written recommendation of the legal form",
        "Preparation of articles of association and declarations",
        "Registry filings and trade register follow-up",
        "Directors' kit",
        "First-year tax calendar",
      ],
      delai: "[TO BE CONFIRMED: average observed timeframe]",
      prix: "Quote within 24 h",
      pourQui: "Project founders, diaspora, investors",
      livrable: "Incorporation documents",
      parcours: [
        ["Diagnostic", "Scoping call and written recommendation of the legal form."],
        ["Building the file", "Articles of association, declarations and documents prepared by our teams, validated by electronic signature."],
        ["Filing and incorporation", "Filing with the registry, trade register follow-up, required publications."],
        ["Kit handover", "Official documents, address certificate if domiciled, client area access and first-year tax calendar."],
      ],
    },
  },
  {
    slug: "fiscalite",
    icon: "coins",
    fr: {
      name: "Fiscalité",
      card: "Le calendrier fiscal tenu pour vous : déclarations périodiques déposées à temps, assistance en cas de contrôle, rattrapage de situations en retard [A CONFIRMER : périmètre].",
      inclus: [
        "Déclarations périodiques déposées à temps",
        "Calendrier fiscal remis au démarrage",
        "Rappels d'échéances dans l'espace client",
        "Assistance en cas de contrôle",
        "[A CONFIRMER : périmètre exact de l'offre fiscale]",
      ],
      delai: "Engagement mensuel",
      prix: "Devis sous 24 h",
      pourQui: "Entreprises en activité",
      livrable: "Déclarations déposées à temps",
      parcours: null,
    },
    en: {
      name: "Taxation",
      card: "Your tax calendar kept on schedule: periodic declarations filed on time, assistance during audits, catch-up of overdue situations [TO BE CONFIRMED: scope].",
      inclus: [
        "Periodic declarations filed on time",
        "Tax calendar provided at the start",
        "Deadline reminders in the client area",
        "Assistance during audits",
        "[TO BE CONFIRMED: exact scope of the tax offer]",
      ],
      delai: "Monthly commitment",
      prix: "Quote within 24 h",
      pourQui: "Active companies",
      livrable: "Declarations filed on time",
      parcours: null,
    },
  },
  {
    slug: "oapi",
    icon: "shield",
    fr: {
      name: "Propriété intellectuelle OAPI",
      card: "Protection de vos marques, brevets et dessins industriels à l'échelle des 17 États membres de l'OAPI, depuis le dépôt jusqu'au renouvellement.",
      inclus: [
        "Dépôt de marques, brevets et dessins industriels",
        "Suivi des procédures auprès de l'OAPI",
        "Alertes avant chaque renouvellement",
        "Contrats de licence rédigés par nos équipes",
      ],
      delai: "[A CONFIRMER : délai de délivrance]",
      prix: "Devis sous 24 h",
      pourQui: "Créateurs de marque, innovateurs",
      livrable: "Certificat de dépôt",
      parcours: null,
    },
    en: {
      name: "OAPI intellectual property",
      card: "Protection of your trademarks, patents and industrial designs across the 17 OAPI member states, from filing to renewal.",
      inclus: [
        "Filing of trademarks, patents and industrial designs",
        "Procedure follow-up with the OAPI",
        "Alerts before each renewal",
        "Licence agreements drafted by our teams",
      ],
      delai: "[TO BE CONFIRMED: grant lead time]",
      prix: "Quote within 24 h",
      pourQui: "Brand creators, innovators",
      livrable: "Filing certificate",
      parcours: null,
    },
  },
  {
    slug: "contrats",
    icon: "pen",
    fr: {
      name: "Contrats",
      card: "Rédaction et relecture de vos contrats commerciaux, de travail et de partenariat, avec des modèles adaptés au droit OHADA en vigueur.",
      inclus: [
        "Rédaction de contrats commerciaux, de travail et de partenariat",
        "Relecture de vos modèles existants",
        "Modèles adaptés au droit OHADA en vigueur",
      ],
      delai: "3 à 10 jours [A CONFIRMER]",
      prix: "Devis sous 24 h",
      pourQui: "Toutes entreprises",
      livrable: "Contrat prêt à signer",
      parcours: null,
    },
    en: {
      name: "Contracts",
      card: "Drafting and review of your commercial, employment and partnership contracts, with templates adapted to current OHADA law.",
      inclus: [
        "Drafting of commercial, employment and partnership contracts",
        "Review of your existing templates",
        "Templates adapted to current OHADA law",
      ],
      delai: "3 to 10 days [TO BE CONFIRMED]",
      prix: "Quote within 24 h",
      pourQui: "All companies",
      livrable: "Contract ready to sign",
      parcours: null,
    },
  },
];

export function getServices(locale: "fr" | "en") {
  return services.map((s) => ({ slug: s.slug, icon: s.icon, ...s[locale] }));
}

export interface NosServicesContent {
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    text: string;
    cta: string;
    ctaHref: string;
  };
  gridTitle: string;
  gridText: string;
  detailTitle: string;
  tabs: { presentation: string; inclus: string; delai: string; prix: string };
  compareTitle: string;
  compareText: string;
  compareHeaders: { service: string; pourQui: string; delai: string; livrable: string };
  howTitle: string;
  howText: string;
  howFor: string;
  parcoursTodo: string;
  ctaFinal: {
    text: string;
    primary: string;
    secondary: string;
    faqLink: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export const nosServices: Record<"fr" | "en", NosServicesContent> = {
  fr: {
    hero: {
      badge: "Nos services",
      h1: "Tout ce que FEDPAWA fait pour votre entreprise — et comment.",
      subtitle: "Cinq métiers, une seule équipe, à Douala Logpom",
      text: "Domicilier, créer, déclarer, protéger, contractualiser : cinq métiers, une seule équipe, à Douala Logpom. Choisissez un service pour voir ce qu'il comprend et comment se déroule votre dossier, étape par étape.",
      cta: "Trouver le service qu'il me faut",
      ctaHref: "#grille",
    },
    gridTitle: "Les cinq services",
    gridText: "Cliquez sur un service : sa fiche détaillée s'affiche en dessous, avec ce qui est inclus, le délai indicatif et le prix à partir de.",
    detailTitle: "Fiche du service sélectionné",
    tabs: { presentation: "Présentation", inclus: "Inclus", delai: "Délai indicatif", prix: "Prix à partir de" },
    compareTitle: "Quel service pour quel besoin ?",
    compareText: "Le tableau ci-dessous résume, service par service, à qui il s'adresse, son délai indicatif et son livrable principal.",
    compareHeaders: { service: "Service", pourQui: "Pour qui", delai: "Délai indicatif", livrable: "Livrable principal" },
    howTitle: "Comment ça marche",
    howText: "Le parcours en quatre étapes dépend du service choisi ci-dessus. Deux parcours sont rédigés intégralement ; les trois autres seront finalisés avec l'équipe opérationnelle.",
    howFor: "Parcours affiché pour",
    parcoursTodo: "[A CONFIRMER : parcours fiscalité, OAPI et contrats à finaliser avec l'équipe opérationnelle.]",
    ctaFinal: {
      text: "Vous ne savez pas par où commencer ? Un conseiller vous oriente vers le bon service en quelques minutes.",
      primary: "Créer mon dossier",
      secondary: "Parler à un conseiller",
      faqLink: "Voir aussi la FAQ pour les réponses rapides",
    },
    seo: {
      title: "Nos services et notre méthode | FEDPAWA",
      description: "Domiciliation, création d'entreprise, fiscalité, OAPI et contrats : découvrez ce que nous faisons et le déroulé de chaque parcours.",
    },
  },
  en: {
    hero: {
      badge: "Our services",
      h1: "Everything FEDPAWA does for your company — and how.",
      subtitle: "Five trades, one single team, in Douala Logpom",
      text: "Domicile, incorporate, file, protect, contract: five trades, one single team, in Douala Logpom. Pick a service to see what it includes and how your file will run, step by step.",
      cta: "Find the service I need",
      ctaHref: "#grille",
    },
    gridTitle: "The five services",
    gridText: "Click a service: its detailed sheet appears below, with what is included, the indicative timeframe and the starting price.",
    detailTitle: "Selected service sheet",
    tabs: { presentation: "Overview", inclus: "Included", delai: "Indicative timeframe", prix: "Starting price" },
    compareTitle: "Which service for which need?",
    compareText: "The table below summarises, service by service, who it is for, its indicative timeframe and its main deliverable.",
    compareHeaders: { service: "Service", pourQui: "For whom", delai: "Indicative timeframe", livrable: "Main deliverable" },
    howTitle: "How it works",
    howText: "The four-step process depends on the service selected above. Two journeys are fully written; the other three will be finalised with the operations team.",
    howFor: "Journey shown for",
    parcoursTodo: "[TO BE CONFIRMED: taxation, OAPI and contracts journeys to be finalised with the operations team.]",
    ctaFinal: {
      text: "Not sure where to start? An advisor points you to the right service in a few minutes.",
      primary: "Create my file",
      secondary: "Talk to an advisor",
      faqLink: "Also see the FAQ for quick answers",
    },
    seo: {
      title: "Our services and our method | FEDPAWA",
      description: "Domiciliation, company formation, taxation, OAPI and contracts: discover what we do and how each journey runs.",
    },
  },
};

export function getNosServices(locale: "fr" | "en") {
  return nosServices[locale];
}