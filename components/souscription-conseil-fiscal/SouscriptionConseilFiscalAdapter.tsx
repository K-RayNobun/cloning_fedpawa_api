/* FEDPAWA — Conseil Fiscal Adapter */

"use client";

import { useRouter } from "next/navigation";
import { createDraft } from "@/lib/api";
import GeneriqueFormulaire from "@/components/souscription-generique/GeneriqueFormulaire";
import spec from "@/components/souscription-generique/specs/conseil-fiscal.json";

export default function SouscriptionConseilFiscalAdapter({ 
  locale = "fr" as "fr" 
}: { locale?: "fr" | "en" }) {
  const router = useRouter();
  
  const handleSubmit = async (formData: any) => {
    try {
      const draftRes = await createDraft<{ ok?: boolean; draft_id?: number | string; restoration_token?: string }>({
        email: formData.email,
        pack: formData.pack,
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
        localStorage.setItem(`fedpawa_redirect_draft_id`, String(draftRes.draft_id));
        if (draftRes.restoration_token) {
          localStorage.setItem("fedpawa_redirect_token", draftRes.restoration_token);
        }
        router.push(`/souscription-nouveau-flux?draft_token=${draftRes.draft_id}`);
      }
    } catch (error) {
      console.error("Error in conseil-fiscal adapter:", error);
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
