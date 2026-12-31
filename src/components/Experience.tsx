import type { Content } from "@/content/types";

export function Experience({ c }: { c: Content }) {
  return (
    <section id="experience" className="record-block" aria-labelledby="experience-title">
      <header className="record-block__heading">
        <h3 id="experience-title">{c.experience.title}</h3>
        <p>{c.experience.lead}</p>
      </header>
      <div className="job-grid">
        {c.experience.items.map((job) => (
          <article key={job.organization} className="job">
            <div className="job-heading">
              <div>
                <h4>{job.organization}</h4>
                <p>{job.role}</p>
              </div>
              <span>{job.meta}</span>
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
