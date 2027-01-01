import type { Content, Locale } from "@/content/types";
import { Certifications } from "./Certifications";
import { DesktopIcon } from "./DesktopIcon";

export function Skills({ c, locale }: { c: Content; locale: Locale }) {
  return (
    <section className="app-content profile-page" id="skills" aria-labelledby="skills-heading">
      <header className="profile-header">
        <DesktopIcon name="skills" />
        <div>
          <h2 id="skills-heading">{c.skills.title}</h2>
          <p>{c.skills.lead}</p>
        </div>
      </header>
      <dl className="skill-groups">
        {c.skills.items.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            <dd>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <Certifications c={c} locale={locale} />
    </section>
  );
}
