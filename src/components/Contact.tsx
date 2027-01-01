import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { SocialGlyph } from "./icons";
import { DesktopIcon } from "./DesktopIcon";
import { CopyEmail } from "./CopyEmail";
import { MessageForm } from "./MessageForm";

export function Contact({ c }: { c: Content }) {
  const { contact } = c;
  return (
    <section id="contact" className="app-content profile-page" aria-labelledby="contact-title">
      <header className="profile-header">
        <DesktopIcon name="contact" />
        <div>
          <h2 id="contact-title">{contact.heading}</h2>
          <p>{contact.lead}</p>
        </div>
      </header>
      <div className="mail-row">
        <SocialGlyph name="mail" />
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <CopyEmail email={site.email} label={contact.copy} copiedLabel={contact.copied} />
      </div>
      <ul className="networks" aria-label={contact.elsewhere}>
        {site.socials
          .filter((social) => social.icon !== "mail")
          .map((social) => (
            <li key={social.href}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" title={social.label}>
                <SocialGlyph name={social.icon} />
                {social.icon === "credly" ? social.label : social.handle}
              </a>
            </li>
          ))}
      </ul>
      <MessageForm contact={contact} emailAddress={site.email} />
    </section>
  );
}
