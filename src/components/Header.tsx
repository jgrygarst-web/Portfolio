import type { Content, Locale } from "@/content/types";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Navigation } from "@/components/Navigation";
import { DesktopIcon } from "./DesktopIcon";

const mainSections = ["#about", "#projects", "#client-web", "#competitions", "#skills"];

export function Header({ c, locale }: { c: Content; locale: Locale }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Navigation
          links={mainSections.map((href) => c.nav.find((item) => href === item.href)!)}
          label={c.ui.nav}
          close={c.ui.close}
        />
        <div className="header-actions">
          <LocaleSwitch locale={locale} label={c.ui.language} />
          <ThemeToggle label={c.ui.theme} />
          <a className="nav-contact" href="#contact">
            <DesktopIcon name="contact" /> {c.hero.ctaContact}
          </a>
        </div>
      </div>
    </header>
  );
}
