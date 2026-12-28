const capabilities = [
  { title: "Backend", description: "Scalable application logic and database architecture.", skills: ["PHP", "Laravel", "CodeIgniter", "MySQL", "REST APIs"], mark: "{ }" },
  { title: "Frontend", description: "Responsive interfaces built for everyday use. Additional project experience: React and TypeScript (basic proficiency), Vite.", skills: ["JavaScript", "jQuery", "Bootstrap", "HTML", "CSS"], mark: "</>" },
  { title: "Platforms", description: "End-to-end digital products and business workflows.", skills: ["SaaS", "Marketplaces", "WordPress", "Admin systems", "Multi-role apps"], mark: "▦" },
  { title: "Integrations", description: "Connecting software with the tools businesses need.", skills: ["Payment gateways", "Third-party APIs", "AI automation", "Webhooks", "Authentication"], mark: "↔" },
];

export default function About() {
  return (
    <section className="portfolio-container page-section" id="about">
      <div className="section-head"><div><p className="eyebrow">About &amp; expertise</p><h2>Beyond the interface.</h2></div></div>
      <div className="about-grid">
        <article className="panel about-intro">
          <p className="about-lead">I enjoy solving the problems behind the software.</p>
          <p>Over seven years, I&apos;ve worked across backend architecture, databases, APIs, business logic, payments, integrations and frontend experiences. My focus is on maintainable code, practical solutions and shipping products that people can actually use.</p>
          <a href="#experience" className="text-link">My experience <span aria-hidden="true">↘</span></a>
        </article>
        {capabilities.map(item => (
          <article className="panel capability-tile" key={item.title}>
            <span className="capability-mark" aria-hidden="true">{item.mark}</span>
            <h3>{item.title}</h3><p>{item.description}</p>
            <div className="tag-list">{item.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
