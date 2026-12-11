"use client";

import { Icon } from "./icons";

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  text?: string;
  id?: string;
}

export function SectionHeader({ kicker, title, text, id }: SectionHeaderProps) {
  return (
    <div className="section-header" id={id}>
      {kicker && <span className="section-kicker">{kicker}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}