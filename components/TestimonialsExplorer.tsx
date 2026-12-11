"use client";

import { useState } from "react";
import Counter from "./Counter";
import { Icon } from "./icons";

interface Testimonial {
  badge: "diaspora" | "local" | "investisseur" | "pme";
  citation: string;
  author: string;
  detail: string;
}

interface TestimonialsExplorerProps {
  stats: Array<{ label: string; value: string | null; note: string }>;
  skeletons: Array<{ badge: "diaspora" | "local" | "investisseur" | "pme"; citation: string; author: string; detail: string }>;
  labels: { filterAll: string; filterLabel: string };
  badges: { diaspora: string; local: string; investisseur: string; pme: string };
}

export default function TestimonialsExplorer({ stats, skeletons, labels, badges }: TestimonialsExplorerProps) {
  const [filter, setFilter] = useState<"all" | "diaspora" | "local" | "investisseur" | "pme">("all");

  const filters = ["all", "diaspora", "local", "investisseur", "pme"] as const;
  const shown = filter === "all" ? skeletons : skeletons.filter((s) => s.badge === filter);

  return (
    <>
      <div className="stats-band">
        <div className="stats-wrap">
          {stats.map((s, i) => (
            <Counter key={i} value={s.value} label={s.label} note={s.note} />
          ))}
        </div>
      </div>

      <div className="filter-chips" role="group" aria-label={labels.filterLabel}>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`chip ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
          >
            {f === "all" ? labels.filterAll : badges[f]}
          </button>
        ))}
      </div>

      <div className="testimonials-grid">
        {shown.map((s, i) => (
          <figure className="testimonial-card" key={i}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((k) => (
                <Icon key={k} name="star" size={14} />
              ))}
            </span>
            <blockquote>{s.citation}</blockquote>
            <figcaption className="testimonial-author">
              <span className="author-avatar" aria-hidden="true">{s.author.charAt(0)}</span>
              <span>
                <strong>{s.author}</strong>
                <small>{s.detail}</small>
              </span>
              <span className={`profile-pill profile-pill-${s.badge}`}>{badges[s.badge]}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}