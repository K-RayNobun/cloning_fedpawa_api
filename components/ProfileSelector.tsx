"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icons";

interface ProfileCard {
  slug: string;
  icon: string;
  label: string;
  tagline: string;
}

interface ProfileSelectorProps {
  locale: "fr" | "en";
  profiles: ProfileCard[];
  currentSlug?: string | null;
  title?: string;
  text?: string;
}

export default function ProfileSelector({
  locale,
  profiles,
  currentSlug = null,
  title,
  text,
}: ProfileSelectorProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="section-padding section-alt" id="profils">
      <div className="container">
        {title && (
          <div className="section-header">
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
        )}
        <div className="profile-grid">
          {profiles.map((profile) => {
            const isActive = currentSlug === profile.slug;
            const isHovered = hovered === profile.slug;
            return (
              <Link
                key={profile.slug}
                href={`${locale === "en" ? "/en" : ""}/profils/${profile.slug}`}
                className={`profile-card ${isActive ? "active" : ""}`}
                onMouseEnter={() => setHovered(profile.slug)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className="profile-card-icon">
                  <Icon name={profile.icon} size={26} />
                </span>
                <strong>{profile.label}</strong>
                <span>{profile.tagline}</span>
                <span className="profile-card-link">{isActive ? "●" : "→"}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}