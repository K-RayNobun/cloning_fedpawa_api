"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./icons";

interface Service {
  slug: string;
  icon: string;
  name: string;
  card: string;
  inclus: string[];
  delai: string;
  prix: string;
  parcours: [string, string][] | null;
}

interface ServicesExplorerProps {
  services: Service[];
  labels: {
    detailTitle: string;
    tabs: { presentation: string; inclus: string; delai: string; prix: string };
    howTitle: string;
    howText: string;
    howFor: string;
    parcoursTodo: string;
  };
  parcoursTodo: string;
}

export default function ServicesExplorer({ services, labels, parcoursTodo }: ServicesExplorerProps) {
  const [active, setActive] = useState(services[0].slug);
  const [tab, setTab] = useState("presentation");
  const service = services.find((s) => s.slug === active) ?? services[0];

  const select = (slug: string) => {
    setActive(slug);
    setTab("presentation");
  };

  const tabs = ["presentation", "inclus", "delai", "prix"];

  return (
    <>
      {/* B2 — grille de services */}
      <div className="services-grid" id="grille">
        {services.map((s) => (
          <button
            key={s.slug}
            type="button"
            id={s.slug}
            className={`service-card ${s.slug === active ? "active" : ""}`}
            onClick={() => select(s.slug)}
            aria-pressed={s.slug === active}
          >
            <span className="service-card-icon">
              <Icon name={s.icon} size={26} />
            </span>
            <span className="service-card-name">{s.name}</span>
            <span className="service-card-go" aria-hidden="true">→</span>
          </button>
        ))}
      </div>

      {/* B3 — fiche du service actif avec onglets */}
      <div className="service-detail" aria-live="polite">
        <div className="service-detail-head">
          <span className="service-detail-icon">
            <Icon name={service.icon} size={30} />
          </span>
          <h3>{service.name}</h3>
          <ul className="service-tabs" role="tablist" aria-label={labels.detailTitle}>
            {tabs.map((key) => (
              <li key={key} role="presentation">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  aria-controls="service-tab-panel"
                  className={`tab-btn ${tab === key ? "active" : ""}`}
                  onClick={() => setTab(key)}
                >
                  {labels.tabs[key as keyof typeof labels.tabs]}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="service-tab-panel" id="service-tab-panel" role="tabpanel" key={tab}>
          {tab === "presentation" && <p className="service-tab-text">{service.card}</p>}
          {tab === "inclus" && (
            <ul className="check-list">
              {service.inclus.map((item, i) => (
                <li key={i}>
                  <Icon name="check" size={15} /> {item}
                </li>
              ))}
            </ul>
          )}
          {tab === "delai" && <p className="service-tab-value">{service.delai}</p>}
          {tab === "prix" && <p className="service-tab-value">{service.prix}</p>}
        </div>
      </div>

      {/* B5 — parcours « comment ça marche » */}
      <div className="parcours-section">
        <div className="section-header">
          <span className="section-kicker">B5</span>
          <h2>{labels.howTitle}</h2>
          <p>{labels.howText}</p>
        </div>
        <div className="parcours-box">
          <h4 className="parcours-title">
            <Icon name="steps" size={18} /> {labels.howFor} « {service.name} »
          </h4>
          {service.parcours ? (
            <ol className="stepper">
              {service.parcours.map((step: [string, string], i: number) => (
                <li key={i}>
                  <span className="stepper-dot" aria-hidden="true">{i + 1}</span>
                  <div>
                    <strong>{step[0]}</strong>
                    <p>{step[1]}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="todo-note">{parcoursTodo}</p>
          )}
        </div>
      </div>
    </>
  );
}