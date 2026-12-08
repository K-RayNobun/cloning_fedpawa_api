interface ObstacleReponse {
  obstacle: string;
  reponse: string;
}

interface Etape {
  titre: string;
  texte: string;
}

interface PreuveSociale {
  chiffre: string;
  chiffreLabel: string;
  temoignage: string;
}

interface CTAFinal {
  texte: string;
  bouton: string;
}

interface ProfileCard {
  id: string;
  label: string;
  href: string;
  description: string;
}

interface ProfilePageProps {
  locale: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroCtaSub: string;
  activeProfileId: string;
  profiles: ProfileCard[];
  situationTitle: string;
  situationText: string;
  situationPuces: string[];
  obstaclesReponses: ObstacleReponse[];
  parcoursTitle: string;
  etapes: Etape[];
  preuve: PreuveSociale;
  ctaFinal: CTAFinal;
  breadcrumbItems: Array<{ label: string; href: string }>;
}

export default function ProfilePage({
  locale,
  heroTitle,
  heroSubtitle,
  heroCta,
  heroCtaSub,
  activeProfileId,
  profiles,
  situationTitle,
  situationText,
  situationPuces,
  obstaclesReponses,
  parcoursTitle,
  etapes,
  preuve,
  ctaFinal,
  breadcrumbItems,
}: ProfilePageProps) {
  return (
    <div>
      <section style={{ padding: "40px 20px" }}>
        <nav style={{ padding: "12px 20px", fontSize: "0.85rem" }}>
          <ol style={{ listStyle: "none", display: "flex", gap: "6px", padding: 0, margin: 0 }}>
            {breadcrumbItems.map((item, i) => (
              <li key={i} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 && <span style={{ marginRight: "6px", color: "#D4AF37" }}>›</span>}
                {i === breadcrumbItems.length - 1 ? (
                  <span style={{ fontWeight: 600, color: "#0A1424" }}>{item.label}</span>
                ) : (
                  <a href={item.href} style={{ color: "#15294D", textDecoration: "none" }}>
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <section style={{ background: "var(--color-bg-main, #ffffff)", padding: "64px 20px 40px", textAlign: "center" }}>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, lineHeight: 1.25, color: "var(--color-heading, #0A1424)", marginBottom: "20px", maxWidth: "800px", margin: "0 auto 20px" }}>
            {heroTitle}
          </h1>
          <p style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)", lineHeight: 1.6, color: "var(--color-text-muted, #6b7280)", maxWidth: "640px", margin: "0 auto 32px" }}>
            {heroSubtitle}
          </p>
          <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--color-primary, #15294D)", color: "#fff", padding: "14px 32px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>
            {heroCta}
          </a>
          {heroCtaSub && (
            <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted, #6b7280)", marginTop: "8px" }}>
              {heroCtaSub}
            </p>
          )}
        </section>

        <section style={{ padding: "40px 20px", textAlign: "center" }}>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "40px" }}>
            {profiles.map((p) => {
              const isActive = p.id === activeProfileId;
              return (
                <a key={p.id} href={p.href} style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", border: `2px solid ${isActive ? "#D4AF37" : "#E2DDD5"}`, borderRadius: 16, padding: "24px 20px", minWidth: "220px", background: isActive ? "#F3F1EC" : "#ffffff", transition: "all 0.2s", color: "inherit" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: isActive ? "#15294D" : "#F8F7F4", color: isActive ? "#fff" : "#6b7280", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", marginBottom: "16px" }}>
                    {p.id.charAt(0).toUpperCase()}
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "8px", color: isActive ? "#15294D" : "#0A1424" }}>{p.label}</h3>
                  <p style={{ fontSize: "0.85rem", color: "#6b7280", lineHeight: 1.4, margin: 0 }}>{p.description}</p>
                </a>
              );
            })}
          </div>
        </section>

        <section style={{ padding: "40px 20px", maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0A1424", marginBottom: "16px" }}>{situationTitle}</h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "#374151", marginBottom: "20px" }}>{situationText}</p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            {situationPuces.map((p, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <span style={{ color: "#D4AF37", fontWeight: 700 }}>•</span>
                <span style={{ color: "#374151", lineHeight: 1.5 }}>{p}</span>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ padding: "40px 20px", background: "#F8F7F4" }}>
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            {obstaclesReponses.map((o, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px", alignItems: "start" }}>
                <div style={{ background: "#ffffff", border: "1px solid #E2DDD5", borderRadius: 12, padding: "20px", color: "#6b7280" }}>
                  <p style={{ fontSize: "0.9rem", margin: 0, fontStyle: "italic" }}>{o.obstacle}</p>
                </div>
                <div style={{ background: "var(--color-bg-accent-light, #F3F1EC)", border: "1px solid #D4AF37", borderRadius: 12, padding: "20px", color: "#0A1424" }}>
                  <p style={{ fontSize: "0.95rem", margin: 0, fontWeight: 600, lineHeight: 1.5 }}>{o.reponse}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: "40px 20px", maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0A1424", marginBottom: "32px", textAlign: "center" }}>{parcoursTitle}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "32px", position: "relative" }}>
            <div style={{ position: "absolute", left: "24px", top: "40px", bottom: "40px", width: "2px", background: "#D4AF37" }} />
            {etapes.map((e, i) => (
              <div key={i} style={{ display: "flex", gap: "20px", position: "relative", zIndex: 1 }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#15294D", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "1.25rem", flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0A1424", margin: "0 0 8px 0" }}>{e.titre}</h3>
                  <p style={{ fontSize: "0.95rem", color: "#374151", lineHeight: 1.5, margin: 0 }}>{e.texte}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: "40px 20px", textAlign: "center", background: "#ffffff" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", fontSize: "2.5rem", fontWeight: 800, color: "#15294D", marginBottom: "8px" }}>
              {preuve.chiffre}
              <span style={{ fontSize: "1rem", color: "#6b7280", fontWeight: 500 }}>{preuve.chiffreLabel}</span>
            </div>
            <p style={{ fontSize: "1rem", color: "#374151", fontStyle: "italic", margin: 0, lineHeight: 1.6 }}>{preuve.temoignage}</p>
          </div>
        </section>

        <section style={{ background: "var(--color-primary, #15294D)", color: "#fff", padding: "48px 20px", textAlign: "center" }}>
          <p style={{ fontSize: "1.1rem", marginBottom: "16px", fontWeight: 600 }}>{ctaFinal.texte}</p>
          <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#fff", color: "#15294D", padding: "14px 32px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>{ctaFinal.bouton}</a>
        </section>
      </section>
    </div>
  );
}
