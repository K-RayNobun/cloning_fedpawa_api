// ============================================================
// FEDPAWA — Hub /profils (FR) — nouvelle UI avec composants référence
// ============================================================
import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/ui/Hero";
import ProfileSelector from "@/components/ProfileSelector";
import { getProfilsHub, profiles } from "@/lib/content/profiles";

export const metadata: Metadata = {
  title: { absolute: "Profils clients | FEDPAWA Corporate Solutions" },
  description: "Diaspora, entrepreneur local, investisseur étranger ou PME : découvrez le parcours FEDPAWA conçu pour votre situation.",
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
  const t = getProfilsHub(locale);

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.hero.badge}
        title={t.hero.h1}
        subtitle={t.hero.subtitle}
        ctaLabel="Je suis de la diaspora"
        ctaHref="/profils/diaspora"
      />

      <ProfileSelector
        locale={locale}
        profiles={profiles.map((p) => ({ slug: p.slug, icon: p.icon, label: p.fr.label, tagline: p.fr.tagline }))}
        title={t.selectTitle}
        text={t.selectText}
      />

      <section className="section-padding section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Le même parcours fiable, quel que soit votre profil</h2>
            <p>Diagnostic, préparation à distance, formalités au Cameroun, remise des clés : le déroulé détaillé figure sur chaque page profil.</p>
          </div>
          <div className="links-row center">
            <ul>
              <li><Link href="/nos-services">Découvrir nos services</Link></li>
              <li><Link href="/temoignages">Voir les témoignages</Link></li>
              <li><Link href="/faq">Consulter la FAQ</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <p className="cta-band-text">{t.ctaFinal.text}</p>
          <div className="cta-band-actions">
            <Link href="/contact" className="btn btn-light">
              {t.ctaFinal.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}