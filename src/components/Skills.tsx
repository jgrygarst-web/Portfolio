import type { Content, Locale } from "@/content/types";
import { Certifications } from "./Certifications";
import { PixelIcon } from "./PixelIcon";

export function Skills({ c, locale }: { c: Content; locale: Locale }) {
  return (
    <section className="app-content" id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">
        <PixelIcon name="terminal" />
        {c.skills.title}
      </h2>
      <p className="app-lead">{c.skills.lead}</p>
      <dl className="skill-groups">
        {c.skills.items.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            <dd>{group.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
      <Certifications c={c} locale={locale} />
    </section>
  );
}
