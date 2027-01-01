import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import type { Content } from "@/content/types";
import { DesktopIcon, type DesktopIconName } from "./DesktopIcon";

export type AppId = Exclude<DesktopIconName, "start" | "github">;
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
  const drag = useRef<{ x: number; y: number } | null>(null);

  function startDrag(event: PointerEvent<HTMLElement>) {
    if (large || event.button !== 0 || (event.target as Element).closest("button")) return;
    const rect = frame.current!.getBoundingClientRect();
    const origin = frame.current!.offsetParent!.getBoundingClientRect();
    drag.current = { x: event.clientX - rect.x + origin.x, y: event.clientY - rect.y + origin.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLElement>) {
    if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const el = frame.current!;
    const parent = el.offsetParent!;
    const spaceX = parent.clientWidth - el.offsetWidth;
    const spaceY = parent.clientHeight - el.offsetHeight;
    // Fractions keep a moved window inside the desktop when the viewport changes.
    const percent = (v: number, max: number) => Math.min(1, Math.max(0, v / Math.max(max, 1))) * 100 + "%";
    el.style.setProperty("--x", percent(event.clientX - drag.current.x, spaceX));
    el.style.setProperty("--y", percent(event.clientY - drag.current.y, spaceY));
  }

  const sizeTitle = large ? labels.restore : labels.maximize;
  return (
    <section
      ref={frame}
      role="dialog"
      aria-label={app.title}
      className="xp-window"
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
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onDoubleClick={(event) => {
          if (!(event.target as Element).closest("button")) setLarge(!large);
        }}
      >
        <DesktopIcon name={app.id} />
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
