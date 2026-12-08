"use client";

import React, { useCallback, useRef, useState } from "react";

/**
 * VARIANTE D — Éditeur dual-pane Markdown (éditeur + aperçu côte à côte)
 *
 * Zone de saisie markdown à gauche, aperçu HTML rendu à droite.
 * Les boutons insèrent de la syntaxe markdown correcte avec gestion du curseur.
 * L'aperçu se met à jour à chaque frappe.
 */
const MD_BUTTONS: { label: string; open: string; close: string; prompt?: string; wrap?: boolean }[] = [
  { label: "Gras", open: "**", close: "**" },
  { label: "Italique", open: "*", close: "*" },
  { label: "Lien", open: "[", close: "](url)", prompt: "URL du lien :" },
  { label: "Image", open: "![", close: "](url)", prompt: "URL de l'image :" },
  { label: "Code", open: "`", close: "`" },
  { label: "Citation", open: "> ", close: "\n", wrap: false },
];

const mdToHtml = (text: string): string => {
  return text
    .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1" style="max-width:100%">')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:var(--color-primary)">' + "$1" + "</a>")
    .replace(/^> (.+)$/gm, '<blockquote style="border-left:3px solid var(--color-primary); margin-left:0; padding-left:12px; color:var(--color-text-muted)">$1</blockquote>')
    .replace(/\n/g, "<br>");
};

export function VariantD() {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const sanitizeBidi = useCallback((text: string): string =>
    text.replace(/[\u202A-\u202E\u200E\u200F]/g, ""),
  []);

  const applyMD = useCallback(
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
        const linkText = start !== end ? currentValue.slice(start, end) : "texte";
        const replacement = start !== end ? `[${currentValue.slice(start, end)}](${url})` : `[${linkText}](${url})`;
        newValue = currentValue.slice(0, start) + replacement + currentValue.slice(end);
        newCursor = start + replacement.length;
      } else if (start !== end) {
        const selected = currentValue.slice(start, end);
        const replacement = safeOpen + selected + safeClose;
        newValue = currentValue.slice(0, start) + replacement + currentValue.slice(end);
        newCursor = start + replacement.length;
      } else if (fmt.wrap === false) {
        newValue = currentValue.slice(0, start) + safeOpen + safeClose + currentValue.slice(end);
        newCursor = start + safeOpen.length + safeClose.length;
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

  const handleScroll = useCallback(() => {
    if (!previewRef.current || !textareaRef.current) return;
    const ratio = textareaRef.current.scrollTop / (textareaRef.current.scrollHeight - textareaRef.current.clientHeight);
    previewRef.current.scrollTop = ratio * (previewRef.current.scrollHeight - previewRef.current.clientHeight);
  }, []);

  return (
    <section style={{ marginBottom: "40px", border: "1px solid var(--color-border)", borderRadius: 8, padding: "20px", background: "var(--color-bg-main)" }}>
      <div style={{ marginBottom: 12 }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "var(--color-heading)" }}>D — Éditeur dual-pane Markdown (éditeur + aperçu côte à côte)</h3>
        <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Syntaxe markdown à gauche, aperçu HTML rendu à droite. Défilement synchronisé.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        {MD_BUTTONS.map((fmt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => applyMD(fmt)}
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

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Éditeur markdown</label>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onScroll={handleScroll}
            style={{
              width: "100%",
              height: "220px",
              fontFamily: "ui-monospace, SFMono-Regular, monospace",
              fontSize: "0.9rem",
              lineHeight: "1.6",
              padding: "12px",
              border: "1px solid var(--color-border)",
              borderRadius: 4,
              background: "var(--color-bg-alt)",
              color: "var(--color-text-main)",
              resize: "vertical",
            }}
            placeholder="# Titre\n\nTexte en **gras** et *italique*…"
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>Aperçu HTML</label>
          <div
            ref={previewRef}
            onScroll={handleScroll}
            style={{
              width: "100%",
              height: "220px",
              border: "1px solid var(--color-border)",
              borderRadius: 4,
              padding: "16px",
              background: "var(--color-bg-main)",
              color: "var(--color-text-main)",
              overflowY: "auto",
              lineHeight: "1.7",
            }}
            dangerouslySetInnerHTML={{ __html: mdToHtml(value) || '<span style="color: var(--color-text-muted)">L\'aperçu apparaît ici…</span>' }}
          />
        </div>
      </div>

      <p style={{ marginTop: 10, fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
        Valeur stockée : <code style={{ color: "var(--color-primary)", wordBreak: "break-all" }}>{value || "(vide)"}</code>
      </p>
    </section>
  );
}

export default VariantD;
