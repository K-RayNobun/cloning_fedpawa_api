"use client";

import Link from "next/link";

interface CtaBandProps {
  text: string;
  primary: string;
  primaryHref?: string;
  secondary?: string;
  secondaryHref?: string;
  faqLink?: string;
  faqHref?: string;
}

export function CtaBand({ text, primary, primaryHref = "/contact", secondary, secondaryHref = "/contact", faqLink, faqHref = "/faq" }: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <p className="cta-band-text">{text}</p>
        <div className="cta-band-actions">
          <Link href={primaryHref} className="btn btn-light">
            {primary}
          </Link>
          {secondary ? (
            <Link href={secondaryHref} className="btn btn-ghost-light">
              {secondary}
            </Link>
          ) : null}
        </div>
        {faqLink ? (
          <Link href={faqHref} className="cta-band-faq">
            {faqLink}
          </Link>
        ) : null}
      </div>
    </section>
  );
}