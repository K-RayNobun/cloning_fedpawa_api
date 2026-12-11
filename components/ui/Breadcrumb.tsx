"use client";

import Link from "next/link";

interface BreadcrumbProps {
  items: Array<{ name: string; path: string }>;
  homeLabel?: string;
  siteUrl?: string;
  pagePath?: string;
}

export default function Breadcrumb({ items, homeLabel = "Accueil", siteUrl, pagePath }: BreadcrumbProps) {
  const crumbs = [{ name: homeLabel, path: pagePath?.startsWith("/en") ? "/en" : "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteUrl}${i === 0 && pagePath?.startsWith("/en") ? "/en" : c.path}`,
    })),
  };

  return (
    <nav className="breadcrumb" aria-label="Fil d'Ariane">
      <ol>
        {crumbs.map((c, i) => (
          <li key={i}>
            {i < crumbs.length - 1 ? (
              <>
                <Link href={i === 0 && pagePath?.startsWith("/en") ? "/en" : c.path}>{c.name}</Link>
                <span className="crumb-sep" aria-hidden="true">/</span>
              </>
            ) : (
              <span aria-current="page">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </nav>
  );
}