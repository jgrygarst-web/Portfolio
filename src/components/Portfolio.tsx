import type { Locale } from "@/content/types";
import { content, site } from "@/content/site";
import { Hero } from "./Hero";
import { ClientSites, Projects } from "./Projects";
import { Contact } from "./Contact";
import { Competitions } from "./Competitions";
import { About } from "./About";
import { Skills } from "./Skills";
import { Desktop } from "./Desktop";
import type { App } from "./AppWindow";

export function Portfolio({ locale }: { locale: Locale }) {
  const c = content[locale];
  const label = (href: string) => c.nav.find((item) => item.href === href)!.label;
  const apps: App[] = [
    { id: "welcome", title: "Portfolio – grygar.me", content: <Hero c={c} /> },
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
      />
    </main>
  );
}
