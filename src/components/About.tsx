import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { PixelIcon } from "./PixelIcon";

export function About({ c }: { c: Content }) {
  return (
    <section id="about" className="app-content" aria-labelledby="about-title">
      <h2 id="about-title">
        <PixelIcon name="face" />
        {site.name}
      </h2>
      <p className="about-role">{c.hero.role}</p>
      <p className="app-lead">{c.hero.bio}</p>
      <dl className="metrics" aria-label={c.ui.metricsLabel}>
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
