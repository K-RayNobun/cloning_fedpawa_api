"use client";

import Link from "next/link";

interface LinksRowProps {
  title: string;
  links: Array<{ href: string; label: string }>;
}

export default function LinksRow({ title, links }: LinksRowProps) {
  if (!links?.length) return null;
  return (
    <div className="links-row">
      <h3>{title}</h3>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}