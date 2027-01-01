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
          <path
            className="sparkle"
            d="M186 159h13v30h14v13h26v13h-26v13h-14v30h-13v-30h-14v-13h-26v-13h26v-13h14Z"
          />
          <path d="M122 249h10v17h16v10h-16v17h-10v-17h-16v-10h16Z" />
          <path
            className="sparkle"
            d="M868 364h12v24h12v12h23v12h-23v12h-12v24h-12v-24h-12v-12h-23v-12h23v-12h12Z"
          />
        </svg>
      </span>
    </a>
  );
}
