import Image from "next/image";
import type { Content } from "@/content/types";
import { DesktopIcon } from "./DesktopIcon";
import { ProjectGallery } from "./ProjectGallery";
import { ArrowUpRight, ProjectGlyph } from "./icons";

export function Projects({ c }: { c: Content }) {
  const { title, grid, list, detail, items, secondaryItems, more } = c.projects;
  const { src, alt } = c.competitions.photos[1];

  return (
    <section id="projects" className="app-content explorer" aria-labelledby="projects-title">
      <ProjectGallery
        labels={{ title, grid, list, detail, close: c.ui.close }}
        items={items}
        vrCover={{ src, alt }}
      />

      <section className="folder-side" aria-labelledby="other-title">
        <h3 id="other-title">
          <DesktopIcon name="skills" /> {more}
        </h3>
        <div className="folder-tree">
          {secondaryItems.map((project) => (
            <details key={project.title}>
              <summary>
                <ProjectGlyph name={project.icon} />
                <span>{project.title}</span>
                <span className="plus" aria-hidden="true" />
              </summary>
              <div className="other-copy">
                <p className="description">{project.description}</p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}

export function ClientSites({ c }: { c: Content }) {
  const { clientStudio } = c.projects;
  return (
    <section id="client-web" className="app-content explorer" aria-labelledby="clients-title">
      <div className="folder-heading">
        <h2 id="clients-title">
          <DesktopIcon name="clients" /> {clientStudio.title}
        </h2>
      </div>
      <aside className="folder-side">
        <h3>
          <DesktopIcon name="clients" /> {clientStudio.kicker}
        </h3>
        <p>{clientStudio.lead}</p>
      </aside>
      <div className="client-files">
        <div className="client-pair">
          {clientStudio.featured.map((client) => (
            <a
              key={client.href}
              className="client-file"
              href={client.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {client.image && (
                <Image
                  src={client.image}
                  alt={client.imageAlt ?? client.name}
                  width={960}
                  height={600}
                  unoptimized
                />
              )}
              <div>
                <h3>
                  {client.name} <ArrowUpRight />
                </h3>
                <p>{client.note}</p>
              </div>
            </a>
          ))}
        </div>
        <ul className="site-directory">
          {clientStudio.directory.map((client) => (
            <li key={client.href}>
              <a href={client.href} target="_blank" rel="noopener noreferrer">
                <DesktopIcon name="clients" />
                <strong>{client.name}</strong>
                <span>{client.sector}</span>
                <span>{client.note}</span>
                <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
