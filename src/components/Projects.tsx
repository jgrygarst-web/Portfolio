import type { Content } from "@/content/types";
import { ProjectArt, type ProjectArtKind } from "@/components/Illustrations";
import { Reveal } from "@/components/Reveal";
import { Competitions } from "@/components/Competitions";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Education } from "@/components/Education";
import { ArrowUpRight, GithubIcon } from "@/components/icons";

export function ProjectCard({
  project,
  index,
}: {
  project: Content["projects"]["items"][number];
  index: number;
}) {
  const kind: ProjectArtKind =
    project.icon === "vr"
      ? "vr"
      : project.icon === "band"
        ? "band"
        : project.icon === "chat"
          ? "chat"
          : "cube";

  const liveLink = project.links?.find((link) => link.kind === "live") ?? project.links?.[0];
  const plateNum = String(index + 1).padStart(2, "0");

  const mediaContent = project.image ? (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        width={1280}
        height={800}
        loading={index < 2 ? "eager" : "lazy"}
        decoding="async"
        className="project-photo"
      />
      <span className="project-plate-num" aria-hidden="true">
        {plateNum}
      </span>
      {project.badge ? <span className="project-badge">{project.badge}</span> : null}
    </>
  ) : (
    <ProjectArt kind={kind} />
  );

  return (
    <figure className="project-card">
      {liveLink ? (
        <a
          href={liveLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="project-media project-media--photo project-media--link"
          aria-label={`${project.title} — ${liveLink.label}`}
        >
          {mediaContent}
        </a>
      ) : (
        <div className="project-media project-media--photo">{mediaContent}</div>
      )}

      <figcaption className="project-caption">
        <div className="project-heading">
          <h3>{project.title}</h3>
          <span>{project.tagline}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {project.links && project.links.length > 0 ? (
          <div className="project-links">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`project-link project-link--${link.kind}`}
              >
                {link.kind === "repo" ? <GithubIcon className="icon-xs" /> : null}
                <span>{link.label}</span>
                <ArrowUpRight className="icon-xs" />
              </a>
            ))}
          </div>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function Projects({ c, locale }: { c: Content; locale: "cs" | "en" }) {
  const featured = c.projects.items;
  const studio = c.projects.clientStudio;

  return (
    <section id="projects" className="gallery-section" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="projects-title">{c.projects.title}</h2>
          <p>{c.projects.lead}</p>
        </div>

        <div className="project-columns">
          <div className="project-column">
            {featured
              .map((project, originalIndex) => ({ project, originalIndex }))
              .filter(({ originalIndex }) => originalIndex % 2 === 0)
              .map(({ project, originalIndex }, idx) => (
                <Reveal key={project.title} delay={idx * 60}>
                  <ProjectCard project={project} index={originalIndex} />
                </Reveal>
              ))}
          </div>
          <div className="project-column project-column--offset">
            {featured
              .map((project, originalIndex) => ({ project, originalIndex }))
              .filter(({ originalIndex }) => originalIndex % 2 === 1)
              .map(({ project, originalIndex }, idx) => (
                <Reveal key={project.title} delay={70 + idx * 60}>
                  <ProjectCard project={project} index={originalIndex} />
                </Reveal>
              ))}
          </div>
        </div>

        <div id="client-web" className="client-studio">
          <header className="client-studio__header">
            <div>
              <p className="section-kicker">{studio.kicker}</p>
              <h3>{studio.title}</h3>
            </div>
            <p className="client-studio__lead">{studio.lead}</p>
          </header>

          <div className="client-featured-grid">
            {studio.featured.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="client-card"
              >
                {item.image ? (
                  <div className="client-card__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? item.name}
                      width={960}
                      height={600}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : null}
                <div className="client-card__body">
                  <div className="client-card__head">
                    <div>
                      <h4>{item.name}</h4>
                      <p className="client-card__sector">{item.sector}</p>
                    </div>
                    <span className="client-card__cta">
                      {studio.visitLabel}
                      <ArrowUpRight className="icon-xs" />
                    </span>
                  </div>
                  <p className="client-card__note">{item.note}</p>
                </div>
              </a>
            ))}
          </div>

          <ul className="client-directory">
            {studio.directory.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-row"
                >
                  <span className="client-row__num">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="client-row__name">{item.name}</span>
                  <span className="client-row__sector">{item.sector}</span>
                  <span className="client-row__note">{item.note}</span>
                  <span className="client-row__arrow" aria-hidden="true">
                    <ArrowUpRight className="icon-sm" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="secondary-rows">
          {c.projects.secondaryItems.map((project) => (
            <article key={project.title} className="hardware-row">
              <div className="hardware-row__lead">
                <span className="label">{project.label}</span>
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
              </div>
              <p className="hardware-row__copy">{project.description}</p>
              <ul className="tag-list">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="record" id="record">
          <header className="record-heading">
            <h2>{c.gallery.recordTitle}</h2>
            <p>{c.gallery.recordLead}</p>
          </header>
          <Competitions c={c} />
          <Experience c={c} />
          <Certifications c={c} locale={locale} />
          <Education c={c} />
        </div>
      </div>
    </section>
  );
}
