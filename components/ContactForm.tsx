"use client";

import { useState } from "react";
import { Icon } from "./icons";

interface ContactFormProps {
  t: {
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  compact?: boolean;
}

export default function ContactForm({ t, compact = false }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const style = compact ? { maxWidth: "400px" } : {};

  return (
    <form className="contact-form" onSubmit={handleSubmit} style={style}>
      <div className="form-row single">
        <div className="form-group">
          <label>{t.name}</label>
          <input
            type="text"
            className="form-control"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={status === "sending"}
          />
        </div>
      </div>
      <div className="form-row single">
        <div className="form-group">
          <label>{t.email}</label>
          <input
            type="email"
            className="form-control"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            disabled={status === "sending"}
          />
        </div>
      </div>
      <div className="form-row single">
        <div className="form-group full">
          <label>{t.message}</label>
          <textarea
            className="form-control"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={4}
            required
            disabled={status === "sending"}
          />
        </div>
      </div>
      {status === "success" && (
        <div className="form-success">
          <div className="form-success-icon">
            <Icon name="check" size={24} />
          </div>
          <strong>{t.success}</strong>
        </div>
      )}
      {status === "error" && (
        <div className="form-feedback error">{t.error}</div>
      )}
      <div className="contact-form-foot">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.send}
        </button>
        <span className="form-promise">{compact ? "" : "Vos données ne sont pas revendues ni partagées."}</span>
      </div>
    </form>
  );
}