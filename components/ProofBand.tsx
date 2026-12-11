"use client";

import { Icon } from "./icons";

interface ProofBandProps {
  statLabel: string;
  statValue: string | null;
  statNote?: string;
  testimonial: string;
  testimonialAuthor: string;
}

export function ProofBand({ statLabel, statValue, statNote, testimonial, testimonialAuthor }: ProofBandProps) {
  return (
    <div className="proof-band">
      <div className="proof-stat">
        <span className="proof-stat-value">{statValue !== null ? statValue : "—"}</span>
        <strong>{statLabel}</strong>
        {statValue === null && statNote && <span className="todo-badge">{statNote}</span>}
      </div>
      <figure className="testimonial-card proof-quote">
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>{testimonial}</blockquote>
        <figcaption className="testimonial-author">
          <span className="author-avatar" aria-hidden="true">N</span>
          <small>{testimonialAuthor}</small>
        </figcaption>
      </figure>
    </div>
  );
}