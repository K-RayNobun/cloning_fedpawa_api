"use client";

import Link from "next/link";
import { useState } from "react";
import { type Locale, getPageDictionary } from "@/lib/i18n";

interface ProfileCard {
  id: string;
  label: string;
  href: string;
  description: string;
}

interface ProfileSelectorProps {
  locale: Locale;
  activeId: string;
  profiles: ProfileCard[];
}

export default function ProfileSelector({
  locale,
  activeId,
  profiles,
}: ProfileSelectorProps) {
  const t = getPageDictionary(locale, "generiqueFormulaire");
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      style={{
        padding: "48px 20px 32px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        {profiles.map((profile) => {
          const isActive = profile.id === activeId;
          const isHovered = hovered === profile.id;
          return (
            <Link
              key={profile.id}
              href={profile.href}
              onMouseEnter={() => setHovered(profile.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                border: `2px solid ${
                  isActive
                    ? "var(--color-gold, #D4AF37)"
                    : "var(--color-border, #E2DDD5)"
                }`,
                borderRadius: 16,
                padding: "24px 20px",
                minWidth: "220px",
                background: isActive
                  ? "var(--color-bg-accent-light, #F3F1EC)"
                  : "var(--color-bg-main, #ffffff)",
                transition: "all 0.2s",
                color: "inherit",
                boxShadow: isActive || isHovered ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: isActive
                    ? "var(--color-primary, #15294D)"
                    : "var(--color-bg-alt, #F8F7F4)",
                    color: isActive ? "#fff" : "var(--color-text-muted, #6b7280)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    marginBottom: "16px",
                  }}
                >
                  {profile.id.charAt(0).toUpperCase()}
                </div>
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: isActive
                    ? "var(--color-primary, #15294D)"
                    : "var(--color-heading, #0A1424)",
                }}
              >
                {profile.label}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--color-text-muted, #6b7280)",
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                {profile.description}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
