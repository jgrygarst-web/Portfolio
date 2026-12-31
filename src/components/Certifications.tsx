import Image from "next/image";
import credly from "@/data/credly.json";
import type { Content, Locale } from "@/content/types";
import { ArrowUpRight } from "@/components/icons";

const badges = credly.badges;

const formatters: Record<Locale, Intl.DateTimeFormat> = {
  cs: new Intl.DateTimeFormat("cs-CZ", { month: "long", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }),
};

export function Certifications({ c, locale }: { c: Content; locale: Locale }) {
  const formatIssued = (isoDate: string) =>
    formatters[locale].format(new Date(`${isoDate}T00:00:00Z`));

  return (
    <section id="certifications" className="record-block" aria-labelledby="certifications-title">
      <header className="record-block__heading">
        <div>
          <h3 id="certifications-title">{c.certifications.title}</h3>
          <p>{c.certifications.lead}</p>
        </div>
        <a
          className="record-link"
          href="https://www.credly.com/users/jakub-grygar/badges"
          target="_blank"
          rel="noopener noreferrer"
        >
          {c.certifications.profile}
          <ArrowUpRight className="icon-sm" />
        </a>
      </header>
      <ul className="badge-list">
        {badges.map((badge) => (
          <li key={badge.id}>
            <a className="badge" href={badge.verifyUrl} target="_blank" rel="noopener noreferrer">
              <span className="badge-image">
                <Image src={badge.image} alt="" width={54} height={54} className="size-full object-contain" />
              </span>
              <span className="badge-copy">
                <b>{badge.name}</b>
                <span>
                  {badge.issuer} · {formatIssued(badge.issuedAt)}
                </span>
                <em>
                  {c.certifications.verify}
                  <span aria-hidden="true">↗</span>
                </em>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
