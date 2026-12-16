import { Github, Linkedin } from "lucide-react";
import { profile } from "../data/content.js";

export default function SocialLinks() {
  const links = [
    { label: "GitHub", href: profile.github, Icon: Github },
    { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  ].filter((l) => l.href);

  return (
    <div className="flex items-center gap-4">
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-muted transition-colors hover:text-accent">
          <Icon size={22} />
        </a>
      ))}
    </div>
  );
}
