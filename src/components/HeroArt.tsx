import Image from "next/image";

function Face() {
  return (
    <g className="expression">
      <path className="eyes" d="M-50-64h21v52h-21zm79 0h21v52H29z" />
      <path d="M-72 7h17v18h-17zm17 18h17v13h-17zm17 13h76v14h-76zm76-13h17v13H38zM55 7h17v18H55z" />
    </g>
  );
}

export function HeroArt({ label }: { label: string }) {
  return (
    <a href="#desktop" className="computer" aria-label={label} title={label}>
      <span className="machine">
        <Image
          src="/images/jg-01.webp"
          alt=""
          width={1800}
          height={1440}
          preload
          unoptimized
          draggable={false}
        />
        <svg viewBox="0 0 1000 800" aria-hidden="true" fill="currentColor" className="screen">
          {/* The face follows the camera projection of the CRT's front glass. */}
          <g transform="matrix(1 .178 0 1.035 469 326)" fill="#fff">
            <Face />
          </g>
          <defs>
            <path id="glint" d="M0-51C3-12 8-5 46 0 8 4 4 9 0 51-4 9-8 4-46 0-8-5-3-12 0-51Z" />
          </defs>
          <g className="glints">
            <g transform="translate(178 197)">
              <use href="#glint" className="sparkle" />
            </g>
            <g transform="translate(116 263) scale(.43)">
              <use href="#glint" className="sparkle" />
            </g>
            <g transform="translate(881 395) scale(.81)">
              <use href="#glint" className="sparkle" />
            </g>
          </g>
        </svg>
      </span>
    </a>
  );
}
