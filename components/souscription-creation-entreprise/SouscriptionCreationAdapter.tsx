/* FEDPAWA — Création d'Entreprise Adapter
 * Lightweight adapter redirecting to /souscription-nouveau-flux
 */

"use client";

import { createDraft } from "@/lib/api";
import GeneriqueFormulaire from "@/components/souscription-generique/GeneriqueFormulaire";
import spec from "@/components/souscription-generique/specs/creation-entreprise.json";

export default function SouscriptionCreationAdapter({ locale = "fr" as "fr" }: { locale?: "fr" | "en" }) {
  const handleSubmit = async (formData: any) => {
    try {
      // createDraft est déjà appelé par GeneriqueFormulaire.handleSubmit après succès API.
      // Cet adapter se contente de persister l'identifiant de brouillon pour le flux
      // Signature → Paiement ; GeneriqueFormulaire gère la redirection finale.
      const draftRes = await createDraft<{ ok?: boolean; draft_id?: number | string; restoration_token?: string }>({
        email: formData.email,
        pack: String(formData.pack || "creation-entreprise"),
        nom: formData.denomination,
        entreprise: formData.denomination,
        telephone: formData.telephone,
        adresse: formData.adresse,
        rccm: formData.rccm,
        niu: formData.niu,
        representant: formData.nomComplet,
        qualite: formData.fonction || "Représentant légal",
      });

      if (draftRes.ok && draftRes.draft_id) {
        localStorage.setItem("fedpawa_redirect_draft_id", String(draftRes.draft_id));
        if (draftRes.restoration_token) {
          localStorage.setItem("fedpawa_redirect_token", draftRes.restoration_token);
        }
        // Pas de router.push ici : GeneriqueFormulaire redirige déjà vers
        // /souscription/signature-paiement après soumission réussie.
      }
    } catch (error) {
      console.error("Error in creation-entreprise adapter:", error);
    }
  };

  return (
    <GeneriqueFormulaire
      locale={locale}
      spec={spec as unknown as import("@/components/souscription-generique/GeneriqueFormulaire").FormSpec}
      onSubmit={handleSubmit}
    />
  );
}