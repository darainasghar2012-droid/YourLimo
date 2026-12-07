"use client";

import { useEffect, useRef, useState } from "react";

export default function MovingLimo() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      aria-hidden="true"
      className="relative w-full h-32 md:h-48 luxury-panel overflow-hidden border-y border-border"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent" />
      <div className={`limo-track${isVisible ? " is-visible" : ""}`}>
        <svg width="180" height="60" viewBox="0 0 180 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="28" width="160" height="18" rx="4" fill="var(--gold)" />
          <path d="M30 28 L45 12 L120 12 L140 28 Z" fill="var(--gold)" stroke="var(--brand-gold)" strokeWidth="1" />
          <path d="M48 15 L60 27 H45 Z" fill="var(--gold-light)" stroke="var(--brand-gold)" strokeWidth="0.5" />
          <path d="M63 15 L100 15 L108 27 H63 Z" fill="var(--gold-light)" stroke="var(--brand-gold)" strokeWidth="0.5" />
          <path d="M111 15 L118 27 H105 Z" fill="var(--gold-light)" stroke="var(--brand-gold)" strokeWidth="0.5" />
          <rect x="10" y="24" width="160" height="4" fill="var(--brand-cream)" opacity="0.5" />
          <circle cx="40" cy="48" r="10" fill="var(--brand-dark)" stroke="var(--brand-gold)" strokeWidth="2" />
          <circle cx="40" cy="48" r="4" fill="var(--brand-gold)" />
          <circle cx="140" cy="48" r="10" fill="var(--brand-dark)" stroke="var(--brand-gold)" strokeWidth="2" />
          <circle cx="140" cy="48" r="4" fill="var(--brand-gold)" />
          <rect x="10" y="44" width="4" height="2" fill="var(--brand-cream)" opacity="0.6" />
          <rect x="166" y="44" width="4" height="2" fill="var(--brand-cream)" opacity="0.6" />
          <circle cx="168" cy="34" r="3" fill="var(--brand-gold)" />
          <circle cx="12" cy="34" r="2.5" fill="var(--warm-taupe)" opacity="0.8" />
        </svg>
      </div>

      <style>{`
        .limo-track {
          position: absolute;
          top: 50%;
          left: 0;
          transform: translate3d(-200px, -50%, 0);
          will-change: transform;
        }
        .limo-track.is-visible {
          animation: driveAcross 12s linear infinite;
        }
        @keyframes driveAcross {
          0% { transform: translate3d(-200px, -50%, 0); opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { transform: translate3d(calc(100vw + 200px), -50%, 0); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .limo-track {
            left: 50%;
            transform: translate3d(-50%, -50%, 0);
            will-change: auto;
          }
          .limo-track.is-visible {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}