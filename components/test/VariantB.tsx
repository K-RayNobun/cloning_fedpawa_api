"use client";

import React, { useCallback, useRef, useState } from "react";

/**
 * VARIANTE B — contentEditable + document.execCommand
 *
 * Mise en forme riche en temps réel : le texte devient gras/italique
 * immédiatement dans la zone de saisie (pas de markdown brut visible).
 * Le contenu stocké est du HTML.
 */
export function VariantB() {
  const [html, setHtml] = useState("");
  const editorRef = useRef<HTMLDivElement>(null);

  const exec = useCallback((command: string, value?: string) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand(command, false, value);
    const newHtml = el.innerHTML;
    setHtml(newHtml);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, []);

  const insertLink = useCallback(() => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const url = window.prompt("Entrez l'URL du lien :");
    if (url) document.execCommand("createLink", false, url);
    setHtml(el.innerHTML);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, []);

  const handleInput = useCallback(() => {
    const el = editorRef.current;
    if (el) setHtml(el.innerHTML);
  }, []);

  return (
    <section style={{ marginBottom: "40px", border: "1px solid var(--color-border)", borderRadius: 8, padding: "20px", background: "var(--color-bg-main)" }}>
      <div style={{ marginBottom: 12 }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "var(--color-heading)" }}>B — contentEditable + execCommand (formatage visuel en direct)</h3>
        <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Le texte est réellement mis en gras/italique pendant la saisie. Contenu stocké : HTML.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => exec("bold")}
          style={{ padding: "6px 10px", fontWeight: "bold", border: "1px solid var(--color-border)", borderRadius: 4, background: "var(--color-bg-alt)", color: "var(--color-text-main)", cursor: "pointer" }}
        >
          B
        </button>
        <button
          type="button"
          onClick={() => exec("italic")}
          style={{ padding: "6px 10px", fontStyle: "italic", border: "1px solid var(--color-border)", borderRadius: 4, background: "var(--color-bg-alt)", color: "var(--color-text-main)", cursor: "pointer" }}
        >
          I
        </button>
        <button
          type="button"
          onClick={() => exec("underline")}
          style={{ padding: "6px 10px", textDecoration: "underline", border: "1px solid var(--color-border)", borderRadius: 4, background: "var(--color-bg-alt)", color: "var(--color-text-main)", cursor: "pointer" }}
        >
          U
        </button>
        <button
          type="button"
          onClick={() => exec("insertUnorderedList")}
          style={{ padding: "6px 10px", border: "1px solid var(--color-border)", borderRadius: 4, background: "var(--color-bg-alt)", color: "var(--color-text-main)", cursor: "pointer" }}
        >
          • Liste
        </button>
        <button
          type="button"
          onClick={() => exec("insertOrderedList")}
          style={{ padding: "6px 10px", border: "1px solid var(--color-border)", borderRadius: 4, background: "var(--color-bg-alt)", color: "var(--color-text-main)", cursor: "pointer" }}
        >
          1. Liste
        </button>
        <button
          type="button"
          onClick={insertLink}
          style={{ padding: "6px 10px", border: "1px solid var(--color-border)", borderRadius: 4, background: "var(--color-bg-alt)", color: "var(--color-text-main)", cursor: "pointer" }}
        >
          🔗 Lien
        </button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        style={{
          width: "100%",
          height: "180px",
          border: "1px solid var(--color-border)",
          borderRadius: 4,
          padding: "12px",
          background: "var(--color-bg-alt)",
          color: "var(--color-text-muted)",
          fontSize: "0.95rem",
          lineHeight: "1.6",
          outline: "none",
          overflowY: "auto",
          whiteSpace: "pre-wrap",
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <p style={{ marginTop: 8, fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
        Valeur stockée : <code style={{ color: "var(--color-primary)", wordBreak: "break-all" }}>{html || "(vide)"}</code>
      </p>
    </section>
  );
}

export default VariantB;
