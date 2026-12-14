"use client";

import { PiMoon, PiSun } from "react-icons/pi";

// The theme lives on <html data-theme>, and CSS shows the matching label.
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice lasts for this visit only.
    }
  };

  return (
    <button type="button" className="theme" onClick={toggle}>
      <span className="to-night"><PiMoon aria-hidden="true" /> Dark mode</span>
      <span className="to-day"><PiSun aria-hidden="true" /> Light mode</span>
    </button>
  );
}
