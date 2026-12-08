// ============================================================
// FEDPAWA — Hub des profils /profils (FR)
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import ProfileSelector from "@/components/profils/ProfileSelector";

const PROFILES = [
  {
    id: "diaspora",
    label: "Travailleur de la diaspora",
    href: "/profils/diaspora",
    description: "Créer une entreprise au Cameroun depuis l'étranger",
  },
  {
    id: "entrepreneur-local",
    label: "Entrepreneur local",
    href: "/profils/entrepreneur-local",
    description: "Formaliser votre activité au Cameroun",
  },
  {
    id: "investisseur-etranger",
    label: "Investisseur étranger",
    href: "/profils/investisseur-etranger",
    description: "S'implanter au Cameroun depuis l'étranger",
  },
  {
    id: "pme-existante",
    label: "PME existante",
    href: "/profils/pme-existante",
    description: "Sécuriser et développer votre PME",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Profils clients | FEDPAWA Corporate Solutions" },
  description:
    "Diaspora, entrepreneur local, investisseur étranger ou PME : découvrez le parcours FEDPAWA conçu pour votre situation.",
  alternates: {
    canonical: "https://www.fedpawa.com/profils",
    languages: {
      fr: "https://www.fedpawa.com/profils",
      en: "https://www.fedpawa.com/en/profils",
      "x-default": "https://www.fedpawa.com/profils",
    },
  },
};

export default function ProfilsHubPage() {
  const locale = "fr";
  const t = getPageDictionary(locale, "profils");

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.hubTitle || "Profils clients"}
        title={t.hubH1 || "Quel est votre profil ?"}
        subtitle={t.hubSubtitle || "Choisissez la page qui correspond à votre situation."}
        ctaLabel={t.ctaDiaspora || "Je suis de la diaspora"}
        ctaHref="/profils/diaspora"
      />
      <ProfileSelector
        locale={locale}
        activeId=""
        profiles={PROFILES}
      />
    </>
  );
}
