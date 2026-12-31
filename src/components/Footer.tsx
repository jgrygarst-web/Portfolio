import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { SocialGlyph } from "@/components/icons";

const sectionHrefs = ["#projects", "#client-web", "#experience", "#skills", "#contact"];
const detailHrefs = ["#competitions", "#certifications", "#education", "#highlight"];

export function Footer({ c }: { c: Content }) {
  const sections = sectionHrefs
    .map((href) => c.nav.find((item) => item.href === href))
    .filter((item): item is Content["nav"][number] => Boolean(item));
  const details = detailHrefs
    .map((href) => {
      const item = c.nav.find((entry) => entry.href === href);
      if (item) return item;
      if (href === "#education") return { label: c.education.title, href };
      if (href === "#highlight") return { label: c.highlight.title, href };
      return null;
    })
    .filter((item): item is { label: string; href: string } => Boolean(item));

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-links">
          <div>
            <h2>{c.footer.sectionsLabel}</h2>
            <ul>
              {sections.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{c.footer.detailsLabel}</h2>
            <ul>
              {details.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{c.footer.elsewhereLabel}</h2>
            <ul>
              {site.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target={social.icon === "mail" ? undefined : "_blank"}
                    rel={social.icon === "mail" ? undefined : "noopener noreferrer"}
                  >
                    <SocialGlyph name={social.icon} className="icon-xs" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <a className="footer-wordmark" href="#top" aria-label={c.footer.backToTop}>
          {site.name}
        </a>

        <div className="footer-bottom">
          <p>© 2026 {site.name}</p>
          <p>
            {c.footer.built} <span aria-hidden="true">·</span> {c.footer.note}
          </p>
          <a href="#top">{c.footer.backToTop} ↑</a>
        </div>
      </div>
    </footer>
  );
}
