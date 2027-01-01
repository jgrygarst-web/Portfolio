import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Keep the zoom tied to native scrolling, including touch, keys and the scrollbar. */
export function useDesktopScroll() {
  const intro = useRef<HTMLDivElement>(null);
  const desktop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cover = intro.current!;
    const desk = desktop.current!;
    const computer = cover.querySelector<HTMLElement>(".computer")!;
    const machine = cover.querySelector<HTMLElement>(".machine")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let overflow = 0;
    let end = 0;
    let previous = window.scrollY;
    let goingDown = true;
    let timer = 0;
    let raf = 0;
    let entered = false;

    function frame() {
      raf = 0;
      const progress = clamp((window.scrollY - overflow) / Math.max(1, end - overflow));
      const p = reduced.matches ? Math.round(progress) : progress;
      const ready = p >= 0.998;
      if (ready !== entered || !desk.hasAttribute("data-ready")) {
        cover.inert = ready;
        desk.inert = !ready;
        desk.dataset.ready = String(ready);
        cover.style.visibility = ready ? "hidden" : "";
      }
      if (ready !== entered) {
        entered = ready;
        if (ready) {
          const pane = desk.querySelector<HTMLElement>('[data-active="true"] .xp-pane');
          pane?.focus({ preventScroll: true });
        }
        if (ready && ["", "#top", "#obsah"].includes(location.hash)) {
          const current = desk.querySelector<HTMLElement>('[data-active="true"] .app-content');
          history.replaceState(history.state, "", "#" + (current?.id ?? "desktop"));
        }
        if (!ready) {
          history.replaceState(history.state, "", location.pathname + location.search);
        }
      }
      cover.style.setProperty("--fade", String(1 - clamp(p * 3.5)));
      if (p === 0 || ready) {
        machine.style.transform = "";
        machine.style.willChange = "";
        desk.style.cssText = "";
        return;
      }

      // Screen centre, projected size and skew from the orthographic Blender camera.
      machine.style.willChange = "transform";
      const bounds = computer.getBoundingClientRect();
      const cx = bounds.left + bounds.width * 0.469;
      const cy = bounds.top + bounds.height * 0.403;
      const width = document.documentElement.clientWidth;
      const height = window.innerHeight;
      const fromX = (bounds.width * 0.284) / width;
      const fromY = (bounds.height * 0.26) / height;
      const zoom = Math.pow(1.08 / Math.min(fromX, fromY), p);
      const shift = 1 - (1 - p) ** 3;
      const x = (width / 2 - cx) * shift;
      const y = (height / 2 - cy) * shift;
      const flatten = clamp((p - 0.48) / 0.52);
      const slope = 0.178 * (1 - flatten);
      machine.style.transform = `translate(${x}px,${y}px) skewY(${Math.atan(slope - 0.178)}rad) scale(${zoom})`;
      const scaleX = fromX * zoom * (1 - flatten) + flatten;
      const scaleY = fromY * zoom * (1 - flatten) + flatten;
      desk.style.transform = `translate(${cx + x - width / 2}px,${cy + y - height / 2}px) skewY(${Math.atan(slope)}rad) scale(${scaleX},${scaleY})`;
      desk.style.borderRadius = `${12 * (1 - flatten)}%`;
      desk.style.opacity = String(clamp((p - 0.17) * 5));
      desk.style.visibility = p > 0.16 ? "visible" : "hidden";
    }

    function measure() {
      overflow = Math.max(0, cover.offsetHeight - window.innerHeight);
      cover.style.top = -overflow + "px";
      end = document.documentElement.scrollHeight - window.innerHeight;
      if (entered && Math.abs(window.scrollY - previous) < 3) {
        window.scrollTo({ top: end, behavior: "instant" });
      }
      frame();
    }

    function onScroll() {
      const current = window.scrollY;
      if (Math.abs(current - previous) > 1) goingDown = current > previous;
      previous = current;
      if (!raf) raf = requestAnimationFrame(frame);
      window.clearTimeout(timer);
      // A short wheel gesture should never leave the visitor halfway inside the bezel.
      if (current > overflow + 1 && current < end - 1) {
        timer = window.setTimeout(() => {
          window.scrollTo({ top: goingDown ? end : 0, behavior: "auto" });
        }, 155);
      }
    }

    const observer = new ResizeObserver(measure);
    observer.observe(cover);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);
  return { intro, desktop };
}
