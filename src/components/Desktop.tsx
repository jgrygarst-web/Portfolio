"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { Locale } from "@/content/types";
import { AppWindow, type App, type AppId, type Controls } from "./AppWindow";
import { DesktopIcon } from "./DesktopIcon";
import { DisplayIcon, DisplaySettings } from "./DisplaySettings";
import { LocalTime } from "./LocalTime";
import { ThemeToggle } from "./ThemeToggle";
import { useDesktopScroll } from "./useDesktopScroll";
import { Arrow, ArrowUpRight } from "./icons";

const targets: Record<string, AppId> = {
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

function setHash(id: AppId | "desktop") {
  const hash = id === "clients" ? "client-web" : id;
  history.replaceState(history.state, "", "#" + hash);
}

type WindowState = { id: AppId; minimized: boolean };

export function Desktop({
  children,
  apps,
  labels,
  locale,
  name,
  github,
}: {
  children: ReactNode;
  apps: App[];
  labels: Controls;
  locale: Locale;
  name: string;
  github: string;
}) {
  const { intro, desktop } = useDesktopScroll();
  const [stack, setStack] = useState<WindowState[]>([]);
  const [menu, setMenu] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const welcomeStart = useRef<HTMLButtonElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const active = stack.findLast((win) => !win.minimized)?.id;

  const openApp = useCallback((id: AppId) => {
    setMenu(null);
    setStack((current) => [...current.filter((win) => win.id !== id), { id, minimized: false }]);
    setHash(id);
  }, []);

  useEffect(() => {
    if (!active) return;
    const pane = desktop.current?.querySelector<HTMLElement>('[data-active="true"] .xp-pane');
    if (!pane || pane.closest(".xp-window")?.contains(document.activeElement)) return;
    pane.focus({ preventScroll: true });
  }, [active, desktop]);

  function hideApp(id: AppId, close = false) {
    const next = close
      ? stack.filter((win) => win.id !== id)
      : stack.map((win) => (win.id === id ? { id, minimized: true } : win));
    setStack(next);
    setHash(next.findLast((win) => !win.minimized)?.id ?? "desktop");
    requestAnimationFrame(() =>
      desktop.current
        ?.querySelector<HTMLButtonElement>(`[data-launch="${id}"]`)
        ?.focus({ preventScroll: true }),
    );
  }

  function showDesktop() {
    setMenu(null);
    setStack((current) => current.map((win) => ({ ...win, minimized: true })));
    setHash("desktop");
  }

  function home() {
    setMenu(null);
    history.replaceState(history.state, "", location.pathname + location.search);
    window.scrollTo({ top: 0 });
  }

  function navigate(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    const link = (event.target as Element).closest("a");
    const href = link?.getAttribute("href");
    if (!href?.startsWith("#") || href === "#obsah") return;
    event.preventDefault();
    if (href === "#top") return home();
    const id = targets[href.slice(1)];
    if (id) openApp(id);
    else showDesktop();
    window.scrollTo({ top: document.documentElement.scrollHeight });
  }

  useEffect(() => {
    function followLink() {
      const hash = location.hash.slice(1);
      const id = Object.hasOwn(targets, hash) ? targets[hash] : undefined;
      if (!id && hash !== "desktop") return;
      if (id) openApp(id);
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
      requestAnimationFrame(() => {
        if (id && hash !== id) document.getElementById(hash)?.scrollIntoView({ block: "start" });
      });
    }
    const initial = requestAnimationFrame(followLink);
    window.addEventListener("hashchange", followLink);
    return () => {
      cancelAnimationFrame(initial);
      window.removeEventListener("hashchange", followLink);
    };
  }, [openApp]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        event.key !== "Escape" ||
        document.querySelector("dialog[open]") ||
        document.getElementById("display-properties")?.offsetWidth
      )
        return;
      if (menu) {
        setMenu(null);
        (menu === "welcome-panel" ? welcomeStart : start).current?.focus();
      } else if (desktop.current?.inert) return;
      else if (active) {
        hideApp(active, true);
      } else home();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function shortcuts(inMenu: boolean, welcome = false) {
    return (
      <>
        {apps.map((app) => (
          <button
            type="button"
            key={app.id}
            data-launch={app.id}
            onClick={() => {
              openApp(app.id);
              if (welcome) window.scrollTo({ top: document.documentElement.scrollHeight });
            }}
          >
            <DesktopIcon name={app.id} />
            <span>{app.title}</span>
          </button>
        ))}
        <a href={github} target="_blank" rel="noopener noreferrer">
          <DesktopIcon name="github" />
          <span>GitHub</span>
          {inMenu && <ArrowUpRight />}
        </a>
      </>
    );
  }

  const other = locale === "cs" ? "en" : "cs";
  const hash = active === "clients" ? "client-web" : (active ?? "desktop");

  function enter() {
    showDesktop();
    window.scrollTo({ top: document.documentElement.scrollHeight });
  }

  function taskbar(welcome: boolean) {
    const panelId = welcome ? "welcome-panel" : "start-panel";
    return (
      <div className="taskbar">
        <button
          type="button"
          ref={welcome ? welcomeStart : start}
          className="start-button"
          aria-expanded={menu === panelId}
          aria-controls={panelId}
          onClick={() => setMenu(menu === panelId ? null : panelId)}
        >
          <DesktopIcon name="start" />
          {labels.start}
        </button>
        <div className="start-panel" id={panelId} hidden={menu !== panelId}>
          <div className="start-profile">
            <DesktopIcon name="about" />
            {name}
          </div>
          <div className="start-items">{shortcuts(true, welcome)}</div>
          <button type="button" className="start-home" onClick={welcome ? enter : home}>
            <Arrow className={welcome ? "arrow-down" : "arrow-back"} />
            {welcome ? labels.show : labels.home}
          </button>
        </div>
        <button
          type="button"
          className="show-desktop"
          aria-label={labels.show}
          title={labels.show}
          onClick={welcome ? enter : showDesktop}
        >
          <DesktopIcon name="about" />
        </button>
        <div className="tasks">
          {welcome ? (
            <button
              className="welcome-task"
              type="button"
              aria-pressed="true"
              title={labels.minimize}
              onClick={enter}
            >
              <DesktopIcon name="about" />
              <span>Portfolio</span>
            </button>
          ) : (
            apps
              .filter((app) => stack.some((win) => win.id === app.id))
              .map(({ id, title }) => (
                <button
                  type="button"
                  key={id}
                  aria-label={title}
                  aria-pressed={id === active}
                  title={title}
                  onClick={() => (active === id ? hideApp(id) : openApp(id))}
                >
                  <DesktopIcon name={id} />
                  <span>{title}</span>
                </button>
              ))
          )}
        </div>
        <div className="tray">
          {!welcome && (
            <>
              <a href={`${other === "en" ? "/en" : "/"}#${hash}`} hrefLang={other} title={labels.language}>
                {other.toUpperCase()}
              </a>
              <ThemeToggle label={labels.theme} />
            </>
          )}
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
            title={welcome ? labels.show : labels.home}
            aria-label={welcome ? labels.show : labels.home}
            className="exit"
            onClick={welcome ? enter : home}
          >
            <Arrow className={welcome ? "arrow-down" : "arrow-up"} />
          </button>
        </div>
      </div>
    );
  }

  const sizeTitle = expanded ? labels.restore : labels.maximize;
  return (
    <div
      className="portal"
      onPointerDown={(event) => {
        if (!(event.target as Element).closest(".start-panel, .start-button")) setMenu(null);
      }}
    >
      <svg style={{ position: "absolute" }} width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="tube" clipPathUnits="objectBoundingBox">
            <path d="M.03 .008 Q.50 -.008 .97 .008 Q.993 .01 .995 .05 Q1.005 .5 .995 .95 Q.993 .99 .97 .992 Q.5 1.008 .03 .992 Q.007 .99 .005 .95 Q-.005 .5 .005 .05 Q.007 .01 .03 .008Z" />
          </clipPath>
        </defs>
      </svg>
      <DisplaySettings labels={labels.screen} close={labels.close} />
      <div className="intro" ref={intro} onClickCapture={navigate}>
        <div className="welcome-glass">
          <div className="welcome-stage">
            <section className="welcome-window" data-large={expanded} aria-label="Portfolio">
              <div
                className="xp-titlebar"
                onDoubleClick={(event) => {
                  if (!(event.target as Element).closest("button")) setExpanded(!expanded);
                }}
              >
                <DesktopIcon name="about" />
                <strong>Portfolio – grygar.me</strong>
                <div className="xp-controls">
                  <button
                    type="button"
                    className="xp-min"
                    title={labels.minimize}
                    aria-label={labels.minimize}
                    onClick={enter}
                  />
                  <button
                    type="button"
                    className="xp-max"
                    title={sizeTitle}
                    aria-label={sizeTitle}
                    onClick={() => setExpanded(!expanded)}
                  />
                  <button
                    type="button"
                    className="xp-close"
                    title={labels.close}
                    aria-label={labels.close}
                    onClick={enter}
                  />
                </div>
              </div>
              {children}
            </section>
          </div>
          {taskbar(true)}
        </div>
      </div>
      <div className="travel" aria-hidden="true" />
      <div id="desktop" className="xp" ref={desktop} role="region" aria-label={labels.title}>
        <div className="xp-glass">
          <div className="xp-surface">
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

          {taskbar(false)}
        </div>
      </div>
    </div>
  );
}
