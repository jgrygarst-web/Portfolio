"use client";

import { useEffect, useRef, useState } from "react";
import { DesktopIcon, type DesktopIconName } from "./DesktopIcon";
import type { NavItem } from "@/content/types";

const icons: Record<string, DesktopIconName> = {
  "#about": "about",
  "#projects": "projects",
  "#client-web": "clients",
  "#competitions": "competitions",
  "#skills": "skills",
};

export function Navigation({ links, label, close }: { links: NavItem[]; label: string; close: string }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav ref={menu} className="nav" aria-label={label}>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-label={open ? close : label}
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <div id="nav-links" className="nav-links" data-open={open}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            <DesktopIcon name={icons[href]} />
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
