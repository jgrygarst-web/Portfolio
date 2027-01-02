"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import type { Locale } from "@/content/types";
import { AppWindow, type App, type AppId, type Controls } from "./AppWindow";
import { DesktopIcon } from "./DesktopIcon";
import { DisplayIcon, DisplaySettings } from "./DisplaySettings";
import { LocalTime } from "./LocalTime";
import { ThemeToggle } from "./ThemeToggle";
import { Arrow, ArrowUpRight } from "./icons";

const targets: Record<string, AppId> = {
  top: "welcome",
  projects: "projects",
  "client-web": "clients",
  competitions: "competitions",
  highlight: "competitions",
  record: "competitions",
  about: "about",
  experience: "about",
  education: "about",
  skills: "skills",
  certifications: "skills",
  contact: "contact",
};

function fragment(id?: AppId) {
  if (id === "welcome") return "";
  return "#" + (id === "clients" ? "client-web" : (id ?? "desktop"));
}

type WindowState = { id: AppId; minimized: boolean };

export function Desktop({
  apps,
  labels,
  locale,
  name,
  github,
}: {
  apps: App[];
  labels: Controls;
  locale: Locale;
  name: string;
  github: string;
}) {
  const [stack, setStack] = useState<WindowState[]>([{ id: "welcome", minimized: false }]);
  const [menu, setMenu] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const active = stack.findLast((win) => !win.minimized)?.id;
  const welcome = active === "welcome";

  const openApp = useCallback((id: AppId) => {
    setMenu(false);
    setStack((current) => [
      ...current.filter((win) => win.id !== id && win.id !== "welcome"),
      { id, minimized: false },
    ]);
  }, []);

  const showDesktop = useCallback(() => {
    setMenu(false);
    setStack((current) =>
      current.filter((win) => win.id !== "welcome").map((win) => ({ ...win, minimized: true })),
    );
  }, []);

  function hideApp(id: AppId, close = false) {
    setStack((current) =>
      close
        ? current.filter((win) => win.id !== id)
        : current.map((win) => (win.id === id ? { ...win, minimized: true } : win)),
    );
  }

  function navigate(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    const href = (event.target as Element).closest("a")?.getAttribute("href");
    if (!href?.startsWith("#")) return;
    const key = href.slice(1);
    if (key === "desktop") showDesktop();
    else if (Object.hasOwn(targets, key)) openApp(targets[key]);
    else return;
    event.preventDefault();
  }

  // Read deep links once on load and on explicit URL changes. No scroll track.
  useEffect(() => {
    function followLink() {
      const key = location.hash.slice(1);
      if (key === "desktop") showDesktop();
      else if (!key) openApp("welcome");
      else if (Object.hasOwn(targets, key)) {
        const id = targets[key];
        openApp(id);
        if (key !== id && key !== "client-web") {
          requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView({ block: "start" }));
        }
      }
    }
    const initial = requestAnimationFrame(followLink);
    window.addEventListener("hashchange", followLink);
    return () => {
      cancelAnimationFrame(initial);
      window.removeEventListener("hashchange", followLink);
    };
  }, [openApp, showDesktop]);

  const previous = useRef<AppId | undefined>("welcome");
  useEffect(() => {
    if (previous.current === active) return;
    const old = previous.current;
    previous.current = active;
    const hash = fragment(active);
    if (location.hash !== hash)
      history.replaceState(history.state, "", location.pathname + location.search + hash);
    const desk = surface.current;
    if (active) {
      const pane = desk?.querySelector<HTMLElement>('[data-active="true"] .xp-pane');
      if (!pane?.closest(".xp-window")?.contains(document.activeElement))
        pane?.focus({ preventScroll: true });
    } else {
      const target = desk?.querySelector<HTMLButtonElement>(`.shortcuts [data-launch="${old}"]`);
      (target ?? start.current)?.focus({ preventScroll: true });
    }
  }, [active]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        event.key !== "Escape" ||
        document.querySelector("dialog[open]") ||
        document.getElementById("display-properties")?.offsetWidth
      )
        return;
      if (menu) {
        setMenu(false);
        start.current?.focus();
      } else if (active) hideApp(active, true);
      else openApp("welcome");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, active, openApp]);

  // A single wheel gesture or upward swipe dismisses the greeting. Native scroll
  // takes priority if the welcome pane is taller than a short phone viewport.
  useEffect(() => {
    if (!welcome || menu) return;
    const desk = surface.current!;
    const pane = desk.querySelector<HTMLElement>(".welcome-window .xp-pane")!;
    let distance = 0;
    let last = 0;
    let touch: Touch | undefined;
    function canDismiss(target: EventTarget | null) {
      return !pane.contains(target as Node) || pane.scrollTop + pane.clientHeight >= pane.scrollHeight - 1;
    }
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.deltaY <= 0 || !canDismiss(event.target)) return;
      if (event.timeStamp - last > 180) distance = 0;
      last = event.timeStamp;
      distance += event.deltaY * (event.deltaMode ? 30 : 1);
      if (distance >= 32) showDesktop();
    }
    function swipeStart(event: TouchEvent) {
      touch =
        event.touches.length === 1 &&
        canDismiss(event.target) &&
        !(event.target as Element).closest(".xp-titlebar")
          ? event.touches[0]
          : undefined;
    }
    function swipeEnd(event: TouchEvent) {
      if (!touch || event.touches.length) return;
      const end = event.changedTouches[0];
      const dy = touch.clientY - end.clientY;
      if (dy > 48 && dy > Math.abs(touch.clientX - end.clientX)) showDesktop();
      touch = undefined;
    }
    desk.addEventListener("wheel", wheel, { passive: true });
    desk.addEventListener("touchstart", swipeStart, { passive: true });
    desk.addEventListener("touchend", swipeEnd, { passive: true });
    return () => {
      desk.removeEventListener("wheel", wheel);
      desk.removeEventListener("touchstart", swipeStart);
      desk.removeEventListener("touchend", swipeEnd);
    };
  }, [welcome, menu, showDesktop]);

  function shortcuts(inMenu: boolean) {
    return (
      <>
        {apps.map((app) =>
          app.id === "welcome" ? null : (
            <button type="button" key={app.id} data-launch={app.id} onClick={() => openApp(app.id)}>
              <DesktopIcon name={app.id} />
              <span>{app.title}</span>
            </button>
          ),
        )}
        <a href={github} target="_blank" rel="noopener noreferrer">
          <DesktopIcon name="github" />
          <span>GitHub</span>
          {inMenu && <ArrowUpRight />}
        </a>
      </>
    );
  }

  const other = locale === "cs" ? "en" : "cs";
  const toggleWelcome = () => (welcome ? showDesktop() : openApp("welcome"));
  const homeLabel = welcome ? labels.show : labels.home;
  return (
    <div
      className="portal"
      onPointerDown={(event) => {
        if (menu && !(event.target as Element).closest(".start-panel, .start-button")) setMenu(false);
      }}
    >
      <DisplaySettings labels={labels.screen} close={labels.close} />
      <div id="desktop" className="xp" role="region" aria-label={labels.title}>
        <div className="xp-glass">
          <div className="xp-surface" ref={surface} onClick={navigate}>
            <div className="shortcuts">{shortcuts(false)}</div>
            <div className="window-layer">
              {apps.map((app) => {
                const order = stack.findIndex((win) => win.id === app.id);
                return (
                  <AppWindow
                    key={app.id}
                    app={app}
                    labels={labels}
                    order={order}
                    minimized={order < 0 || stack[order].minimized}
                    active={active === app.id}
                    onFocus={() => {
                      if (active !== app.id) openApp(app.id);
                    }}
                    onMinimize={() => hideApp(app.id)}
                    onClose={() => hideApp(app.id, true)}
                  />
                );
              })}
            </div>
          </div>
          <div className="taskbar">
            <button
              type="button"
              ref={start}
              className="start-button"
              aria-expanded={menu}
              aria-controls="start-panel"
              onClick={() => setMenu(!menu)}
            >
              <DesktopIcon name="start" />
              {labels.start}
            </button>
            <div className="start-panel" id="start-panel" hidden={!menu}>
              <div className="start-profile">
                <span className="buddy" aria-hidden="true" />
                {name}
              </div>
              <div className="start-items">{shortcuts(true)}</div>
              <button type="button" className="start-home" onClick={toggleWelcome}>
                <Arrow className={welcome ? "arrow-down" : "arrow-back"} />
                {homeLabel}
              </button>
            </div>
            <button
              type="button"
              className="show-desktop"
              aria-label={labels.show}
              title={labels.show}
              onClick={showDesktop}
            >
              <DesktopIcon name="about" />
            </button>
            <div className="tasks">
              {apps
                .filter((app) => stack.some((win) => win.id === app.id))
                .map(({ id, title }) => (
                  <button
                    type="button"
                    key={id}
                    aria-label={title}
                    aria-pressed={id === active}
                    title={title}
                    onClick={() => (id === active ? hideApp(id) : openApp(id))}
                  >
                    {id === "welcome" ? (
                      <span className="buddy" aria-hidden="true" />
                    ) : (
                      <DesktopIcon name={id} />
                    )}
                    <span>{id === "welcome" ? "Portfolio" : title}</span>
                  </button>
                ))}
            </div>
            <div className="tray">
              <a
                href={`${other === "en" ? "/en" : "/"}${fragment(active)}`}
                hrefLang={other}
                title={labels.language}
              >
                {other.toUpperCase()}
              </a>
              <ThemeToggle label={labels.theme} />
              <button
                className="display-toggle"
                type="button"
                aria-label={labels.screen.title}
                title={labels.screen.title}
                popoverTarget="display-properties"
              >
                <DisplayIcon />
              </button>
              <LocalTime title={labels.time} />
              <button
                type="button"
                title={homeLabel}
                aria-label={homeLabel}
                className="exit"
                onClick={toggleWelcome}
              >
                <Arrow className={welcome ? "arrow-down" : "arrow-up"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
