import Section from "./Section.jsx";
import { about, profile, interests } from "../data/content.js";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-4 text-muted md:col-span-3">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="space-y-6 md:col-span-2">
          <div className="rounded-lg border border-line bg-surface p-6">
            <h3 className="font-medium">Career objective</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{profile.objective}</p>
          </div>
          <div>
            <h3 className="font-medium">Areas of interest</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {interests.map((i) => <li key={i} className="rounded-md border border-line px-3 py-1 text-sm text-muted">{i}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
