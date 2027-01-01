import type { Locale } from "@/content/types";
import { content, site } from "@/content/site";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ClientSites, Projects } from "./Projects";
import { Contact } from "./Contact";
import { Competitions } from "./Competitions";
import { About } from "./About";
import { Skills } from "./Skills";
import { Desktop } from "./Desktop";
import type { App } from "./AppWindow";
import { Arrow, SocialGlyph } from "./icons";

export function Portfolio({ locale }: { locale: Locale }) {
  const c = content[locale];
  const label = (href: string) => c.nav.find((item) => item.href === href)!.label;
  const apps: App[] = [
    { id: "about", title: c.about, content: <About c={c} /> },
    { id: "projects", title: label("#projects"), content: <Projects c={c} /> },
    { id: "clients", title: label("#client-web"), content: <ClientSites c={c} /> },
    { id: "competitions", title: label("#competitions"), content: <Competitions c={c} /> },
    { id: "skills", title: c.skills.title, content: <Skills c={c} locale={locale} /> },
    { id: "contact", title: c.contact.title, content: <Contact c={c} /> },
  ];

  return (
    <main lang={locale}>
      <Desktop
        apps={apps}
        labels={{ ...c.desktop, close: c.ui.close, language: c.ui.language, theme: c.ui.theme }}
        locale={locale}
        name={site.name}
        github={site.socials.find((s) => s.icon === "github")!.href}
      >
        <a href="#obsah" className="skip-link">
          {c.ui.skip}
        </a>
        <Header c={c} locale={locale} />
        <div id="obsah">
          <Hero c={c} />
        </div>
        <footer className="wrap intro-bottom">
          <div className="location">
            <span />
            Ostrava, CZ
          </div>
          <a className="scroll-link" href="#desktop">
            <span className="mouse" aria-hidden="true" />
            {c.hero.scroll} <Arrow className="arrow-down" />
          </a>
          <div className="social-links">
            {site.socials
              .filter(({ icon }) => icon === "instagram" || icon === "mail")
              .map((link) => (
                <a key={link.href} aria-label={link.label} title={link.label} href={link.href}>
                  <SocialGlyph name={link.icon} />
                </a>
              ))}
          </div>
        </footer>
      </Desktop>
    </main>
  );
}
