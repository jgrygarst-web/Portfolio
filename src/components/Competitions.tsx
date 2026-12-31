import type { Content } from "@/content/types";
import { ArrowUpRight } from "@/components/icons";

export function Competitions({ c }: { c: Content }) {
  return (
    <section id="competitions" className="record-block" aria-labelledby="competitions-title">
      <header className="record-block__heading">
        <h3 id="competitions-title">{c.competitions.title}</h3>
        <p>{c.competitions.lead}</p>
      </header>
      <ol className="competition-list">
        {c.competitions.items.map((item) => (
          <li key={`${item.name}-${item.project}`} className="competition-row">
            <div className="competition-main">
              <h4>{item.name}</h4>
              <p>
                {item.place}
                {item.year ? ` · ${item.year}` : ""}
              </p>
            </div>
            <div className="competition-details">
              {item.project ? (
                <p className="competition-project">
                  <span>{c.competitions.projectLabel}</span>
                  <strong>{item.project}</strong>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="competition-ext"
                    >
                      {item.linkLabel ?? item.project}
                      <ArrowUpRight className="icon-xs" />
                    </a>
                  ) : null}
                </p>
              ) : null}
              {item.description ? <p className="competition-description">{item.description}</p> : null}
              {item.result ? <p className="competition-result">{item.result}</p> : null}
            </div>
          </li>
        ))}
      </ol>

      {c.competitions.photos.length > 0 ? (
        <div className="competition-gallery">
          {c.competitions.photos.map((photo) => (
            <figure key={photo.src} className="competition-photo-card">
              <div className="competition-photo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <span className="photo-stamp">{photo.tag}</span>
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </section>
  );
}
