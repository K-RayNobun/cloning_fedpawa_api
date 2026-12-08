"use client";

import Link from "next/link";
import { type Locale, getPageDictionary } from "@/lib/i18n";

interface HeroProps {
  locale: Locale;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryHref?: string;
}

export default function Hero({
  locale,
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  ctaSecondaryLabel,
  ctaSecondaryHref,
}: HeroProps) {
  const t = getPageDictionary(locale, "generiqueFormulaire");

  return (
    <section
      className="hero-section"
      style={{
        background: "var(--color-bg-main, #ffffff)",
        color: "var(--color-heading, #0A1424)",
        padding: "64px 20px 48px",
        textAlign: "center",
      }}
    >
      {eyebrow && (
        <p
          style={{
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "var(--color-gold, #D4AF37)",
            marginBottom: "16px",
          }}
        >
          {eyebrow}
        </p>
      )}
      <h1
        style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 800,
          lineHeight: 1.2,
          marginBottom: "20px",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            lineHeight: 1.6,
            color: "var(--color-text-muted, #6b7280)",
            maxWidth: "640px",
            margin: "0 auto 32px",
          }}
        >
          {subtitle}
        </p>
      )}
      <div
        style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {ctaLabel && ctaHref && (
          <Link
            href={ctaHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "var(--color-primary, #15294D)",
              color: "#fff",
              padding: "14px 32px",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
              transition: "background 0.2s",
            }}
          >
            {ctaLabel}
          </Link>
        )}
        {ctaSecondaryLabel && ctaSecondaryHref && (
          <Link
            href={ctaSecondaryHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "transparent",
              color: "var(--color-primary, #15294D)",
              padding: "14px 32px",
              border: "2px solid var(--color-primary, #15294D)",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            {ctaSecondaryLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
