"use client";

import { useCallback, useEffect, useState } from "react";
import { apiAuthPost, apiAuthPostForm } from "@/lib/auth";
import { isEmailNonVerifieError } from "@/lib/verification";
import { useEmailVerification } from "@/components/verification/EmailVerificationProvider";

type FieldType = "text" | "number" | "email" | "tel" | "textarea" | "select" | "date" | "checkbox" | "file";

interface FieldSpec {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  pattern?: string;
  options?: string[];
  errorRequired?: string;
  errorPattern?: string;
  rows?: number;
  default?: string;
  accept?: string;
}

interface FileDropzoneSpec {
  id: string;
  title: string;
  hint: string;
  accept: string;
  required?: boolean;
}

interface CheckboxSpec {
  name: string;
  label: string;
  required?: boolean;
  errorRequired?: string;
}

interface StepSpec {
  id: number;
  title: string;
  description?: string;
  fields?: FieldSpec[];
  files?: FileDropzoneSpec[];
  checkboxes?: CheckboxSpec[];
}

interface FormSpec {
  serviceId: string;
  serviceName: string;
  endpoint: string;
  totalSteps: number;
  formTitle: string;
  steps: StepSpec[];
  checkboxes?: CheckboxSpec[];
  localStorageKey: string;
  successMessage: string;
  successLink: string;
}

interface ErrorEntry {
  step: number;
  title: string;
  message: string;
  type: "validation" | "upload" | "api" | "exception";
}

export function FormulaireVarianteA({ spec }: { spec: FormSpec }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<any>({});
  const [formFiles, setFormFiles] = useState<Record<string, File>>({});
  const [formCheckboxes, setFormCheckboxes] = useState<Record<string, boolean>>({});
  const [allErrors, setAllErrors] = useState<ErrorEntry[]>([]);
  const [debugOpen, setDebugOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { gateOpen, requestGate } = useEmailVerification();
  const [verifStatus, setVerifStatus] = useState<"anonymous" | "unverified" | "verified">("anonymous");

  useEffect(() => {
    const defaults: any = {};
    spec.steps.forEach((s) => {
      s.fields?.forEach((f) => {
        if (f.default !== undefined) defaults[f.name] = f.default;
      });
      s.checkboxes?.forEach((c) => {
        defaults[c.name] = false;
      });
    });
    setFormData(defaults);
    setFormCheckboxes(Object.fromEntries(spec.checkboxes?.map((c) => [c.name, false]) || []));
  }, [spec]);

  const validateAllSteps = useCallback((): string[] => {
    const errs: string[] = [];
    spec.steps.forEach((s) => {
      s.fields?.forEach((f) => {
        if (!f.required) return;
        const val = formData[f.name];
        if (val === undefined || val === null || val === "") {
          errs.push(`Étape ${s.id} — ${f.label} : ${f.errorRequired || "Ce champ est requis"}`);
        } else if (f.pattern && typeof val === "string" && !new RegExp(f.pattern).test(val)) {
          errs.push(`Étape ${s.id} — ${f.label} : ${f.errorPattern || "Format invalide"}`);
        }
      });
      s.files?.forEach((f) => {
        if (f.required && !(formFiles[f.id] instanceof File)) {
          errs.push(`Étape ${s.id} — ${f.title} : Fichier requis`);
        }
      });
    });
    spec.checkboxes?.forEach((c) => {
      if (c.required && !formCheckboxes[c.name]) {
        errs.push(`Étape ${spec.steps.length} — ${c.label} : ${c.errorRequired || "Ce champ est requis"}`);
      }
    });
    return errs;
  }, [formData, formFiles, formCheckboxes, spec]);

  const uploadAllFiles = useCallback(async (): Promise<Record<string, string>> => {
    const uploaded: Record<string, string> = {};
    const uploadErrors: ErrorEntry[] = [];

    for (const step of spec.steps) {
      for (const fileSpec of step.files || []) {
        const file = formFiles[fileSpec.id];
        if (!file) continue;
        const formData = new FormData();
        formData.append("file", file);
        formData.append("field_id", fileSpec.id);
        try {
          const res = await apiAuthPostForm<any>("/api/v1/souscription/upload", formData);
          if (res.ok && res.path) {
            uploaded[fileSpec.id] = res.path;
          } else {
            uploadErrors.push({
              step: step.id,
              title: `Upload — ${fileSpec.title}`,
              message: res.message || "Erreur upload",
              type: "upload",
            });
          }
        } catch (err: any) {
          uploadErrors.push({
            step: step.id,
            title: `Upload — ${fileSpec.title}`,
            message: err?.message || "Erreur réseau upload",
            type: "upload",
          });
        }
      }
    }

    if (uploadErrors.length) {
      setAllErrors((prev) => [...prev, ...uploadErrors]);
    }
    return uploaded;
  }, [formFiles, spec]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setAllErrors([]);

    // 1. Valider TOUTES les étapes
    const validationErrs = validateAllSteps();
    if (validationErrs.length) {
      setAllErrors((prev: { step: number; title: string; message: string; type: "validation" | "upload" | "api" | "exception" }[]) => [
        ...prev,
        ...validationErrs.map((m, i) => ({
          step: Math.floor(i / 2) + 1,
          title: `Validation — Étape ${Math.floor(i / 2) + 1}`,
          message: m,
          type: "validation" as const,
        })),
      ]);
    }

    // 2. Vérifier email non vérifié
    if (verifStatus === "unverified") {
      setAllErrors((prev) => [
        ...prev,
        {
          step: spec.steps.length,
          title: "Email non vérifié",
          message: "Votre email n'est pas encore vérifié.",
          type: "exception",
        },
      ]);
      requestGate();
      setSubmitting(false);
      setDebugOpen(true);
      return;
    }

    // 3. Upload de tous les fichiers
    const uploadedFiles = await uploadAllFiles();

    // 4. Construire le payload
    const payload: any = { ...formData };
    delete payload.files;
    delete payload.options;
    Object.assign(payload, uploadedFiles);

    // 5. Envoyer à l'API
    try {
      const res = await apiAuthPost<any>(spec.endpoint, payload);
      if (res.ok || res.status === "payment_pending") {
        localStorage.removeItem(spec.localStorageKey);
        alert(spec.successMessage);
        window.location.href = spec.successLink;
      } else {
        setAllErrors((prev) => [
          ...prev,
          {
            step: spec.steps.length,
            title: "API — Réponse erreur",
            message: "Endpoint: " + spec.endpoint + "\nStatut: " + res.status + "\nMessage: " + res.message + "\nErreur: " + res.error + "\nRéponse brute: " + JSON.stringify(res),
            type: "api",
          },
        ]);
        setDebugOpen(true);
      }
    } catch (err: any) {
      setAllErrors((prev) => [
        ...prev,
        {
          step: spec.steps.length,
          title: "Exception — Réseau/API",
          message: "Message: " + (err?.message || "aucun") + "\nStatut: " + (err?.status || "aucun") + "\nDétail: " + JSON.stringify(err),
          type: "exception",
        },
      ]);
      setDebugOpen(true);
    }

    setSubmitting(false);
  }, [formData, formFiles, spec, validateAllSteps, uploadAllFiles, verifStatus, requestGate]);

  const currentStepSpec = spec.steps.find((s) => s.id === currentStep);

  return (
    <div className="max-w-2xl mx-auto p-6 font-sans">
      <h1 className="text-xl font-bold text-gray-800 mb-2">{spec.formTitle}</h1>
      <p className="text-gray-600 mb-6">{currentStepSpec?.description || ""}</p>

      {/* Stepper */}
      <div className="flex gap-2 mb-8">
        {spec.steps.map((s) => (
          <div
            key={s.id}
            className={`flex-1 p-3 rounded text-sm font-semibold text-center ${currentStep >= s.id ? "bg-yellow-300 text-gray-800" : "bg-gray-200 text-gray-500"}`}
            onClick={() => setCurrentStep(s.id)}
          >
            Étape {s.id}
          </div>
        ))}
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {currentStepSpec?.fields?.map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-800">{f.label}{f.required ? " *" : ""}</label>
            {f.type === "textarea" ? (
              <textarea
                value={formData[f.name] || ""}
                onChange={(e) => setFormData({ ...formData, [f.name]: e.target.value })}
                rows={f.rows || 3} placeholder={f.placeholder}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            ) : f.type === "select" ? (
              <select
                value={formData[f.name] || ""}
                onChange={(e) => setFormData({ ...formData, [f.name]: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">{f.placeholder}</option>
                {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === "checkbox" ? (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData[f.name] === true}
                  onChange={(e) => setFormData({ ...formData, [f.name]: e.target.checked })}
                />
                <span>{f.label}</span>
              </label>
            ) : (
              <input
                type={f.type}
                value={formData[f.name] || ""}
                onChange={(e) => setFormData({ ...formData, [f.name]: e.target.value })}
                placeholder={f.placeholder}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            )}
          </div>
        ))}

        {currentStepSpec?.files?.map((fs) => (
          <div key={fs.id} className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-800">{fs.title}{fs.required ? " *" : ""}</label>
            <input
              type="file"
              accept={fs.accept}
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  setFormFiles({ ...formFiles, [fs.id]: e.target.files![0] });
                }
              }}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
            <p className="text-xs text-gray-600">{fs.hint}</p>
          </div>
        ))}

        {spec.checkboxes?.map((c) => (
          <div key={c.name} className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              checked={formCheckboxes[c.name]}
              onChange={(e) => setFormCheckboxes({ ...formCheckboxes, [c.name]: e.target.checked })}
            />
            <label className="cursor-pointer">{c.label}{c.required ? " *" : ""}</label>
          </div>
        ))}

        <div className="mt-8 flex gap-4 justify-end">
          {currentStep < spec.steps.length ? (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setCurrentStep(currentStep + 1)}
            >
              Suivant
            </button>
          ) : (
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Envoi en cours..." : "Procéder"}
            </button>
          )}
        </div>
      </form>

      {/* Dialog de debug — cumule TOUTES les erreurs */}
      {debugOpen && allErrors.length > 0 && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-gray-200">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800">Erreurs détectées ({allErrors.length})</h3>
              <button
                type="button"
                className="text-xl text-gray-500 hover:text-gray-700"
                onClick={() => setDebugOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="overflow-y-auto flex-1 p-0">
              {allErrors.map((err, i) => (
                <div key={i} className="p-4 border-b border-gray-100">
                  <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${err.type === "exception" ? "text-red-600" : err.type === "api" ? "text-orange-600" : "text-blue-600"}`}>
                    {err.title}
                  </div>
                  <pre className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap break-all m-0">{err.message}</pre>
                </div>
              ))}
            </div>
            <div className="p-4 border-t flex gap-4 justify-end">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  navigator.clipboard.writeText(allErrors.map(e => e.title + "\n" + e.message).join("\n\n---\n\n"));
                  setAllErrors([]);
                }}
              >
                Copier tout
              </button>
              <button type="button" className="btn btn-primary" onClick={() => setDebugOpen(false)}>
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
