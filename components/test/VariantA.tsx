"use client";

import React, { useCallback, useRef, useState } from "react";

/**
 * VARIANTE A — Textarea + Markdown (corrigé)
 *
 * Corrige les deux bugs de RichTextEditor :
 * 1. Position du curseur correcte après enveloppement de sélection.
 * 2. Sans sélection, on insère un mot par défaut entre les marqueurs au lieu du placeholder "{selection}".
 *
 * Affiche une prévisualisation rendue en temps réel sous l'éditeur.
 */
const MARKDOWN_MAP: { label: string; open: string; close: string; prompt?: string; wrap?: boolean }[] = [
  { label: "Gras", open: "**", close: "**" },
  { label: "Italique", open: "*", close: "*" },
  { label: "Lien", open: "[", close: "](url)", prompt: "Entrez l'URL du lien :" },
  { label: "Liste à puces", open: "- ", close: "\n", wrap: false },
  { label: "Liste numérotée", open: "1. ", close: "\n", wrap: false },
];

export function VariantA() {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const sanitizeBidi = useCallback((text: string): string =>
    text.replace(/[\u202A-\u202E\u200E\u200F]/g, ""),
  []);

  const getWordUnderCursor = useCallback((el: HTMLTextAreaElement): string => {
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    if (start !== end) return el.value.slice(start, end);
    const text = el.value;
    let left = start;
    while (left > 0 && /\S/.test(text[left - 1])) left--;
    let right = start;
    while (right < text.length && /\S/.test(text[right])) right++;
    return text.slice(left, right) || "texte";
  }, []);

  const applyFormat = useCallback(
    (fmt: { label: string; open: string; close: string; prompt?: string; wrap?: boolean }) => {
      const el = textareaRef.current;
      if (!el) return;

      const safeOpen = sanitizeBidi(fmt.open);
      const safeClose = sanitizeBidi(fmt.close);
      const start = el.selectionStart ?? 0;
      const end = el.selectionEnd ?? 0;
      const currentValue = el.value;

      let newValue: string;
      let newCursor: number;

      if (fmt.prompt) {
        const url = window.prompt(fmt.prompt);
        if (!url) return;
        const linkText = start !== end ? currentValue.slice(start, end) : getWordUnderCursor(el);
        const replacement = `[${linkText}](${url})`;
        newValue = currentValue.slice(0, start) + replacement + currentValue.slice(end);
        newCursor = start + replacement.length;
      } else if (start !== end) {
        // Envelopper la sélection
        const selected = currentValue.slice(start, end);
        const replacement = safeOpen + selected + safeClose;
        newValue = currentValue.slice(0, start) + replacement + currentValue.slice(end);
        newCursor = start + replacement.length;
      } else if (fmt.wrap === false) {
        // Insertion en ligne (listes)
        newValue = currentValue.slice(0, start) + safeOpen + safeClose + currentValue.slice(end);
        newCursor = start + safeOpen.length + safeClose.length;
      } else {
        // Aucun texte sélectionné : insérer un mot par défaut entre les marqueurs
        const word = getWordUnderCursor(el) || "texte";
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
    [sanitizeBidi, getWordUnderCursor],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setValue(sanitizeBidi(e.target.value));
    },
    [sanitizeBidi],
  );

  // Simple rendu markdown -> HTML pour la prévisualisation
  const preview = value
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</strong>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^- (.+)$/gm, '<li class="list-item">$1</li>')
    .replace(/^1\. (.+)$/gm, '<li class="list-item">$1</li>');

  return (
    <section style={{ marginBottom: "40px", border: "1px solid var(--color-border)", borderRadius: 8, padding: "20px", background: "var(--color-bg-main)" }}>
      <div style={{ marginBottom: 12 }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "var(--color-heading)" }}>A — Textarea + Markdown (curseur corrigé + prévisualisation)</h3>
        <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Gras • Italique • Lien • Listes — le texte est stocké en markdown brut, rendu ci-dessous.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        {MARKDOWN_MAP.map((fmt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => applyFormat(fmt)}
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
            {fmt.label}
          </button>
        ))}
      </div>

      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        style={{
          width: "100%",
          height: "140px",
          fontFamily: "inherit",
          fontSize: "0.95rem",
          lineHeight: "1.6",
          padding: "10px",
          border: "1px solid var(--color-border)",
          borderRadius: 4,
          background: "var(--color-bg-alt)",
          color: "var(--color-text-main)",
          resize: "vertical",
        }}
        placeholder="Tapez votre message…"
      />

      <div style={{ marginTop: 10, padding: "12px", border: "1px solid var(--color-border)", borderRadius: 4, background: "var(--color-bg-alt)", color: "var(--color-text-main)", fontSize: "0.9rem", lineHeight: "1.6", whiteSpace: "pre-wrap", wordBreak: "break-word" }} dangerouslySetInnerHTML={{ __html: preview || '<span style="color:var(--color-text-muted)">Aperçu…</span>' }}>
      </div>

      <p style={{ marginTop: 8, fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
        Valeur stockée : <code style={{ color: "var(--color-primary)" }}>{value || "(vide)"}</code>
      </p>
    </section>
  );
}

export default VariantA;
