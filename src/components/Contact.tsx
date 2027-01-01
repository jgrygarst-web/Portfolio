import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { SocialGlyph } from "./icons";
import { PixelIcon } from "./PixelIcon";
import { CopyEmail } from "./CopyEmail";
import { MessageForm } from "./MessageForm";

export function Contact({ c }: { c: Content }) {
  const { contact } = c;
  return (
    <section id="contact" className="app-content" aria-labelledby="contact-title">
      <h2 id="contact-title">
        <PixelIcon name="mail" />
        {contact.heading}
      </h2>
      <p className="app-lead">{contact.lead}</p>
      <div className="mail-row">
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
