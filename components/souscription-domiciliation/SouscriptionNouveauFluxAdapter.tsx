/* FEDPAWA — Domiciliation Adapter
 * Lightweight adapter that formats payload and redirects to /souscription-nouveau-flux
 * Per Niveau 1 audit: transform GeneriqueFormulaire + specific forms into adapters
 * that redirect directly to the unified flux with draft_token
 */

"use client";

import { useRouter } from "next/navigation";
import { createDraft } from "@/lib/api";
import GeneriqueFormulaire from "@/components/souscription-generique/GeneriqueFormulaire";

type DomiciliationSpec = {
  endpoint: string;
  priceFixedFCFA: number | null;
  priceLabel: string;
  // ... other spec fields
};

export default function SouscriptionDomiciliationAdapter({ 
  locale = "fr" as "fr" 
}: { locale?: "fr" | "en" }) {
  const router = useRouter();
  
  const handleSubmit = async (formData: any) => {
    try {
      // Create draft via backend API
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
        // Store draft_id in localStorage for session persistence
        localStorage.setItem("fedpawa_redirect_draft_id", String(draftRes.draft_id));
        
        if (draftRes.restoration_token) {
          localStorage.setItem("fedpawa_redirect_token", draftRes.restoration_token);
        }
        
        // Redirect to the unified subscription flux
        router.push(`/souscription-nouveau-flux?draft_token=${draftRes.draft_id}`);
      } else {
        console.error("Failed to create draft:", draftRes);
      }
    } catch (error) {
      console.error("Error in domiciliation adapter:", error);
    }
  };

  return (
    <GeneriqueFormulaire
      locale={locale}
      spec={{ endpoint: "/api/v1/souscription" } as unknown as import("@/components/souscription-generique/GeneriqueFormulaire").FormSpec}
      onSubmit={handleSubmit}
    />
  );
}
