"use client";

import { PiMoonStars, PiSunHorizon } from "react-icons/pi";

// The current theme lives on <html data-theme>, so CSS decides which label shows
// and nothing here depends on render-time state.
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice just lasts for this visit.
    }
  };

  return (
    <button type="button" className="theme" onClick={toggle}>
      <span className="to-night"><PiMoonStars aria-hidden="true" /> Night view</span>
      <span className="to-day"><PiSunHorizon aria-hidden="true" /> Day view</span>
    </button>
  );
}
