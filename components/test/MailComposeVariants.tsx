"use client";

import React from "react";
import VariantA from "./VariantA";
import VariantB from "./VariantB";
import VariantC from "./VariantC";
import VariantD from "./VariantD";

const VARIANTS: { id: string; title: string; description: string; Component: React.ComponentType }[] = [
  {
    id: "A",
    title: "Textarea + Markdown (curseur corrigé)",
    description: "Boutons qui insèrent du markdown (**gras**, *italique*, lien, listes) avec gestion correcte de la position du curseur et insertion d'un mot par défaut quand rien n'est sélectionné. Prévisualisation incluse.",
    Component: VariantA,
  },
  {
    id: "B",
    title: "contentEditable + execCommand",
    description: "Zone de saisie riche où le texte devient gras/italique/souligné immédiatement pendant la frappe. Contenu stocké en HTML. Mise en forme visuelle en temps réel.",
    Component: VariantB,
  },
  {
    id: "C",
    title: "Textarea + balises [b][i][url] + prévisualisation CSS",
    description: "Balises personnalisées dans le texte brut ([b], [i], [url], [li]) avec prévisualisation rendue via styles CSS côte à côte.",
    Component: VariantC,
  },
  {
    id: "D",
    title: "Éditeur dual-pane Markdown",
    description: "Zone markdown à gauche, aperçu HTML rendu à droite, défilement synchronisé. Syntaxe standard avec gestion correcte du curseur.",
    Component: VariantD,
  },
];

export function MailComposeVariants() {
  return (
    <div style={{ padding: "40px 24px", maxWidth: "1100px", margin: "0 auto", fontFamily: "system-ui, -apple-system, sans-serif", background: "var(--color-bg-main)", color: "var(--color-text-main)", minHeight: "100vh" }}>
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem", color: "var(--color-heading)" }}>Test — Variantes de saisie et de mise en forme du texte</h1>
        <p style={{ margin: "8px 0 0", fontSize: "0.95rem", color: "var(--color-text-muted)" }}>
          Chaque variante propose un champ de saisie ("Corps du Message" inspiré de /admin/mails) et des boutons de mise en forme. L'objectif est de déterminer quelle approche applique le mieux les types de mise en forme (gras, italique, lien, liste, etc.) au contenu du texte.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {VARIANTS.map((v) => (
          <section
            key={v.id}
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: 8,
              padding: "20px",
              background: "var(--color-bg-alt)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ marginBottom: "16px" }}>
              <h3 style={{ margin: "0 0 6px 0", fontSize: "1rem", color: "var(--color-heading)" }}>
                Variante {v.id} — {v.title}
              </h3>
              <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--color-text-muted)", lineHeight: "1.5" }}>{v.description}</p>
            </div>
            <div style={{ flex: 1, overflow: "auto" }}><v.Component /></div>
          </section>
        ))}
      </div>

      <div style={{ marginTop: "40px", paddingTop: "24px", borderTop: "1px solid var(--color-border)" }}>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
          Problème de référence (constaté sur /admin/mails, composant RichTextEditor) :
          le curseur se positionne mal après enveloppement de sélection, et cliquer sur un
          bouton sans sélection insère le mot-clé « selection » littéralement dans le texte.
          Aucune prévisualisation n'est affichée. Les variantes ci-dessus corrigent ces défauts.
        </p>
      </div>
    </div>
  );
}

export default MailComposeVariants;
