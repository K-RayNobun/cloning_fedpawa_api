// ============================================================
// FEDPAWA — Hub /en/profils (EN) — nouvelle UI avec composants référence
// ============================================================
import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/ui/Hero";
import ProfileSelector from "@/components/ProfileSelector";
import { getProfilsHub, profiles } from "@/lib/content/profiles";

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
  const t = getProfilsHub(locale);

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.hero.badge}
        title={t.hero.h1}
        subtitle={t.hero.subtitle}
        ctaLabel="I am from the diaspora"
        ctaHref="/en/profils/diaspora"
      />

      <ProfileSelector
        locale={locale}
        profiles={profiles.map((p) => ({ slug: p.slug, icon: p.icon, label: p.en.label, tagline: p.en.tagline }))}
        title={t.selectTitle}
        text={t.selectText}
      />

      <section className="section-padding section-alt">
        <div className="container">
          <div className="section-header">
            <h2>The same reliable journey, whatever your profile</h2>
            <p>Diagnostic, remote preparation, formalities in Cameroon, handover: the detailed process is on each profile page.</p>
          </div>
          <div className="links-row center">
            <ul>
              <li><Link href="/en/nos-services">Discover our services</Link></li>
              <li><Link href="/en/temoignages">Read testimonials</Link></li>
              <li><Link href="/en/faq">Browse the FAQ</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <p className="cta-band-text">{t.ctaFinal.text}</p>
          <div className="cta-band-actions">
            <Link href="/en/contact" className="btn btn-light">
              {t.ctaFinal.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}