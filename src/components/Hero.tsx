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
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <defs>
              <radialGradient id="buddy" cx=".35" cy=".2" r=".8">
                <stop stopColor="#ebffbc" />
                <stop offset=".33" stopColor="#99e75c" />
                <stop offset=".75" stopColor="#44ac2e" />
                <stop offset="1" stopColor="#288219" />
              </radialGradient>
            </defs>
            <ellipse cx="16" cy="28.4" rx="12.5" ry="2.6" fill="#12275f" opacity=".2" />
            <g fill="url(#buddy)" stroke="#247721">
              <path d="M12 14C6 16 4 22 4 25.5c0 5 24 5 24 0 0-3.5-2-9.5-8-11.5Z" />
              <circle cx="16" cy="9.5" r="8" />
            </g>
            <ellipse
              cx="14"
              cy="5.6"
              rx="4"
              ry="2"
              fill="#fff"
              opacity=".63"
              transform="rotate(-17 14 5.6)"
            />
            <path
              d="M12 17q-4 2-5 7"
              fill="none"
              stroke="#d7ffb0"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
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
