import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section className="portfolio-container page-section" id="experience">
      <div className="section-head">
        <div><p className="eyebrow">Career</p><h2>Experience that delivers.</h2></div>
        <a className="text-link" href="/sajid_r_khan_resume_premium_final.pdf" target="_blank" rel="noopener noreferrer">View full résumé <span aria-hidden="true">↗</span></a>
      </div>
      <div className="career-list">
        {experiences.map((experience, index) => (
          <article className={`panel career-card ${index === 0 ? "career-featured" : ""}`} key={experience.company}>
            <div className="career-role">
              <p className="career-period">{experience.period} · {experience.location}</p>
              <h3>{experience.company}</h3><p className="role-title">{experience.role}</p>
            </div>
            <div className="career-description">
              <p>{experience.description}</p>
              <div className="tag-list">{experience.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
