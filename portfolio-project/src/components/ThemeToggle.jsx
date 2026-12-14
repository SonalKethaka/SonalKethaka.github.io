"use client";

import { PiMoonStars, PiSunHorizon } from "react-icons/pi";

// The current theme lives on <html data-theme>, so CSS decides which label shows
// and nothing here depends on render-time state.
export default function ThemeToggle() {
  const toggle = (event) => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
    };

    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const box = event.currentTarget.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(apply).ready.then(
        () => root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
        () => {}, // Skipped, for example by a second click. The theme still changes.
      );
    } else {
      apply();
    }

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
