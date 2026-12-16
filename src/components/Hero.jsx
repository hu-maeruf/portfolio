import { profile } from "../data/content.js";
import SocialLinks from "./SocialLinks.jsx";

const snippet = `const engineer = {
  focus: ["Backend", "AI integration"],
  stack: ["Node.js", "FastAPI", "PostgreSQL"],
  learning: true,
};`;

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="hero-rise">
          <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{profile.name}</h1>
          <p className="mt-4 text-lg text-muted">{profile.title}</p>
          <p className="mt-6 max-w-xl text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90">View My Projects</a>
            <a href="#contact" className="rounded-md border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent">Contact Me</a>
          </div>
          <div className="mt-8"><SocialLinks /></div>
        </div>

        <div className="hero-rise hidden rounded-lg border border-line bg-surface md:block" style={{ animationDelay: "0.15s" }} aria-hidden="true">
          <div className="flex gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-line" /><span className="h-3 w-3 rounded-full bg-line" /><span className="h-3 w-3 rounded-full bg-line" />
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-sm leading-7 text-muted">{snippet}</pre>
        </div>
      </div>
    </section>
  );
}
