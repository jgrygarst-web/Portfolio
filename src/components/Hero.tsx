import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { HeroArt } from "@/components/HeroArt";
import { ArrowUpRight, TrophyIcon } from "@/components/icons";

export function Hero({ c }: { c: Content }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <HeroArt />

        <div className="hero-copy">
          <div className="hero-lead">
            <p className="hero-role">{c.hero.role}</p>
            <h1 id="hero-title">
              {c.hero.greeting} <span className="hero-name">{site.name}.</span>
            </h1>
          </div>
          <div className="hero-side">
            <p className="hero-bio">{c.hero.bio}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                {c.hero.ctaProjects}
                <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn-secondary" href="#contact">
                {c.hero.ctaContact}
              </a>
            </div>
            <div className="hero-trust">
              <span className="trust-mark" aria-hidden="true">
                <TrophyIcon className="icon-sm" />
              </span>
              <p>
                <b>{c.highlight.kicker}</b>
                {c.highlight.title}
                <span className="hero-trust__secondary">{c.hero.trustSecondary}</span>
              </p>
            </div>
          </div>
        </div>

        <dl className="hero-metrics" aria-label={c.ui.metricsLabel}>
          {c.hero.metrics.map((metric) => (
            <div key={metric.label} className="metric-cell">
              <dt>{metric.label}</dt>
              <dd className="metric-value">{metric.value}</dd>
              <dd className="metric-detail">{metric.detail}</dd>
            </div>
          ))}
        </dl>

        <div id="highlight" className="hero-proof hero-proof--feature">
          <div className="proof-main">
            <p className="proof-label">{c.highlight.kicker}</p>
            <h2>{c.highlight.title}</h2>
            <p className="proof-body">{c.highlight.text}</p>
            <ul className="tag-list proof-tags">
              {c.highlight.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="proof-actions">
              <a
                className="btn btn-secondary"
                href={c.highlight.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.highlight.ctaLabel}
                <ArrowUpRight className="icon-sm" />
              </a>
            </div>
          </div>

          <figure className="proof-figure">
            <div className="proof-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.highlight.image}
                alt={c.highlight.imageAlt}
                width={1280}
                height={800}
                loading="eager"
                decoding="async"
                className="proof-photo"
              />
              <span className="photo-stamp">{c.highlight.photoTag}</span>
            </div>
            <figcaption>{c.highlight.photoCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
