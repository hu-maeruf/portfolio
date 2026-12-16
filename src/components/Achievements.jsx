import { Trophy, ExternalLink } from "lucide-react";
import Section from "./Section.jsx";
import { achievements } from "../data/content.js";

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements and competitions">
      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map(({ title, points, link }) => (
          <div key={title} className="rounded-lg border border-line bg-surface p-6">
            <Trophy size={20} className="text-accent" />
            <h3 className="mt-3 text-lg font-semibold">{title}</h3>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted">
              {points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            {link && (
              <a href={link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
                <ExternalLink size={16} /> Competition page
              </a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
