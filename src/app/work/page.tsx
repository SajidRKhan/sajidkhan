import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import ProjectArchive from "@/components/sections/ProjectArchive";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Sajid Khan",
  description: "Explore Sajid Khan's web applications, e-commerce platforms and business software projects.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main className="portfolio-container archive-page" id="top">
        <Link className="text-link" href="/">← Back home</Link>
        <div className="archive-header"><p className="eyebrow">Project archive · {projects.length} projects</p><h1>Software that solves<br /><em>real problems.</em></h1><p>Explore web applications, e-commerce systems and business platforms I&apos;ve worked on.</p></div>
        <ProjectArchive />
        <div className="panel archive-cta"><h2>Have a project in mind?</h2><Link className="button button-primary" href="/#contact">Let&apos;s talk ↗</Link></div>
      </main>
    </>
  );
}
