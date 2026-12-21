"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";

const filters = ["All", "Web Application", "E-commerce", "Business"];

export default function ProjectArchive() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(project => filter === "All" || project.type === filter);
  return (
    <>
      <div className="archive-controls">
        <div className="filter-group" aria-label="Filter projects">
          {filters.map(item => <button type="button" key={item} className={filter === item ? "active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <span aria-live="polite">{visible.length} projects</span>
      </div>
      <div className="archive-grid">
        {visible.map(project => (
          <article className="panel feature-project" key={project.title}>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="feature-image" aria-label={`Visit ${project.title}`}>
              {project.image ? <Image src={project.image} alt={`${project.title} website screenshot`} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" /> :
                <div className="brand-placeholder"><span>{project.title}</span><small>{project.category}</small></div>}
              <span className="image-arrow" aria-hidden="true">↗</span>
            </a>
            <div className="project-body"><p className="project-category">{project.category}</p><h2>{project.title}</h2><p className="project-copy">{project.description}</p><div className="tag-list">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div><a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link project-visit">Visit website ↗</a></div>
          </article>
        ))}
      </div>
    </>
  );
}
