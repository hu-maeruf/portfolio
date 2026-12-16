import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { profile } from "../data/content.js";

const links = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const linkClass = "text-sm text-muted transition-colors hover:text-text";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Main">
        <a href="#home" className="font-mono text-base font-medium text-accent">{profile.logo}</a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className={linkClass}>{l}</a></li>
          ))}
          <li>
            <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-md border border-accent px-3 py-1.5 text-sm text-accent transition-colors hover:bg-accent hover:text-white">
              <Download size={15} /> Download CV
            </a>
          </li>
        </ul>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <ul className="space-y-4 border-t border-line px-6 py-4 md:hidden">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className={linkClass}>{l}</a></li>
          ))}
          <li><a href={profile.cv} download className="text-sm text-accent">Download CV</a></li>
        </ul>
      )}
    </header>
  );
}
