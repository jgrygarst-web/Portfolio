import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { ArrowUpRight, MailIcon, SocialGlyph } from "@/components/icons";
import { CopyEmail } from "@/components/CopyEmail";
import { MessageForm } from "@/components/MessageForm";

export function Contact({ c }: { c: Content }) {
  const github = site.socials.find((social) => social.icon === "github");
  const credly = site.socials.find((social) => social.icon === "credly");

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-heading">
          <div>
            <p className="section-kicker">{c.contact.title}</p>
            <h2 id="contact-title">{c.contact.heading}</h2>
          </div>
          <p className="contact-lead">{c.contact.lead}</p>
        </div>

        <div className="contact-channels">
          <div className="contact-channel">
            <span className="channel-icon" aria-hidden="true">
              <MailIcon />
            </span>
            <div>
              <p className="channel-label">E-mail</p>
              <a className="channel-value" href={`mailto:${site.email}`}>
                {site.email}
                <ArrowUpRight className="icon-sm" />
              </a>
              <div className="channel-action">
                <CopyEmail email={site.email} label={c.contact.copy} copiedLabel={c.contact.copied} />
              </div>
            </div>
          </div>

          {github ? (
            <a className="contact-channel" href={github.href} target="_blank" rel="noopener noreferrer">
              <span className="channel-icon" aria-hidden="true">
                <SocialGlyph name="github" />
              </span>
              <div>
                <p className="channel-label">GitHub</p>
                <span className="channel-value">
                  @{github.handle}
                  <ArrowUpRight className="icon-sm" />
                </span>
                <p className="channel-note">{c.contact.githubNote}</p>
              </div>
            </a>
          ) : null}

          {credly ? (
            <a className="contact-channel" href={credly.href} target="_blank" rel="noopener noreferrer">
              <span className="channel-icon" aria-hidden="true">
                <SocialGlyph name="credly" />
              </span>
              <div>
                <p className="channel-label">Credly</p>
                <span className="channel-value">
                  {credly.handle}
                  <ArrowUpRight className="icon-sm" />
                </span>
                <p className="channel-note">{c.certifications.profile}</p>
              </div>
            </a>
          ) : null}
        </div>

        <MessageForm c={c} />
      </div>
    </section>
  );
}
