// ============================================================
// FEDPAWA — Page de profil dynamique /en/profils/[slug] (EN)
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageDictionary } from "@/lib/i18n";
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
    label: "Diaspora worker",
    href: "/en/profils/diaspora",
    description: "Create a company in Cameroon from abroad",
    heroTitle: "You are from the diaspora. Your company will be in Cameroon.",
    heroSubtitle: "You work in Paris, Brussels, Montreal or Dubai, and you want to build your company in Cameroon without residing there.",
    heroCta: "Schedule my diagnostic call",
    heroCtaSub: "30 minutes, free, by videoconference.",
    situationTitle: "Your situation",
    situationText: "You already send money back home. You finance loved ones, perhaps even a small business already in operation.",
    situationPuces: [
      "You cannot spend several weeks on administrative formalities.",
      "You have heard stories of files that disappear with the funds.",
      "You want verifiable official documents, not promises.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Inability to sign and deposit in person",
        reponse: "Electronic signature of mandates and power of attorney prepared by our teams; no travel required.",
      },
      {
        obstacle: "Fear of dishonest intermediaries",
        reponse: "Company registered with the Trade Registry, official documents delivered and verifiable, payment in completed steps.",
      },
      {
        obstacle: "Formalities unknown from abroad",
        reponse: "File handled by specialists in Cameroonian company law; you only need to understand your project, not the procedure.",
      },
      {
        obstacle: "Managing the company after creation",
        reponse: "Domiciliation at the Logpom headquarters, mail receipt and digitization, online client area and dedicated contact.",
      },
    ],
    parcoursTitle: "Your journey in four steps",
    etapes: [
      { titre: "Diagnostic by videoconference", texte: "30 minutes to frame the project: legal form, activity, capital, schedule." },
      { titre: "Remote preparation", texte: "You send your digitized documents; we prepare the articles of association, the mandate and the declarations." },
      { titre: "Formalities in Cameroon", texte: "We deposit and follow up the file (registration, trade registry, initial declarations)." },
      { titre: "Handover of keys", texte: "You receive your complete kit: registration documents, domiciliation address, access to the client area." },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "companies created for diaspora clients",
      temoignage: "« Real testimonial from a diaspora client, with first name, city of residence and creation timeframe. »",
    },
    ctaFinal: {
      texte: "Your Cameroonian company can exist before your next return home. The first step takes 30 minutes.",
      bouton: "Schedule my diagnostic call",
    },
  },
  "entrepreneur-local": {
    id: "entrepreneur-local",
    label: "Local entrepreneur",
    href: "/en/profils/entrepreneur-local",
    description: "Formalize your activity in Cameroon",
    heroTitle: "You are in Cameroon. Give your activity a solid legal framework.",
    heroSubtitle: "Your activity is running, or your project is ready: it only lacks the structure that will make it credible.",
    heroCta: "Start my company formation.",
    heroCtaSub: "",
    situationTitle: "Your situation",
    situationText: "You may be operating informally today, with clients asking for an invoice you cannot issue.",
    situationPuces: [
      "You lose contracts due to lack of a registered company and business documents.",
      "You hesitate between several legal forms without knowing which one protects you.",
      "You fear the cost and duration of the procedures.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Not knowing which legal form to choose",
        reponse: "Framing interview then written recommendation: SARL, SA, GIE or sole proprietorship.",
      },
      {
        obstacle: "Multiple and obscure procedures",
        reponse: "Single file prepared by our teams, deposits and follow-ups handled by FEDPAWA.",
      },
      {
        obstacle: "Opaque final cost",
        reponse: "Detailed quote line by line before any commitment.",
      },
      {
        obstacle: "Not knowing what to do after creation",
        reponse: "The manager's kit includes the first year's tax calendar and access to the client area.",
      },
    ],
    parcoursTitle: "Your journey",
    etapes: [
      { titre: "Diagnostic and choice of legal form", texte: "Framing interview and written recommendation." },
      { titre: "File constitution", texte: "Remotely or in person, by our teams." },
      { titre: "Filing and registration", texte: "At the registry, trade registry follow-up." },
      { titre: "Handover of manager's kit", texte: "Access to client area and first year tax calendar." },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "companies created for local entrepreneurs",
      temoignage: "« Real testimonial from a local entrepreneur, with first name, city and creation timeframe. »",
    },
    ctaFinal: {
      texte: "Your activity deserves to exist in the trade register. The diagnostic is free and without obligation.",
      bouton: "Start my company formation.",
    },
  },
  "investisseur-etranger": {
    id: "investisseur-etranger",
    label: "Foreign investor",
    href: "/en/profils/investisseur-etranger",
    description: "Establish your presence in Cameroon from abroad",
    heroTitle: "You invest from abroad. Formalize your presence in Cameroon.",
    heroSubtitle: "Subsidiary, liaison office or simple trademark to protect: we structure your local implantation.",
    heroCta: "Talk to an implantation advisor.",
    heroCtaSub: "",
    situationTitle: "Your situation",
    situationText: "You want to invest in Cameroon but you don't know the local formalities.",
    situationPuces: [
      "You fear sectoral regulations and investment thresholds.",
      "You are looking for a trusted local partner with verifiable references.",
      "You want to protect your intellectual property across the OAPI area.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Sectoral regulations and investment thresholds",
        reponse: "Preliminary analysis of your sector of activity and applicable formalities before any commitment.",
      },
      {
        obstacle: "Need for a trusted local partner",
        reponse: "Service company established in Douala, verifiable references, written and enforceable service contract.",
      },
      {
        obstacle: "Intellectual property protection",
        reponse: "OAPI trademark deposits and license agreements drafted by our teams.",
      },
      {
        obstacle: "Remote administration",
        reponse: "Domiciliation at the Logpom headquarters, mail digitization, client area and regular reporting.",
      },
    ],
    parcoursTitle: "Your journey",
    etapes: [
      { titre: "Implantation study", texte: "Target structure, sector, calendar." },
      { titre: "Constitution of constitutive acts", texte: "Preparation and drafting of legal documents." },
      { titre: "Registration, domiciliation and declarations", texte: "At the registry, Logpom headquarters, tax declarations." },
      { titre: "Operational commissioning and continuous follow-up", texte: "Your structure is operational, followed in the client area." },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "investors supported",
      temoignage: "« Real testimonial from a foreign investor, with first name, city and implantation timeframe. »",
    },
    ctaFinal: {
      texte: "Cameroon is conquered with a proper structure. The first interview is scheduled in two minutes.",
      bouton: "Talk to an implantation advisor.",
    },
  },
  "pme-existante": {
    id: "pme-existante",
    label: "Existing SME",
    href: "/en/profils/pme-existante",
    description: "Secure and grow your SME",
    heroTitle: "Your SME is running. Secure its base, accelerate its growth.",
    heroSubtitle: "A growing SME has no time for compliance, but can no longer afford to neglect it.",
    heroCta: "Assess my compliance.",
    heroCtaSub: "",
    situationTitle: "Your situation",
    situationText: "Your SME is in operation, but the administrative burden is increasing: tax declarations, contracts to revise.",
    situationPuces: [
      "Tax and declaration burden is overflowing.",
      "Contracts are improvised or outdated.",
      "Business address is unstable or domestic.",
      "Follow-up is scattered among several providers.",
    ],
    obstaclesReponses: [
      {
        obstacle: "Tax and declaration burden overflowing",
        reponse: "Handling of routine declarations and tax calendar.",
      },
      {
        obstacle: "Improvised or old contracts",
        reponse: "Drafting and review of your commercial and employment contracts by our legal teams.",
      },
      {
        obstacle: "Unstable or domestic business address",
        reponse: "Commercial domiciliation at Logpom with mail management and address certificate.",
      },
      {
        obstacle: "Follow-up scattered among several providers",
        reponse: "A single contact for taxation, contracts and domiciliation, all visible in the client area.",
      },
    ],
    parcoursTitle: "Your journey",
    etapes: [
      { titre: "Base audit", texte: "Tax, contractual, address." },
      { titre: "Compliance plan with quote", texte: "Detailed quote line by line." },
      { titre: "Execution by agreed steps", texte: "Progressive deployment of services." },
      { titre: "Monthly follow-up via client area", texte: "Dashboard, deadline alerts, access to documents." },
    ],
    preuve: {
      chiffre: "0",
      chiffreLabel: "SMEs supported",
      temoignage: "« Real testimonial from an SME manager, with first name, city and benefit observed. »",
    },
    ctaFinal: {
      texte: "Your growth deserves a solid administrative base. The initial audit is free.",
      bouton: "Assess my compliance.",
    },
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

  const breadcrumbItems = [
    { label: "Home", href: "/en" },
    { label: "Profiles", href: "/en/profils" },
    { label: data.label, href: `/en/profils/${slug}` },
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
