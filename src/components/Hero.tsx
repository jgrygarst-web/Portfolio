import type { Content } from "@/content/types";
import { site } from "@/content/site";
import { DesktopIcon } from "./DesktopIcon";
import { HeroArt } from "@/components/HeroArt";
import { ArrowUpRight } from "@/components/icons";

export function Hero({ c }: { c: Content }) {
  const [first, last] = site.name.split(" ");
  const github = site.socials.find((s) => s.icon === "github");
  return (
    <section id="top" className="wrap hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="greeting">
          <svg
            viewBox="0 0 32 32"
            width="30"
            height="30"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m10.5 19.2-5.3-8a2 2 0 0 1 3.3-2.3l5.2 7.2-6.4-9.9a2 2 0 0 1 3.4-2.1l6.5 9.8L12 5.4a2 2 0 0 1 3.4-2.1L22.5 14l-.6-4.4c-.5-3.9 3.1-4.5 4-1.2l2 8.3c1.5 6-1.1 10-5.1 12.1-4 2.2-9.3 1.2-12.5-2.5L4 18.9c-1.8-2.4 1.2-4.8 3.1-2.9l3.4 3.2Z" />
            <path d="M22.5 14c-3.9.9-6.9 4.2-5.9 8.5M2 23l2.2 2.9M5 28l1.2 1.1M22 1.5c2.3-.1 5 1.4 6.2 3.1" />
          </svg>
          {c.hero.greeting}
        </p>
        <h1 id="hero-title">
          {first}{" "}
          <span>
            {last}
            <i>.</i>
          </span>
        </h1>
        <p className="hero-intro">{c.hero.intro}</p>
        <div className="hero-actions">
          <a className="btn btn-blue" href="#projects">
            <DesktopIcon name="projects" />
            {c.hero.ctaProjects}
          </a>
          {github && (
            <a className="btn btn-outline" href={github.href} target="_blank" rel="noopener noreferrer">
              <DesktopIcon name="github" /> GitHub <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
      <HeroArt label={c.hero.open} />
    </section>
  );
}
