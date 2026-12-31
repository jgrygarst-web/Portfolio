import type { Content, Locale } from "@/content/types";
import { site } from "@/content/site";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ArrowUpRight } from "@/components/icons";

const primaryHrefs = [
  "#projects",
  "#client-web",
  "#competitions",
  "#experience",
  "#skills",
  "#contact",
];

export function Header({ c, locale }: { c: Content; locale: Locale }) {
  const primary = primaryHrefs
    .map((href) => c.nav.find((item) => item.href === href))
    .filter((item): item is Content["nav"][number] => Boolean(item));

  return (
    <header className="site-header">
      <ScrollProgress />

      <div className="wrap brandrow">
        <span className="edition-label">{c.ui.portfolio}</span>

        <a href="#top" className="brand-lockup" aria-label={`${site.name}, ${c.footer.backToTop}`}>
          <span className="brand-mark" aria-hidden="true">
            JG
          </span>
          <span className="brand-name">{site.name}</span>
        </a>

        <div className="header-actions">
          <ThemeToggle label={c.ui.theme} />
          <LocaleSwitch locale={locale} label={c.ui.language} />
          <a className="mail-action" href={`mailto:${site.email}`}>
            {c.hero.ctaContact}
            <ArrowUpRight className="icon-sm" />
          </a>
        </div>
      </div>

      <nav className="header-nav" aria-label={c.ui.nav}>
        <div className="wrap header-nav__inner">
          {primary.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
