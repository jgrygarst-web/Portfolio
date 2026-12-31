"use client";

import { MoonIcon, SunIcon } from "@/components/icons";

export function ThemeToggle({ label }: { label: string }) {
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the preference lasts until reload.
    }
  }

  return (
    <button type="button" onClick={toggleTheme} aria-label={label} title={label} className="control-button">
      <SunIcon className="control-icon control-icon--sun" />
      <MoonIcon className="control-icon control-icon--moon" />
    </button>
  );
}
