"use client";

import Link from "next/link";

interface CTAProps {
  label: string;
  href: string;
  secondary?: boolean;
  fullWidth?: boolean;
}

export default function CTA({ label, href, secondary = false, fullWidth = false }: CTAProps) {
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "14px 32px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: "1rem",
    textDecoration: "none",
    transition: "all 0.2s",
    width: fullWidth ? "100%" : "auto",
  };

  if (secondary) {
    return (
      <Link
        href={href}
        style={{
          ...baseStyle,
          background: "transparent",
          color: "var(--color-primary, #15294D)",
          border: "2px solid var(--color-primary, #15294D)",
        }}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      style={{
        ...baseStyle,
        background: "var(--color-primary, #15294D)",
        color: "#fff",
      }}
    >
      {label}
    </Link>
  );
}
