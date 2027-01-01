"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Content, Project } from "@/content/types";
import { ArrowUpRight, CloseIcon, GithubIcon, GridIcon, ListIcon, TrophyIcon } from "./icons";
import { DesktopIcon } from "./DesktopIcon";

type Labels = Pick<Content["projects"], "title" | "grid" | "list" | "detail"> & { close: string };

function ProjectCard({
  project,
  labels,
  cover,
}: {
  project: Project;
  labels: Labels;
  cover?: { src: string; alt: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `detail-${project.icon}`;
  const image = cover?.src ?? project.image;

  return (
    <article className="project-file">
      <div className="file-preview">
        {image && (
          <Image
            src={image}
            alt={cover?.alt ?? project.imageAlt ?? project.title}
            width={1280}
            height={800}
            unoptimized
          />
        )}
        {(project.icon === "vr" || project.icon === "band") && (
          <span className="file-award">
            <TrophyIcon />
            {project.badge}
          </span>
        )}
      </div>
      <div className="project-meta">
        <h3>
          <button
            type="button"
            aria-label={`${labels.detail} – ${project.title}`}
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            {project.title}
          </button>
        </h3>
        <p>{project.tagline}</p>
      </div>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="detail-content">
          <div className="detail-header">
            <DesktopIcon name="projects" />
            <h3 id={titleId}>{project.title}</h3>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={labels.close}
              title={labels.close}
            >
              <CloseIcon />
            </button>
          </div>
          <div className="detail-main" tabIndex={0}>
            {project.image && (
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.title}
                width={1280}
                height={800}
                unoptimized
              />
            )}
            <div className="detail-body">
              <p className="eyebrow">
                {(project.icon === "vr" || project.icon === "band") && <DesktopIcon name="competitions" />}
                {project.badge}
              </p>
              <h4>{project.tagline}</h4>
              <p className="description">{project.description}</p>
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>
          {project.links && (
            <div className="detail-links">
              {project.links.map(({ href, label, kind }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${kind === "live" ? "btn-blue" : "btn-outline"}`}
                >
                  {kind === "repo" ? <GithubIcon /> : <DesktopIcon name="clients" />}
                  {label} <ArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </article>
  );
}

export function ProjectGallery({
  items,
  vrCover,
  labels,
}: {
  items: Project[];
  vrCover: { src: string; alt: string };
  labels: Labels;
}) {
  const [list, setList] = useState(false);

  return (
    <>
      <div className="folder-heading">
        <h2 id="projects-title">
          <DesktopIcon name="projects" />
          {labels.title}
        </h2>
        <div className="view-switch" role="group" aria-label={labels.title}>
          <button
            type="button"
            title={labels.grid}
            aria-label={labels.grid}
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <GridIcon />
            <span>{labels.grid}</span>
          </button>
          <button
            type="button"
            title={labels.list}
            aria-label={labels.list}
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <ListIcon />
            <span>{labels.list}</span>
          </button>
        </div>
      </div>
      <div className={list ? "project-list" : "project-grid"}>
        {items.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            labels={labels}
            cover={project.icon === "vr" ? vrCover : undefined}
          />
        ))}
      </div>
    </>
  );
}
