import { Code, Layout, Server, Database, ShieldCheck, Wrench } from "lucide-react";
import Section from "./Section.jsx";
import { skillGroups } from "../data/content.js";

const icons = { Code, Layout, Server, Database, ShieldCheck, Wrench };

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, icon, items }) => {
          const Icon = icons[icon];
          return (
            <div key={title} className="rounded-lg border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <Icon size={20} className="text-accent" />
                <h3 className="font-medium">{title}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {items.map((s) => (
                  <li key={s.name}>
                    {s.name}
                    {s.note && <span className="ml-2 text-xs text-accent">{s.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
