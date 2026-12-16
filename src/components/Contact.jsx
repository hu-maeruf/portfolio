import { Mail, Github, Linkedin } from "lucide-react";
import Section from "./Section.jsx";
import { profile } from "../data/content.js";

export default function Contact() {
  const rows = [
    { label: "Email", value: profile.email || "[INSERT EMAIL]", href: profile.email && `mailto:${profile.email}`, Icon: Mail },
    { label: "GitHub", value: profile.github || "[INSERT GITHUB PROFILE]", href: profile.github, Icon: Github },
    { label: "LinkedIn", value: profile.linkedin || "[INSERT LINKEDIN PROFILE]", href: profile.linkedin, Icon: Linkedin },
  ];

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-muted">I&apos;m looking for internship and entry-level opportunities. Feel free to reach out.</p>
      <ul className="mt-8 max-w-xl space-y-3">
        {rows.map(({ label, value, href, Icon }) => (
          <li key={label} className="flex items-center gap-4 rounded-lg border border-line bg-surface px-5 py-4">
            <Icon size={20} className="text-accent" />
            {href ? (
              <a href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" className="break-all text-sm transition-colors hover:text-accent">{value}</a>
            ) : (
              <span className="text-sm text-muted">{value}</span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
