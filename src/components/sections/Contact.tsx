const links = [
  { label: "Email", value: "sajidkhanlive@outlook.com", href: "mailto:sajidkhanlive@outlook.com" },
  { label: "LinkedIn", value: "sajidrkhan", href: "https://www.linkedin.com/in/sajidrkhan/" },
  { label: "GitHub", value: "SajidRKhan", href: "https://github.com/SajidRKhan" },
];

export default function Contact() {
  return (
    <>
      <section className="portfolio-container page-section contact-section" id="contact">
        <div className="panel contact-panel">
          <div>
            <div className="availability"><span className="status-dot" />Open to opportunities</div>
            <h2>Let&apos;s build<br />something <em>great.</em></h2>
            <p>Available for full-time roles, freelance projects and technical collaborations. Let&apos;s talk about what you&apos;re building.</p>
            <a className="button button-primary" href="mailto:sajidkhanlive@outlook.com">Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
          <div className="contact-links">
            {links.map(link => <a key={link.label} href={link.href} target={link.href.startsWith("https") ? "_blank" : undefined} rel={link.href.startsWith("https") ? "noopener noreferrer" : undefined}>
              <div><span>{link.label}</span><strong>{link.value}</strong></div><span aria-hidden="true">↗</span>
            </a>)}
          </div>
        </div>
      </section>
      <footer className="portfolio-container site-footer"><span>Sajid Khan · Full-stack developer &amp; team lead</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
