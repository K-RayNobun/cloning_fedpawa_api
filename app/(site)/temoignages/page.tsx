// ============================================================
// FEDPAWA — Page /temoignages (FR) — données depuis API Laravel
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

interface Temoignage {
  citation: string;
  signature: string;
  profil: string;
}

interface Chiffre {
  valeur: string;
  label: string;
}

interface TemoignagesResponse {
  chiffres: Chiffre[];
  temoignages: Temoignage[];
}

async function fetchTemoignages(): Promise<TemoignagesResponse> {
  try {
    const res = await fetch(`${API_URL}/api/v1/temoignages`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    return (await res.json()) as TemoignagesResponse;
  } catch {
    // Dégradation gracieuse : données statiques si l'API est indisponible
    return {
      chiffres: [
        { valeur: "0", label: "entreprises accompagnées" },
        { valeur: "0", label: "pays d'origine des clients" },
        { valeur: "0", label: "délai moyen de création (jours)" },
        { valeur: "0", label: "taux de satisfaction" },
      ],
      temoignages: [
        {
          citation:
            "« FEDPAWA a géré toute ma création d'entreprise à distance depuis mon poste en France. En trois semaines, j'avais mon RC et mon IFU. »",
          signature: "Jean M., Paris — Diaspora",
          profil: "diaspora",
        },
        {
          citation:
            "« Grâce à FEDPAWA, mon commerce a une adresse crédible à Douala. Mes factures sont enfin professionnelles. »",
          signature: "Sarah K., Douala — Local",
          profil: "local",
        },
        {
          citation:
            "« Le dépôt de ma marque OAPI a été fait rapidement et sans erreur. Je suis sereine pour l'expansion de mes produits. »",
          signature: "Amina S., Bruxelles — Investisseur",
          profil: "investisseur",
        },
        {
          citation:
            "« La domiciliation et la gestion du courrier nous font gagner un temps précieux chaque mois. »",
          signature: "David L., Cameroun — PME",
          profil: "pme",
        },
      ],
    };
  }
}

export const metadata: Metadata = {
  title: { absolute: "Avis clients et études de cas | FEDPAWA" },
  description:
    "Ils ont créé ou développé leur entreprise au Cameroun avec FEDPAWA : témoignages vérifiables et résultats concrets.",
  alternates: {
    canonical: "https://www.fedpawa.com/temoignages",
    languages: {
      fr: "https://www.fedpawa.com/temoignages",
      en: "https://www.fedpawa.com/en/temoignages",
      "x-default": "https://www.fedpawa.com/temoignages",
    },
  },
};

export default async function TemoignagesPage() {
  const locale = "fr";
  const t = getPageDictionary(locale, "temoignages");
  const data = await fetchTemoignages();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Accueil", href: "/" },
          { label: "Témoignages", href: "/temoignages" },
        ]}
      />
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Avis clients"}
        title={t.heroTitle || "Avis clients et études de cas | FEDPAWA"}
        subtitle={t.heroSubtitle || "Ils ont créé ou développé leur entreprise au Cameroun avec FEDPAWA."}
        ctaLabel={t.heroCta || "Planifier un diagnostic"}
        ctaHref="/contact"
      />

      {/* B1 - Chiffres clés */}
      <section style={{ padding: "48px 20px", background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "flex", gap: "32px", justifyContent: "center", flexWrap: "wrap" }}>
          {data.chiffres.map((c, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "24px",
                background: "#fff",
                borderRadius: 12,
                border: "1px solid #E2DDD5",
                minWidth: "180px",
              }}
            >
              <div
                style={{
                  fontSize: "2.5rem",
                  fontWeight: 800,
                  color: "#15294D",
                  marginBottom: "8px",
                }}
              >
                {c.valeur}
              </div>
              <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* B2 - Témoignages */}
      <section style={{ padding: "48px 20px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "32px", color: "#0A1424" }}>
          {t.temoignagesTitle || "Témoignages"}
        </h2>
        <div
          style={{
            display: "flex",
            gap: "8px",
            justifyContent: "center",
            marginBottom: "32px",
            flexWrap: "wrap",
          }}
        >
          {[t.temoignagesFiltreDiaspora || "Diaspora", t.temoignagesFiltreLocal || "Local", t.temoignagesFiltreInvestisseur || "Investisseur", t.temoignagesFiltrePme || "PME"].map((f, i) => (
            <button
              key={i}
              style={{
                padding: "8px 16px",
                border: "1px solid #E2DDD5",
                borderRadius: 24,
                background: i === 0 ? "#15294D" : "#fff",
                color: i === 0 ? "#fff" : "#374151",
                fontSize: "0.9rem",
                cursor: "pointer",
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {data.temoignages.map((tmo, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                border: "1px solid #E2DDD5",
                borderRadius: 12,
                padding: "24px",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-12px",
                  left: "20px",
                  fontSize: "3rem",
                  color: "#D4AF37",
                  opacity: 0.3,
                }}
              >
                "
              </div>
              <p style={{ fontSize: "0.95rem", color: "#374151", lineHeight: 1.6, marginBottom: "20px" }}>
                {tmo.citation}
              </p>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#0A1424" }}>
                {tmo.signature}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* B4 - CTA */}
      <section
        style={{
          background: "#15294D",
          color: "#fff",
          padding: "48px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "16px" }}>
          {t.ctaText || "Planifier un diagnostic"}
        </h2>
        <a
          href="/contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#D4AF37",
            color: "#0A1424",
            padding: "14px 32px",
            borderRadius: 8,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          {t.ctaBtn || "Discutons de votre projet"}
        </a>
      </section>

      {/* B5 - Maillage */}
      <section style={{ padding: "48px 20px", background: "#F8F7F4" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0A1424", marginBottom: "16px", textAlign: "center" }}>
          {t.maillageTitle || "En savoir plus"}
        </h3>
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            display: "flex",
            gap: "24px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a href="/profils" style={{ color: "#15294D", textDecoration: "none", fontWeight: 600 }}>Nos profils</a>
          <a href="/nos-services" style={{ color: "#15294D", textDecoration: "none", fontWeight: 600 }}>Nos services</a>
          <a href="/contact" style={{ color: "#15294D", textDecoration: "none", fontWeight: 600 }}>Nous contacter</a>
        </div>
      </section>
    </>
  );
}
