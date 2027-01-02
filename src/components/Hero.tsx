import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { DesktopIcon } from "./DesktopIcon";
import { SocialGlyph } from "./icons";

export function Hero({ c }: { c: Content }) {
  return (
    <section id="top" className="welcome" aria-labelledby="hero-title">
      <header className="welcome-banner">
        <span className="buddy" aria-hidden="true" />
        <div>
          <p>{c.hero.greeting}</p>
          <h1 id="hero-title">{site.name}</h1>
        </div>
      </header>
      <div className="welcome-body">
        <p>{c.hero.intro}</p>
        <div className="hero-actions">
          <a className="btn enter" href="#desktop">
            <span aria-hidden="true" />
            {c.hero.open}
          </a>
          <a className="btn" href="#projects">
            <DesktopIcon name="projects" />
            {c.hero.ctaProjects}
          </a>
        </div>
      </div>
      <footer className="welcome-status">
        <span className="location">Ostrava, CZ</span>
        {site.socials
          .filter(({ label, icon }) => label === "GitHub" || icon === "instagram" || icon === "mail")
          .map(({ href, icon, label }) => (
            <a key={href} href={href} title={label} aria-label={label}>
              <SocialGlyph name={icon} />
              <span>{label}</span>
            </a>
          ))}
      </footer>
    </section>
  );
}
