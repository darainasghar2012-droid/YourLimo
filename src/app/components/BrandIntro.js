"use client";

import { useEffect, useState } from "react";

export default function BrandIntro() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const storageKey = "niagara-black-limo-intro-shown";
    if (window.sessionStorage.getItem(storageKey)) {
      const hideFrame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(hideFrame);
    }

    window.sessionStorage.setItem(storageKey, "true");

    const leaveTimer = window.setTimeout(() => setLeaving(true), 1800);
    const removeTimer = window.setTimeout(() => setVisible(false), 2400);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`brand-intro${leaving ? " brand-intro-leaving" : ""}`}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <span className="brand-intro-name">Niagara Black Limo</span>
    </div>
  );
}
