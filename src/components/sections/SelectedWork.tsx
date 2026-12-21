import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

const featured = ["FareScanner", "United Motors", "Bazario", "SiliconSmiths", "Tamkeen Stores", "Rentify360"];
const selected = featured.map(title => projects.find(project => project.title === title)!);

export default function SelectedWork() {
  return (
    <section className="portfolio-container page-section" id="work">
      <div className="section-head">
        <div><p className="eyebrow">Selected work</p><h2>Built for real businesses.</h2></div>
        <Link href="/work" className="text-link">All {projects.length} projects <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="project-grid">
        {selected.map((project, index) => (
          <article className={`panel feature-project ${index < 2 ? "feature-large" : ""}`} key={project.title}>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="feature-image" aria-label={`Visit ${project.title}`}>
              {project.image ? <Image src={project.image} alt={`${project.title} website screenshot`} fill sizes={index < 2 ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 25vw"} /> :
                <div className="brand-placeholder"><span>Tamkeen</span><small>Retail &amp; e-commerce</small></div>}
              <span className="image-arrow" aria-hidden="true">↗</span>
            </a>
            <div className="project-body">
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-copy">{project.description}</p>
              <div className="tag-list">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
              <a className="text-link project-visit" href={project.url} target="_blank" rel="noopener noreferrer">Visit website <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
