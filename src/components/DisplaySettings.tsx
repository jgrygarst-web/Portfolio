"use client";

import { useRef } from "react";
import type { Content } from "@/content/types";

type DisplayLabels = Content["desktop"]["screen"];

export function DisplayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 20h4v-3h8v3h4v2H4Z" fill="#bac4d6" stroke="#1b314f" />
      <rect x="1" y="2" width="22" height="16" rx="2.5" fill="#e1e6e9" stroke="#142549" />
      <path d="M2 4H21V16H2" fill="#8496ac" stroke="#fff" />
      <rect x="4" y="5" width="16" height="10" rx="1" fill="#0c3f8d" />
      <path d="M5 6h3v8H5z" fill="#ff5156" />
      <path d="M8 6h3v8H8z" fill="#ffd550" />
      <path d="M11 6h3v8h-3z" fill="#62ee42" />
      <path d="M14 6h3v8h-3z" fill="#22eaff" />
      <path d="M17 6h2v8h-2z" fill="#475aff" />
      <path d="M5 6H19L5 11Z" fill="#fff" opacity=".38" />
    </svg>
  );
}

export function DisplaySettings({ labels, close }: { labels: DisplayLabels; close: string }) {
  const slider = useRef<HTMLInputElement>(null);
  const lines = useRef<HTMLInputElement>(null);

  function apply(reset = false) {
    const root = document.documentElement;
    if (reset) {
      root.style.removeProperty("--crt-level");
      root.classList.remove("no-lines");
      readSettings();
    } else {
      root.style.setProperty("--crt-level", slider.current!.value);
      root.classList.toggle("no-lines", !lines.current!.checked);
    }
    slider.current!.disabled = !lines.current!.checked;
    try {
      localStorage.setItem("crt-level", slider.current!.value);
      localStorage.setItem("crt-scanlines", lines.current!.checked ? "on" : "off");
    } catch {
      // The current page still reflects the choice if storage is unavailable.
    }
  }

  function readSettings() {
    const root = document.documentElement;
    slider.current!.value = getComputedStyle(root).getPropertyValue("--crt-level").trim();
    lines.current!.checked = !root.classList.contains("no-lines");
    slider.current!.disabled = !lines.current!.checked;
  }

  return (
    <div
      id="display-properties"
      popover="auto"
      className="display-properties"
      role="dialog"
      aria-label={labels.title}
      onToggle={(event) => {
        if (event.newState === "open") readSettings();
      }}
    >
      <div className="xp-titlebar">
        <DisplayIcon />
        <strong>{labels.title}</strong>
        <div className="xp-controls">
          <button
            type="button"
            className="xp-close"
            aria-label={close}
            title={close}
            popoverTarget="display-properties"
            popoverTargetAction="hide"
          />
        </div>
      </div>
      <div className="display-body">
        <label className="display-scale">
          {labels.intensity}
          <input ref={slider} type="range" min="0" max="100" step="5" onChange={() => apply()} />
        </label>
        <label className="display-lines">
          <input ref={lines} type="checkbox" onChange={() => apply()} />
          {labels.lines}
        </label>
        <div className="display-buttons">
          <button type="button" onClick={() => apply(true)}>
            {labels.reset}
          </button>
          <button type="button" popoverTarget="display-properties" popoverTargetAction="hide">
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
