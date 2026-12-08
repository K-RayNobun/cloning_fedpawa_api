"use client";

import React, { useCallback, useRef, useState } from "react";

/**
 * VARIANTE C — Textarea + balises personnalisées + prévisualisation CSS
 *
 * Les boutons insèrent des balises sémantiques [b], [i], [url], [li].
 * Une zone de prévisualisation convertit ces balises en styles CSS appliqués
 * en temps réel, sans toucher au markdown brut stocké.
 */
const TAGS: { label: string; open: string; close: string }[] = [
  { label: "Gras", open: "[b]", close: "[/b]" },
  { label: "Italique", open: "[i]", close: "[/i]" },
  { label: "Lien", open: "[url]", close: "[/url]" },
  { label: "Puce", open: "[li]", close: "[/li]\n" },
];

const renderTags = (text: string): React.ReactNode => {
  let result = text
    .replace(/\[b\](.*?)\[\/b\]/g, '<span style="font-weight:bold">$1</span>')
    .replace(/\[i\](.*?)\[\/i\]/g, '<span style="font-style:italic">$1</span>')
    .replace(/\[url\](.*?)\[\/url\]/g, '<a href="#" style="color:var(--color-primary); text-decoration:underline">$1</a>')
    .replace(/\[li\](.*?)\[\/li\]/g, '<div style="margin-left:16px; text-indent:-16px">• $1</div>')
    .replace(/\n/g, "<br>");
  return <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }} dangerouslySetInnerHTML={{ __html: result }} />;
};

export function VariantC() {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const sanitizeBidi = useCallback((text: string): string =>
    text.replace(/[\u202A-\u202E\u200E\u200F]/g, ""),
  []);

  const applyTag = useCallback(
    (tag: { label: string; open: string; close: string }) => {
      const el = textareaRef.current;
      if (!el) return;

      const safeOpen = sanitizeBidi(tag.open);
      const safeClose = sanitizeBidi(tag.close);
      const start = el.selectionStart ?? 0;
      const end = el.selectionEnd ?? 0;
      const currentValue = el.value;

      let newValue: string;
      let newCursor: number;

      if (start !== end) {
        const selected = currentValue.slice(start, end);
        const replacement = safeOpen + selected + safeClose;
        newValue = currentValue.slice(0, start) + replacement + currentValue.slice(end);
        newCursor = start + replacement.length;
      } else {
        const word = "texte";
        const replacement = safeOpen + word + safeClose;
        newValue = currentValue.slice(0, start) + replacement + currentValue.slice(end);
        newCursor = start + replacement.length;
      }

      el.value = newValue;
      el.selectionStart = newCursor;
      el.selectionEnd = newCursor;
      setValue(newValue);
      el.focus();
    },
    [sanitizeBidi],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setValue(sanitizeBidi(e.target.value));
    },
    [sanitizeBidi],
  );

  return (
    <section style={{ marginBottom: "40px", border: "1px solid var(--color-border)", borderRadius: 8, padding: "20px", background: "var(--color-bg-main)" }}>
      <div style={{ marginBottom: 12 }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "var(--color-heading)" }}>C — Textarea + balises [b][i][url] + prévisualisation CSS</h3>
        <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Balises personnalisées dans le texte brut. Prévisualisation rendue avec styles CSS ci-dessous.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        {TAGS.map((tag, i) => (
          <button
            key={i}
            type="button"
            onClick={() => applyTag(tag)}
            style={{
              padding: "6px 12px",
              fontSize: "0.85rem",
              border: "1px solid var(--color-border)",
              borderRadius: 4,
              background: "var(--color-bg-alt)",
              color: "var(--color-text-main)",
              cursor: "pointer",
            }}
          >
            {tag.label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignItems: "start" }}>
        <div>
          <label style={{ display: "block", marginBottom: 6, fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Éditeur (balises brutes)</label>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            style={{
              width: "100%",
              height: "160px",
              fontFamily: "monospace",
              fontSize: "0.9rem",
              lineHeight: "1.5",
              padding: "10px",
              border: "1px solid var(--color-border)",
              borderRadius: 4,
              background: "var(--color-bg-alt)",
              color: "var(--color-text-main)",
              resize: "vertical",
            }}
            placeholder="Tapez votre message…"
          />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: 6, fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Prévisualisation (styles CSS appliqués)</label>
          <div
            style={{
              width: "100%",
              height: "160px",
              border: "1px solid var(--color-border)",
              borderRadius: 4,
              padding: "12px",
              background: "var(--color-bg-alt)",
              color: "var(--color-text-main)",
              overflowY: "auto",
            }}
          >
            {renderTags(value)}
          </div>
        </div>
      </div>

      <p style={{ marginTop: 10, fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
        Valeur stockée : <code style={{ color: "var(--color-primary)", wordBreak: "break-all" }}>{value || "(vide)"}</code>
      </p>
    </section>
  );
}

export default VariantC;
