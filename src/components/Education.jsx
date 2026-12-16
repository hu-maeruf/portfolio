import { GraduationCap } from "lucide-react";
import Section from "./Section.jsx";
import { education } from "../data/content.js";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="flex max-w-xl gap-4 rounded-lg border border-line bg-surface p-6">
        <GraduationCap size={24} className="mt-1 shrink-0 text-accent" />
        <div>
          <h3 className="font-semibold">{education.degree}</h3>
          <p className="mt-1 text-muted">{education.institution}</p>
          <p className="text-sm text-muted">{education.location}</p>
          <p className="mt-3 text-sm text-accent">{education.level}</p>
        </div>
      </div>
    </Section>
  );
}
