import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import type { Content } from "@/content/types";
import { DesktopIcon, type DesktopIconName } from "./DesktopIcon";

export type AppId = "welcome" | Exclude<DesktopIconName, "start" | "github">;
export type App = { id: AppId; title: string; content: ReactNode };
export type Controls = Content["desktop"] & Pick<Content["ui"], "close" | "language" | "theme">;

export function AppWindow({
  app,
  labels,
  active,
  minimized,
  order,
  onFocus,
  onMinimize,
  onClose,
}: {
  app: App;
  labels: Controls;
  active: boolean;
  minimized: boolean;
  order: number;
  onFocus: () => void;
  onMinimize: () => void;
  onClose: () => void;
}) {
  const [large, setLarge] = useState(false);
  const frame = useRef<HTMLElement>(null);
  const drag = useRef<{
    startX: number;
    startY: number;
    x: number;
    y: number;
    dx: number;
    dy: number;
    roomX: number;
    roomY: number;
  } | null>(null);

  function startDrag(event: PointerEvent<HTMLElement>) {
    if (large || event.button !== 0 || (event.target as Element).closest("button")) return;
    const el = frame.current!;
    const parent = el.offsetParent!;
    const rect = el.getBoundingClientRect();
    const origin = parent.getBoundingClientRect();
    const roomX = parent.clientWidth - el.offsetWidth;
    const roomY = parent.clientHeight - el.offsetHeight;
    if (roomX <= 0 && roomY <= 0) return;
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      x: rect.x - origin.x,
      y: rect.y - origin.y,
      dx: 0,
      dy: 0,
      roomX: Math.max(0, roomX),
      roomY: Math.max(0, roomY),
    };
    el.style.willChange = "translate";
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  // Read geometry only at pointer-down. Translation doesn't reflow the document.
  function move(event: PointerEvent<HTMLElement>) {
    const d = drag.current;
    if (!d || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    d.dx = Math.min(d.roomX - d.x, Math.max(-d.x, event.clientX - d.startX));
    d.dy = Math.min(d.roomY - d.y, Math.max(-d.y, event.clientY - d.startY));
    frame.current!.style.translate = `${d.dx}px ${d.dy}px`;
  }

  function finishDrag() {
    const d = drag.current;
    const el = frame.current;
    if (!d || !el) return;
    // Keep the drop position relative to the available space after resizing.
    if (d.dx && d.roomX) el.style.setProperty("--x", (100 * (d.x + d.dx)) / d.roomX + "%");
    if (d.dy && d.roomY) el.style.setProperty("--y", (100 * (d.y + d.dy)) / d.roomY + "%");
    el.style.translate = "";
    el.style.willChange = "";
    drag.current = null;
  }

  const sizeTitle = large ? labels.restore : labels.maximize;
  return (
    <section
      ref={frame}
      role="dialog"
      aria-label={app.title}
      className={app.id === "welcome" ? "xp-window welcome-window" : "xp-window"}
      hidden={minimized}
      data-large={large}
      data-active={active}
      data-app={app.id}
      style={{ zIndex: order + 2 }}
      onPointerDownCapture={onFocus}
      onFocusCapture={onFocus}
    >
      <div
        className="xp-titlebar"
        onPointerDown={startDrag}
        onPointerMove={move}
        onLostPointerCapture={finishDrag}
        onDoubleClick={(event) => {
          if (!(event.target as Element).closest("button")) setLarge(!large);
        }}
      >
        {app.id === "welcome" ? (
          <span className="buddy" aria-hidden="true" />
        ) : (
          <DesktopIcon name={app.id} />
        )}
        <strong>{app.title}</strong>
        <div className="xp-controls">
          <button
            type="button"
            className="xp-min"
            aria-label={labels.minimize}
            title={labels.minimize}
            onClick={onMinimize}
          />
          <button
            type="button"
            className="xp-max"
            aria-label={sizeTitle}
            title={sizeTitle}
            onClick={() => setLarge(!large)}
          />
          <button
            type="button"
            className="xp-close"
            aria-label={labels.close}
            title={labels.close}
            onClick={onClose}
          />
        </div>
      </div>
      <div tabIndex={0} className="xp-pane">
        {app.content}
      </div>
    </section>
  );
}
