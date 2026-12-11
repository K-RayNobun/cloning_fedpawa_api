// Page /temoignages — preuve sociale et études de cas (chapitre 5).
// Règle éditoriale absolue : tout témoignage publié est réel, daté et couvert
// par un accord écrit du client. Les textes ci-dessous sont les SQUELETTES du
// cahier des specifications, à remplacer par des données réelles.

export interface TestimonialSkeleton {
  badge: "diaspora" | "local" | "investisseur" | "pme";
  citation: string;
  author: string;
  detail: string;
}

export const testimonialSkeletons: TestimonialSkeleton[] = [
  { badge: "diaspora", citation: "[PLACEHOLDER : 2 à 3 lignes, concret et daté — ce que le client voulait, ce qui a été livré, ce qui l'a surpris.]", author: "Prénom N. — Paris", detail: "[A CONFIRMER : activité réelle du client]" },
  { badge: "local", citation: "[PLACEHOLDER : 2 à 3 lignes, concret et daté — ce que le client voulait, ce qui a été livré, ce qui l'a surpris.]", author: "Prénom N. — Douala", detail: "[A CONFIRMER : activité réelle du client]" },
  { badge: "investisseur", citation: "[PLACEHOLDER : 2 à 3 lignes, concret et daté — ce que le client voulait, ce qui a été livré, ce qui l'a surpris.]", author: "Prénom N. — Bruxelles", detail: "[A CONFIRMER : activité réelle du client]" },
  { badge: "pme", citation: "[PLACEHOLDER : 2 à 3 lignes, concret et daté — ce que le client voulait, ce qui a été livré, ce qui l'a surpris.]", author: "Prénom N. — Douala", detail: "[A CONFIRMER : activité réelle du client]" },
  { badge: "diaspora", citation: "[PLACEHOLDER : 2 à 3 lignes, concret et daté — ce que le client voulait, ce qui a été livré, ce qui l'a surpris.]", author: "Prénom N. — Montréal", detail: "[A CONFIRMER : activité réelle du client]" },
  { badge: "local", citation: "[PLACEHOLDER : 2 à 3 lignes, concret et daté — ce que le client voulait, ce qui a été livré, ce qui l'a surpris.]", author: "Prénom N. — Yaoundé", detail: "[A CONFIRMER : activité réelle du client]" },
];

export interface CaseStudy {
  anchor: string;
  badge: "diaspora" | "local" | "investisseur" | "pme";
  titleFr: string;
  titleEn: string;
  contexte: string;
  besoin: string;
  reponse: string;
  resultat: string;
}

export const caseStudies: CaseStudy[] = [
  {
    anchor: "etude-diaspora",
    badge: "diaspora",
    titleFr: "Créer une SARL de conseil depuis Lyon",
    titleEn: "Incorporating a consulting SARL from Lyon",
    contexte: "[PLACEHOLDER : ex. ingénieur informaticien à Lyon, souhaitait une SARL de conseil à Douala sans quitter son poste.]",
    besoin: "[PLACEHOLDER : création sans déplacement, délai cible, compte bancaire prêt à l'emploi, adresse crédible.]",
    reponse: "Parcours diaspora complet : statuts préparés et signés à distance, immatriculation suivie au greffe, domiciliation Logpom, espace client activé dès la première semaine.",
    resultat: "[PLACEHOLDER : délai réel constaté, livrables remis, usage actuel de l'entreprise (facturation, appel d'offres, compte bancaire ouvert).]",
  },
  {
    anchor: "etude-local",
    badge: "local",
    titleFr: "Formaliser un commerce informel à Douala",
    titleEn: "Formalising an informal business in Douala",
    contexte: "[PLACEHOLDER : ex. commerçante à Douala, activité informelle depuis trois ans, clients qui demandent des factures.]",
    besoin: "[PLACEHOLDER : immatriculation rapide, choix de la forme juridique, compte bancaire professionnel, calendrier fiscal.]",
    reponse: "[PLACEHOLDER : parcours entrepreneur local — diagnostic, forme juridique recommandée, dossier unique, dépôts et suivi.]",
    resultat: "[PLACEHOLDER : délai réel constaté, livrables remis, effet sur l'activité (marchés obtenus, financement).]",
  },
  {
    anchor: "etude-investisseur",
    badge: "investisseur",
    titleFr: "Structurer une implantation et protéger une marque",
    titleEn: "Structuring a market entry and protecting a brand",
    contexte: "[PLACEHOLDER : ex. groupe européen, implantation de filiale et dépôt de marque OAPI.]",
    besoin: "[PLACEHOLDER : filiale immatriculée, domiciliation, dépôt de marque sur l'espace OAPI, interlocuteur unique.]",
    reponse: "[PLACEHOLDER : parcours investisseur — étude d'implantation, actes constitutifs, immatriculation, dépôts OAPI et contrats de licence.]",
    resultat: "[PLACEHOLDER : délai réel constaté, livrables remis, état actuel de l'implantation.]",
  },
];

export interface TemoignagesContent {
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    text: string;
  };
  statsTitle: string;
  stats: Array<{ label: string; value: string | null; note: string }>;
  testimonialsTitle: string;
  testimonialsText: string;
  filterAll: string;
  casesTitle: string;
  casesText: string;
  caseLabels: { contexte: string; besoin: string; reponse: string; resultat: string };
  caseResultNote: string;
  ctaFinal: { text: string; button: string };
  linksTitle: string;
  editorialRules: { title: string; items: string[] };
  seo: { title: string; description: string };
}

export const temoignages: Record<"fr" | "en", TemoignagesContent> = {
  fr: {
    hero: {
      badge: "Témoignages et études de cas",
      h1: "Ils ont créé ou développé leur entreprise au Cameroun avec FEDPAWA.",
      subtitle: "Des résultats concrets, des témoignages vérifiables",
      text: "La question silencieuse que tout visiteur se pose avant de confier son argent et son projet : « puis-je leur faire confiance ? ». Voici nos chiffres, nos témoignages et nos études de cas. Chaque témoignage publié est réel, daté et couvert par un accord écrit du client.",
    },
    statsTitle: "FEDPAWA en chiffres",
    stats: [
      { label: "Entreprises accompagnées", value: null, note: "[A CONFIRMER]" },
      { label: "Pays d'origine des clients", value: null, note: "[A CONFIRMER]" },
      { label: "Délai moyen de création", value: null, note: "[A CONFIRMER : période de mesure]" },
      { label: "Taux de satisfaction", value: null, note: "[A CONFIRMER : source de la mesure]" },
    ],
    testimonialsTitle: "Témoignages",
    testimonialsText: "Six cartes en attente de collecte réelle auprès de la clientèle existante [A CONFIRMER : collecte des témoignages et des accords]. Filtrez par profil pour imaginer la page finale.",
    filterAll: "Tous",
    casesTitle: "Études de cas",
    casesText: "Contexte, besoin, réponse FEDPAWA, résultat : le déroulé complet d'un dossier réel. Les champs en [PLACEHOLDER] seront complétés par les cas réels collectés.",
    caseLabels: { contexte: "Contexte", besoin: "Besoin", reponse: "Réponse FEDPAWA", resultat: "Résultat" },
    caseResultNote: "Résultats chiffrés [A CONFIRMER : délai réel constaté, livrables remis, usage actuel de l'entreprise]",
    ctaFinal: {
      text: "Votre entreprise peut être la prochaine étude de cas. Le diagnostic de 30 minutes est gratuit.",
      button: "Planifier un diagnostic",
    },
    linksTitle: "Votre profil, votre page dédiée",
    editorialRules: {
      title: "Nos règles éditoriales",
      items: [
        "Consentement écrit obligatoire pour chaque témoignage et chaque étude de cas.",
        "Identification limitée : prénom, initiale du nom, ville de résidence. Aucun document d'identité n'apparaît.",
        "Photo du client uniquement avec autorisation explicite séparée.",
        "Aucune donnée sensible : pas de montants personnels ni de secteur confidentiel.",
        "Revue annuelle : les témoignages datés de plus de deux ans sont rafraîchis ou retirés.",
      ],
    },
    seo: {
      title: "Avis clients et études de cas | FEDPAWA",
      description: "Ils ont créé ou développé leur entreprise au Cameroun avec FEDPAWA : témoignages vérifiables et résultats concrets.",
    },
  },
  en: {
    hero: {
      badge: "Testimonials and case studies",
      h1: "They created or grew their company in Cameroon with FEDPAWA.",
      subtitle: "Concrete results, verifiable testimonials",
      text: "The silent question every visitor asks before entrusting their money and their project: \"can I trust them?\". Here are our figures, our testimonials and our case studies. Every published testimonial is real, dated and covered by a written client agreement.",
    },
    statsTitle: "FEDPAWA in figures",
    stats: [
      { label: "Companies supported", value: null, note: "[TO BE CONFIRMED]" },
      { label: "Countries of origin of clients", value: null, note: "[TO BE CONFIRMED]" },
      { label: "Average formation time", value: null, note: "[TO BE CONFIRMED: measurement period]" },
      { label: "Satisfaction rate", value: null, note: "[TO BE CONFIRMED: measurement source]" },
    ],
    testimonialsTitle: "Testimonials",
    testimonialsText: "Six cards awaiting real collection from the existing client base [TO BE CONFIRMED: collection of testimonials and agreements]. Filter by profile to picture the final page.",
    filterAll: "All",
    casesTitle: "Case studies",
    casesText: "Context, need, FEDPAWA response, result: the full run of a real file. The [PLACEHOLDER] fields will be completed with real collected cases.",
    caseLabels: { contexte: "Context", besoin: "Need", reponse: "FEDPAWA response", resultat: "Result" },
    caseResultNote: "Figured results [TO BE CONFIRMED: actual timeframe, deliverables handed over, current use of the company]",
    ctaFinal: {
      text: "Your company could be the next case study. The 30-minute diagnostic is free.",
      button: "Book a diagnostic",
    },
    linksTitle: "Your profile, your dedicated page",
    editorialRules: {
      title: "Our editorial rules",
      items: [
        "Written consent required for every testimonial and every case study.",
        "Limited identification: first name, initial of surname, city of residence. No identity document is shown.",
        "Client photo only with separate explicit authorisation.",
        "No sensitive data: no personal amounts, no confidential sector.",
        "Annual review: testimonials older than two years are refreshed or removed.",
      ],
    },
    seo: {
      title: "Client reviews and case studies | FEDPAWA",
      description: "They created or grew their company in Cameroon with FEDPAWA: verifiable testimonials and concrete results.",
    },
  },
};

export function getTemoignages(locale: "fr" | "en") {
  return temoignages[locale];
}

export function getCaseStudies(locale: "fr" | "en") {
  return caseStudies.map((c) => ({ 
    anchor: c.anchor, 
    badge: c.badge, 
    title: locale === "en" ? c.titleEn : c.titleFr,
    contexte: c.contexte,
    besoin: c.besoin,
    reponse: c.reponse,
    resultat: c.resultat,
  }));
}