"use client";

import { Icon } from "./icons";

interface ObstaclePairsProps {
  pairs: [string, string][];
  labels?: { obstacle: string; reponse: string };
}

export function ObstaclePairs({ pairs, labels = { obstacle: "Obstacle typique", reponse: "Réponse FEDPAWA" } }: ObstaclePairsProps) {
  return (
    <div className="obstacle-list">
      {pairs.map(([obstacle, reponse], i) => (
        <div className="obstacle-row" key={i}>
          <div className="obstacle-card">
            <span className="obstacle-label">{labels.obstacle}</span>
            <p>{obstacle}</p>
          </div>
          <div className="obstacle-arrow" aria-hidden="true">
            <Icon name="arrow" size={20} />
          </div>
          <div className="obstacle-card reponse">
            <span className="obstacle-label">{labels.reponse}</span>
            <p>{reponse}</p>
          </div>
        </div>
      ))}
    </div>
  );
}