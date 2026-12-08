// ============================================================
// FEDPAWA — Page /en/nos-services (EN)
// ============================================================
import type { Metadata } from "next";
import { getPageDictionary } from "@/lib/i18n";
import Hero from "@/components/ui/Hero";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

const SERVICES = [
  {
    id: "domiciliation",
    title: "Domiciliation",
    text: "A credible and permanent business address in the heart of Logpom, Douala: registered office, receipt and digitization of mail, meeting room by appointment. Includes: domiciliation contract, address certificate, mail tracking in the client area.",
  },
  {
    id: "creation",
    title: "Company Formation",
    text: "From legal form to registration: diagnostic, preparation of articles of association, filings at the registry and manager's kit. Designed for local entrepreneurs, the diaspora and investors.",
  },
  {
    id: "fiscalite",
    title: "Tax Advisory",
    text: "The tax calendar handled for you: periodic declarations filed on time, assistance in case of audit, catch-up of late situations.",
  },
  {
    id: "oapi",
    title: "OAPI",
    text: "Protection of your trademarks, patents and industrial designs across the 17 OAPI member countries, from filing to renewal.",
  },
  {
    id: "contrats",
    title: "Contracts",
    text: "Drafting and review of your commercial, employment and partnership contracts, with models adapted to OHADA law in force.",
  },
];

const COMPARATIF = [
  { service: "Domiciliation", pourQui: "Any company without a stable address", delai: "48 hours to 1 week", livrable: "Contract and domiciliation certificate" },
  { service: "Company Formation", pourQui: "Project leaders, diaspora, investors", delai: "Variable depending on file", livrable: "Registration documents" },
  { service: "Tax Advisory", pourQui: "Companies in activity", delai: "Monthly commitment", livrable: "Declarations filed on time" },
  { service: "OAPI", pourQui: "Trademark creators, innovators", delai: "Variable depending on filing", livrable: "Filing certificate" },
  { service: "Contracts", pourQui: "All companies", delai: "3 to 10 days", livrable: "Contract ready to sign" },
];

export const metadata: Metadata = {
  title: { absolute: "Our services and our method | FEDPAWA" },
  description: "Domiciliation, company formation, taxation, OAPI and contracts: discover what we do and the steps of each journey.",
  alternates: {
    canonical: "https://www.fedpawa.com/en/nos-services",
    languages: {
      fr: "https://www.fedpawa.com/nos-services",
      en: "https://www.fedpawa.com/en/nos-services",
      "x-default": "https://www.fedpawa.com/nos-services",
    },
  },
};

export default function NosServicesPage() {
  const locale = "en";
  const t = getPageDictionary(locale, "nos_services");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/en" },
          { label: "Our services", href: "/en/nos-services" },
        ]}
      />
      <Hero
        locale={locale}
        eyebrow={t.heroTitle || "Our services"}
        title={t.heroTitle || "Everything FEDPAWA does for your company - and how."}
        subtitle={t.heroSubtitle || "Domicile, create, declare, protect, contractualize: five professions, one team, in Douala Logpom."}
        ctaLabel={t.heroCta || "Find the service I need"}
        ctaHref="#services"
      />

      <section id="services" style={{ padding: "48px 20px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "32px", color: "#0A1424" }}>
          Our five services
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {SERVICES.map((s) => (
            <div
              key={s.id}
              style={{
                border: "1px solid #E2DDD5",
                borderRadius: 12,
                padding: "24px",
                background: "#fff",
              }}
            >
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0A1424", margin: "0 0 12px 0" }}>
                {s.title}
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.5, margin: 0 }}>
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "48px 20px", background: "#F8F7F4" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "32px", color: "#0A1424" }}>
          Service comparison
        </h2>
        <table
          style={{
            width: "100%",
            maxWidth: "1000px",
            margin: "0 auto",
            borderCollapse: "collapse",
            background: "#fff",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <thead>
            <tr style={{ background: "#15294D", color: "#fff" }}>
              {["Service", "For whom", "Indicative timeframe", "Main deliverable"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "0.9rem" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARATIF.map((row, i) => (
              <tr
                key={i}
                style={{ borderBottom: "1px solid #E2DDD5", background: i % 2 === 0 ? "#fff" : "#fafafa" }}
              >
                <td style={{ padding: "12px 16px", fontWeight: 600, color: "#0A1424" }}>{row.service}</td>
                <td style={{ padding: "12px 16px", color: "#374151" }}>{row.pourQui}</td>
                <td style={{ padding: "12px 16px", color: "#374151" }}>{row.delai}</td>
                <td style={{ padding: "12px 16px", color: "#374151" }}>{row.livrable}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ padding: "48px 20px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, textAlign: "center", marginBottom: "40px", color: "#0A1424" }}>
          How it works
        </h2>
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0A1424", marginBottom: "20px" }}>
              Domiciliation
            </h3>
            {[
              { t: "Online subscription", d: "Choice of offer and start from the secure subscription tunnel; you create your client area access." },
              { t: "Signature and documents", d: "Domiciliation contract signed electronically, supporting documents transmitted." },
              { t: "Installation", d: "Provision of the address, activation of mail receipt." },
              { t: "Commissioning", d: "Digitized mail visible in the client area, address certificate available for download." },
            ].map((e, i) => (
              <div key={i} style={{ marginBottom: "24px" }}>
                <span style={{ display: "inline-block", background: "#15294D", color: "#fff", width: "32px", height: "32px", borderRadius: "50%", textAlign: "center", lineHeight: "32px", marginBottom: "8px", fontWeight: 700 }}>
                  {i + 1}
                </span>
                <div style={{ fontWeight: 700, color: "#0A1424", marginBottom: "6px" }}>{e.t}</div>
                <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.5, margin: 0 }}>{e.d}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0A1424", marginBottom: "20px" }}>
              Company Formation
            </h3>
            {[
              { t: "Diagnostic", d: "Framing call and written recommendation of the legal form." },
              { t: "File constitution", d: "Articles of association, declarations and documents prepared by our teams, validated by electronic signature." },
              { t: "Filing and registration", d: "Filing at the registry, trade registry follow-up, required publications." },
              { t: "Kit handover", d: "Official documents, address certificate if domiciled, client area access and first year tax calendar." },
            ].map((e, i) => (
              <div key={i} style={{ marginBottom: "24px" }}>
                <span style={{ display: "inline-block", background: "#15294D", color: "#fff", width: "32px", height: "32px", borderRadius: "50%", textAlign: "center", lineHeight: "32px", marginBottom: "8px", fontWeight: 700 }}>
                  {i + 1}
                </span>
                <div style={{ fontWeight: 700, color: "#0A1424", marginBottom: "6px" }}>{e.t}</div>
                <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.5, margin: 0 }}>{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#15294D", color: "#fff", padding: "48px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "16px" }}>Ready to get started?</h2>
        <p style={{ fontSize: "1rem", marginBottom: "24px", opacity: 0.9 }}>Choose the service adapted to your needs and start your file online.</p>
        <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#D4AF37", color: "#0A1424", padding: "14px 32px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>
          Create my file
        </a>
      </section>
    </>
  );
}
