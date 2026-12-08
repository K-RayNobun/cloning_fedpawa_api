// ============================================================
// FEDPAWA — Hub des profils /en/profils (EN)
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import ProfileSelector from "@/components/profils/ProfileSelector";

const PROFILES = [
  {
    id: "diaspora",
    label: "Diaspora worker",
    href: "/en/profils/diaspora",
    description: "Create a company in Cameroon from abroad",
  },
  {
    id: "entrepreneur-local",
    label: "Local entrepreneur",
    href: "/en/profils/entrepreneur-local",
    description: "Formalize your activity in Cameroon",
  },
  {
    id: "investisseur-etranger",
    label: "Foreign investor",
    href: "/en/profils/investisseur-etranger",
    description: "Establish your presence in Cameroon from abroad",
  },
  {
    id: "pme-existante",
    label: "Existing SME",
    href: "/en/profils/pme-existante",
    description: "Secure and grow your SME",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Client profiles | FEDPAWA Corporate Solutions" },
  description: "Diaspora, local entrepreneur, foreign investor or SME: discover the FEDPAWA journey designed for your situation.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/profils",
    languages: {
      fr: "https://www.fedpawa.com/profils",
      en: "https://www.fedpawa.com/en/profils",
      "x-default": "https://www.fedpawa.com/profils",
    },
  },
};

export default function ProfilsHubPage() {
  const locale = "en";
  const t = getPageDictionary(locale, "profils");

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.hubTitle || "Client profiles"}
        title={t.hubH1 || "What is your profile?"}
        subtitle={t.hubSubtitle || "Choose the page that matches your situation."}
        ctaLabel={t.ctaDiaspora || "I am from the diaspora"}
        ctaHref="/en/profils/diaspora"
      />
      <ProfileSelector
        locale={locale}
        activeId=""
        profiles={PROFILES}
      />
    </>
  );
}
