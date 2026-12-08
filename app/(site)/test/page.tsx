// Page de test — variantes de saisie et de mise en forme du texte
// Accessible sur /test pour comparer 4 approches du composant "Corps du Message"
// (inspiré de /admin/mails, composant RichTextEditor)

import type { Metadata } from "next";
import { MailComposeVariants } from "@/components/test/MailComposeVariants";

export const metadata: Metadata = {
  title: "Test — Mise en forme du texte | FEDPAWA",
  description: "Page de test comparant 4 variantes de champ de saisie + boutons de mise en forme pour le corps du message.",
  robots: { index: false, follow: false },
};

export default function TestPage() {
  return <MailComposeVariants />;
}
