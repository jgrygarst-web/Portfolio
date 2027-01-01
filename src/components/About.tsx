import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { DesktopIcon } from "./DesktopIcon";

export function About({ c }: { c: Content }) {
  return (
    <section id="about" className="app-content profile-page" aria-labelledby="about-title">
      <header className="profile-header">
        <DesktopIcon name="about" />
        <div>
          <h2 id="about-title">{site.name}</h2>
          <p>{c.hero.role}</p>
        </div>
      </header>
      <p className="app-lead">{c.hero.bio}</p>
      <h3 id="metrics-title">{c.ui.metricsLabel}</h3>
      <dl className="metrics" aria-labelledby="metrics-title">
        {c.hero.metrics.map((metric) => (
          <div key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
            <dd>{metric.detail}</dd>
          </div>
        ))}
      </dl>
      <Experience c={c} />
      <Education c={c} />
    </section>
  );
}
