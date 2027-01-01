import Image from "next/image";
import type { Content } from "@/content/types";
import { ArrowUpRight } from "./icons";
import { DesktopIcon } from "./DesktopIcon";

export function Competitions({ c }: { c: Content }) {
  const { highlight: win, competitions } = c;
  const [hackathon, ...other] = competitions.items;
  return (
    <section className="app-content profile-page" id="competitions" aria-labelledby="competitions-title">
      <header className="profile-header">
        <DesktopIcon name="competitions" />
        <div>
          <h2 id="competitions-title">{competitions.title}</h2>
          <p>{competitions.lead}</p>
        </div>
      </header>
      <div id="record">
        <article className="win" id="highlight">
          <figure>
            <Image src={win.image} alt={win.imageAlt} width={1280} height={800} unoptimized />
            <figcaption>{win.photoCaption}</figcaption>
          </figure>
          <div>
            <p className="eyebrow">{win.kicker}</p>
            <h3>{win.title}</h3>
            <p>{win.text}</p>
            <strong>{hackathon.result}</strong>
            <a className="record-link" href={win.ctaHref} target="_blank" rel="noopener noreferrer">
              {win.ctaLabel} <ArrowUpRight />
            </a>
          </div>
        </article>
        <div className="photos">
          {competitions.photos.map(({ src, alt, caption }) => (
            <figure key={src}>
              <Image src={src} alt={alt} width={1280} height={800} unoptimized />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        {other.map((item) => (
          <article key={item.name} className="competition">
            <p className="eyebrow">
              {item.year} · {item.place}
            </p>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <strong>{item.result}</strong>
            <a className="record-link" href={item.href} target="_blank" rel="noopener noreferrer">
              {item.project} <ArrowUpRight />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
