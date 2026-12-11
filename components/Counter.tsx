"use client";

import { useEffect, useRef, useState } from "react";

// Compteur animé : IntersectionObserver + requestAnimationFrame,
// désactivé si prefers-reduced-motion (géré en CSS).
export default function Counter({ value, label, note, duration = 1600 }: { value: string | null; label: string; note?: string; duration?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Détection intersection
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setIsVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // Animation du compteur
  useEffect(() => {
    if (!isVisible || hasAnimated || value === null) return;
    setHasAnimated(true);

    const target = parseInt(value.replace(/\D/g, ""), 10);
    if (isNaN(target)) return;

    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(target * eased));
      if (progress < 1) requestAnimationFrame(animate);
      else setCount(target);
    };
    requestAnimationFrame(animate);
  }, [isVisible, hasAnimated, value, duration]);

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-item-value">
        {value === null ? (
          <span className="stat-dash">—</span>
        ) : (
          <>
            {count.toLocaleString()}
            {value.includes("+") && <span>+</span>}
            {value.includes("%") && <span>%</span>}
          </>
        )}
        {value === null && note && <small className="stat-note">{note}</small>}
      </span>
      <span>{label}</span>
      {value === null && note && <small className="stat-note">{note}</small>}
    </div>
  );
}