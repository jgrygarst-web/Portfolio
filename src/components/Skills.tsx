import type { Content } from "@/content/types";

export function Skills({ c }: { c: Content }) {
  return (
    <div className="skills-ledger">
      <header className="skills-heading">
        <h2 id="skills-heading">{c.skills.title}</h2>
        <p>{c.skills.lead}</p>
      </header>
      <dl className="skill-groups">
        {c.skills.items.map((group) => (
          <div key={group.title} className="skill-group">
            <dt>{group.title}</dt>
            <dd>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
