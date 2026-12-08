// ============================================================
// FEDPAWA — Page /en/temoignages (EN)
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";

const TÉMOINS = [
  {
    citation: "« FEDPAWA handled my entire company formation remotely from my post in France. In three weeks, I had my RC and IFU. »",
    signature: "Jean M., Paris — Diaspora badge",
  },
  {
    citation: "« Thanks to FEDPAWA, my business has a credible address in Douala. My invoices are finally professional. »",
    signature: "Sarah K., Douala — Local badge",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Client reviews and case studies | FEDPAWA" },
  description: "They created or developed their company in Cameroon with FEDPAWA: verifiable testimonials and concrete results.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/temoignages",
    languages: {
      fr: "https://www.fedpawa.com/temoignages",
      en: "https://www.fedpawa.com/en/temoignages",
      "x-default": "https://www.fedpawa.com/temoignages",
    },
  },
};

export default function TemoignagesPage() {
  const locale = "en";
  const t = getPageDictionary(locale, "temoignages");

  return (
    <>
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Client reviews"}
        title={t.heroTitle || "Client reviews and case studies | FEDPAWA"}
        subtitle={t.heroSubtitle || "They created or developed their company in Cameroon with FEDPAWA."}
        ctaLabel={t.heroCta || "Schedule a diagnostic"}
        ctaHref="/en/contact"
      />

      <section style={{ padding: "48px 20px", background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "flex", gap: "32px", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { valeur: t.chiffre1 || "0", label: t.chiffre1Label || "companies supported" },
            { valeur: t.chiffre2 || "0", label: t.chiffre2Label || "countries of origin of clients" },
            { valeur: t.chiffre3 || "0", label: t.chiffre3Label || "average creation time (days)" },
            { valeur: t.chiffre4 || "0", label: t.chiffre4Label || "satisfaction rate" },
          ].map((c, i) => (
            <div key={i} style={{ textAlign: "center", padding: "24px", background: "#fff", borderRadius: 12, border: "1px solid #E2DDD5", minWidth: "180px" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "#15294D", marginBottom: "8px" }}>{c.valeur}</div>
              <div style={{ fontSize: "0.9rem", color: "#6b7280" }}>{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "48px 20px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "32px", color: "#0A1424" }}>
          {t.temoignagesTitle || "Testimonials"}
        </h2>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {TÉMOINS.map((tmo, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #E2DDD5", borderRadius: 12, padding: "24px", position: "relative" }}>
              <div style={{ position: "absolute", top: "-12px", left: "20px", fontSize: "3rem", color: "#D4AF37", opacity: 0.3 }}>"</div>
              <p style={{ fontSize: "0.95rem", color: "#374151", lineHeight: 1.6, marginBottom: "20px" }}>{tmo.citation}</p>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#0A1424" }}>{tmo.signature}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#15294D", color: "#fff", padding: "48px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "16px" }}>{t.ctaText || "Schedule a diagnostic"}</h2>
        <a href="/en/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#D4AF37", color: "#0A1424", padding: "14px 32px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>
          {t.ctaBtn || "Let's discuss your project"}
        </a>
      </section>
    </>
  );
}
