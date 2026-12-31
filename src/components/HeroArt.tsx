"use client";

import { useRef } from "react";
import { CrosshairOverlay, HeroIllustration } from "@/components/Illustrations";

/** A drafting crosshair that follows the pointer inside the hero illustration. */
export function HeroArt() {
  const frame = useRef<HTMLDivElement>(null);
  const coords = useRef<HTMLSpanElement>(null);

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const el = frame.current;
    if (!el) return;
    el.style.setProperty("--draft-x", `${(x * 100).toFixed(2)}%`);
    el.style.setProperty("--draft-y", `${(y * 100).toFixed(2)}%`);
    if (coords.current) {
      coords.current.textContent = `X ${String(Math.round(x * 999)).padStart(3, "0")} / Y ${String(Math.round(y * 999)).padStart(3, "0")}`;
    }
  }

  function reset() {
    const el = frame.current;
    if (!el) return;
    el.style.setProperty("--draft-x", "58%");
    el.style.setProperty("--draft-y", "44%");
    if (coords.current) coords.current.textContent = "X 0580 / Y 0440";
  }

  return (
    <div
      ref={frame}
      className="hero-art"
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <HeroIllustration />
      <div className="drafting-overlay" aria-hidden="true">
        <span className="draft-crosshair">
          <CrosshairOverlay />
        </span>
        <span className="draft-x" />
        <span className="draft-y" />
        <span className="draft-tag">DRAFT / REF</span>
        <span className="draft-coords" ref={coords}>X 0580 / Y 0440</span>
        <i className="draft-corner draft-corner--tl" />
        <i className="draft-corner draft-corner--tr" />
        <i className="draft-corner draft-corner--bl" />
        <i className="draft-corner draft-corner--br" />
      </div>
    </div>
  );
}
