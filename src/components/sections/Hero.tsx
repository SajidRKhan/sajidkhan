const stack = ["PHP", "Laravel", "CodeIgniter", "MySQL", "JavaScript", "REST APIs"];

export default function Hero() {
  return (
    <section className="portfolio-container hero" aria-labelledby="hero-title">
      <div className="hero-bento">
        <div className="hero-intro panel">
          <div className="availability"><span className="status-dot" />Available for remote &amp; contract work</div>
          <p className="hero-name">Hello, I&apos;m Sajid Khan.</p>
          <h1 id="hero-title">Senior full-stack<br className="desktop-break" /> developer<span>.</span><br /><em>Technical team lead.</em></h1>
          <p className="hero-description">I build reliable web applications, SaaS products, marketplaces and APIs — and lead teams that turn complex business requirements into practical software.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
            <a className="button button-secondary" href="/sajid_r_khan_resume_premium_final.pdf" target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-achievements">
          <div className="panel achievement experience-metric">
            <span className="tile-label">Professional experience</span>
            <strong>7<span>+</span></strong>
            <span>Years building software</span>
          </div>
          <div className="panel achievement team-metric">
            <span className="tile-label">Team leadership</span>
            <div className="team-visual" aria-hidden="true">{[0,1,2,3,4].map(i => <i key={i} />)}</div>
            <strong>5 developers</strong>
            <span>Led at YNAPS</span>
          </div>
          <div className="panel stack-tile">
            <div className="tile-label">Core technologies</div>
            <div className="tag-list">{stack.map(tech => <span key={tech}>{tech}</span>)}</div>
            <div className="stack-footer"><span>Karachi, Pakistan</span><span className="muted">Working globally</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
