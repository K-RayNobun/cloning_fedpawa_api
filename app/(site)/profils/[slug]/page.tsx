// ============================================================
// FEDPAWA — Page de profil détaillé /profils/[slug] (FR) — 8 blocs B1-B8
// Composants référence : PageHero, ProfileSelector, SectionHeader, ObstaclePairs,
// Timeline, ProofBand, Accordion, CtaBand, Breadcrumb
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Hero from "@/components/ui/Hero";
import ProfileSelector from "@/components/ProfileSelector";
import { SectionHeader, ObstaclePairs, ProofBand, CtaBand, Breadcrumb } from "@/components/ui";
import { Timeline, Accordion } from "@/components/ui";
import { getProfile, profiles } from "@/lib/content/profiles";
import { SITE_URL, pageUrl } from "@/lib/seo";

export const generateStaticParams = () => {
  return profiles.map((p) => ({ slug: p.slug }));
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
  const profile = getProfile(slug, "fr");

  if (!profile) {
    notFound();
  }

  const c = profile.content;
  const allFaq = []; // TODO: import from faq content when ready
  const expressFaq = []; // TODO: filter by profile.faqSlugs

  const labels = {
    situation: "Votre situation",
    obstacles: "Obstacles et réponses",
    obstacle: "Obstacle typique",
    reponse: "Réponse FEDPAWA",
    parcours: "Votre parcours en quatre étapes",
    proof: "La preuve que ça marche",
    faqTitle: "Questions express",
    faqMore: "Voir les 18 questions dans la FAQ",
    caseLink: "Voir l'étude de cas correspondante",
    links: "À lire aussi",
    l1: "Nos services",
    l2: "Étude de cas",
    l3: "FAQ",
  };

  return (
    <>
      {/* B1 — Hero */}
      <Hero
        locale="fr"
        badge={c.hero.badge}
        title={c.hero.h1}
        subtitle={c.hero.subtitle}
        text={c.hero.text}
        cta={c.hero.cta}
        ctaHref="/contact"
        ctaNote={c.hero.ctaNote}
      />

      {/* B2 — Sélecteur de profils */}
      <div className="section-padding-alt" />
      <ProfileSelector
        profiles={profiles.map((pr) => ({ slug: pr.slug, icon: pr.icon, content: pr.fr }))}
        currentSlug={slug}
        locale="fr"
      />

      {/* B3 — Votre situation */}
      <section className="section-padding">
        <div className="container">
          <SectionHeader kicker="B3" title={labels.situation} />
          <div className="situation-layout">
            <p className="situation-text">{c.situation.text}</p>
            <ul className="check-list situation-bullets">
              {c.situation.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* B4 — Obstacles et réponses */}
      <section className="section-padding section-alt">
        <div className="container">
          <SectionHeader kicker="B4" title={labels.obstacles} />
          <ObstaclePairs pairs={c.obstacles} labels={{ obstacle: labels.obstacle, reponse: labels.reponse }} />
        </div>
      </section>

      {/* B5 — Votre parcours en quatre étapes */}
      <section className="section-padding">
        <div className="container">
          <SectionHeader kicker="B5" title={labels.parcours} />
          <Timeline steps={c.steps} />
        </div>
      </section>

      {/* B6 — Preuve sociale */}
      <section className="section-padding section-alt">
        <div className="container">
          <SectionHeader kicker="B6" title={labels.proof} />
          <ProofBand
            statLabel={c.proof.statLabel}
            statValue={c.proof.statValue}
            statNote={c.proof.statNote}
            testimonial={c.proof.testimonial}
            testimonialAuthor={c.proof.testimonialAuthor}
          />
          <p className="proof-case-link">
            <Link href={`/temoignages#${profile.caseAnchor}`} className="text-link">{labels.caseLink}</Link>
          </p>
        </div>
      </section>

      {/* B7 — Questions express */}
      <section className="section-padding">
        <div className="container">
          <SectionHeader kicker="B7" title={labels.faqTitle} />
          <Accordion items={expressFaq} compact />
          <p className="faq-more-link">
            <Link href="/faq" className="text-link">{labels.faqMore}</Link>
          </p>
        </div>
      </section>

      {/* B8 — CTA final */}
      <CtaBand text={c.ctaFinal.text} primary={c.ctaFinal.button} primaryHref="/contact" />

      {/* Maillage + JSON-LD breadcrumb */}
      <Breadcrumb
        items={[{ name: "Profils", path: "/profils" }, { name: c.label, path: `/profils/${slug}` }]}
        homeLabel="Accueil"
        siteUrl={SITE_URL}
        pagePath={`/profils/${slug}`}
      />
    </>
  );
}