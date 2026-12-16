import { Github, ExternalLink, ImageIcon } from "lucide-react";
import Section from "./Section.jsx";
import { projects } from "../data/content.js";

function ProjectCard({ project }) {
  const { title, badge, tags, description, points, experience, status, github, demo, demoLabel, image } = project;
  const linkClass = "inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent";

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface">
      {image ? (
        <img src={image} alt={`${title} screenshot`} loading="lazy" className="h-44 w-full object-cover" />
      ) : (
        <div className="flex h-44 flex-col items-center justify-center gap-2 border-b border-line text-muted">
          <ImageIcon size={28} />
          <span className="font-mono text-xs">screenshot placeholder</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-md border border-accent/40 px-2 py-0.5 text-xs text-accent">{badge}</span>
        <h3 className="mt-3 text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-muted">
          {points.map((p) => <li key={p}>{p}</li>)}
        </ul>
        {experience && <p className="mt-4 text-sm text-muted">{experience}</p>}
        {status && <p className="mt-4 text-sm font-medium text-text">{status}</p>}
        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((t) => <li key={t} className="rounded-md bg-bg px-2 py-1 font-mono text-xs text-muted">{t}</li>)}
        </ul>
        <div className="mt-auto flex gap-5 pt-6">
          {github && <a href={github} target="_blank" rel="noreferrer" className={linkClass}><Github size={16} /> GitHub</a>}
          {demo && <a href={demo} target="_blank" rel="noreferrer" className={linkClass}><ExternalLink size={16} /> {demoLabel || "Live demo"}</a>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </Section>
  );
}
