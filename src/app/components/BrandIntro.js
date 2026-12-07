"use client";

import { useEffect, useState } from "react";

export default function BrandIntro() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const storageKey = "niagara-black-limo-intro-shown";
    if (window.sessionStorage.getItem(storageKey)) return;
    window.sessionStorage.setItem(storageKey, "true");

    const showFrame = window.requestAnimationFrame(() => setVisible(true));
    const leaveTimer = window.setTimeout(() => setLeaving(true), 1800);
    const removeTimer = window.setTimeout(() => setVisible(false), 2400);

    return () => {
      window.cancelAnimationFrame(showFrame);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`brand-intro${leaving ? " brand-intro-leaving" : ""}`}
      aria-hidden="true"
    >
      <span className="brand-intro-name">Niagara Black Limo</span>
    </div>
  );
}
