import type { Content } from "@/content/types";

export function Education({ c }: { c: Content }) {
  const e = c.education;
  return (
    <section id="education" className="record-block" aria-labelledby="education-title">
      <div className="education-plate">
        <div className="education-school">
          <span className="label">{e.title}</span>
          <h3 id="education-title">{e.school}</h3>
          <p>{e.fullName}</p>
        </div>
        <dl className="education-facts">
          <div>
            <dt>{e.fieldLabel}</dt>
            <dd>{e.field}</dd>
          </div>
          <div>
            <dt>{e.focusLabel}</dt>
            <dd>{e.focus}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{e.status}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
