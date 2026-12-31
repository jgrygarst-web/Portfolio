import type { ReactNode } from "react";

/** Authored vector still lifes. No external imagery is used on the page. */

export function HeroIllustration({ children }: { children?: ReactNode }) {
  return (
    <svg
      className="hero-svg"
      viewBox="0 0 1200 560"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-labelledby="hero-art-title hero-art-desc"
    >
      <title id="hero-art-title">Pracovní stůl s VR headsetem, modulárním náramkem a technickými výkresy</title>
      <desc id="hero-art-desc">
        Illustration of a drafting table: a VR headset on a cream sheet, an exploded modular
        bracelet on a teal sheet, CAD geometry and a yellow ruler.
      </desc>
      <defs>
        <linearGradient id="hero-desk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2733d" />
          <stop offset=".58" stopColor="#c9572d" />
          <stop offset="1" stopColor="#a94223" />
        </linearGradient>
        <linearGradient id="hero-paper" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stopColor="#fbf1dc" />
          <stop offset="1" stopColor="#e8d4b4" />
        </linearGradient>
        <linearGradient id="hero-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#256c63" />
          <stop offset="1" stopColor="#123d3b" />
        </linearGradient>
        <pattern id="hero-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#183a3c" strokeWidth=".7" opacity=".38" />
        </pattern>
        <pattern id="hero-ruler" width="44" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 20V6M11 20V11M22 20V6M33 20V11" stroke="#171717" strokeWidth="1" opacity=".55" />
        </pattern>
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".1" />
          </feComponentTransfer>
        </filter>
        <clipPath id="hero-sheet">
          <path d="M70 128 L694 64 L786 456 L126 506 Z" />
        </clipPath>
      </defs>

      <rect width="1200" height="560" fill="url(#hero-desk)" />
      <path d="M0 0h1200v70H0z" fill="#141314" opacity=".1" />
      <circle cx="1058" cy="92" r="150" fill="#f5c518" opacity=".15" />
      <circle cx="1058" cy="92" r="73" fill="#f5c518" opacity=".22" />
      <g opacity=".55" stroke="#f6ddbe" strokeWidth="1" aria-hidden="true">
        <path d="M0 476h1200M0 522h1200" />
        <path d="M930 0v560M985 0v560" opacity=".26" />
      </g>

      <g transform="translate(30 -18) rotate(-1)" aria-hidden="true">
        <path d="M820 36 L1136 66 L1097 510 L786 474 Z" fill="url(#hero-teal)" stroke="#141314" strokeWidth="2" />
        <path d="M846 65 L1104 91 L1071 468 L818 438 Z" fill="url(#hero-grid)" opacity=".8" />
        <g fill="#f7eedb" stroke="#141314" strokeWidth="2">
          <rect x="858" y="123" width="185" height="48" transform="rotate(5 858 123)" />
          <rect x="884" y="195" width="120" height="48" transform="rotate(5 884 195)" />
          <rect x="928" y="267" width="76" height="48" transform="rotate(5 928 267)" />
        </g>
        <g stroke="#f5c518" strokeWidth="1.5" fill="none">
          <path d="M842 123 L870 200 M1032 124 L1008 200 M1006 201 L1010 270 M996 270 L1004 320" />
          <circle cx="1043" cy="388" r="50" />
          <circle cx="1043" cy="388" r="35" />
          <path d="M1043 338v100M993 388h100" />
        </g>
        <g className="art-copy" fill="#f5c518" fontSize="10" letterSpacing="1.4">
          <text x="860" y="105">MODULE 01 / CORE</text>
          <text x="889" y="178">MODULE 02 / BLE</text>
          <text x="938" y="251">03 / NFC</text>
          <text x="846" y="412">WEARABLE SYSTEM / EXPLODED</text>
          <text x="846" y="428">SCALE 1:2 / FIELD NOTES</text>
        </g>
        <path d="M888 330c38-24 75-18 92 11" fill="none" stroke="#f6ddbe" strokeWidth="1" strokeDasharray="4 4" />
        <path d="M1043 388l-23-17" stroke="#141314" strokeWidth="2" />
      </g>

      <g clipPath="url(#hero-sheet)" aria-hidden="true">
        <rect x="30" y="30" width="820" height="520" fill="url(#hero-paper)" />
        <rect x="30" y="30" width="820" height="520" fill="url(#hero-grid)" opacity=".27" />
        <path d="M0 420 L830 350" stroke="#d3b88f" strokeWidth="1" />
        <path d="M0 448 L830 378" stroke="#d3b88f" strokeWidth="1" />
      </g>
      <path d="M70 128 L694 64 L786 456 L126 506 Z" fill="none" stroke="#141314" strokeWidth="2.5" />

      <g transform="translate(34 -30)" aria-hidden="true">
        <path d="M164 202 L190 170 L478 146 L502 182 L506 320 L240 352 L172 316 Z" fill="#1b2124" stroke="#141314" strokeWidth="2" />
        <path d="M172 316 L240 352 L506 320 L492 356 L246 388 L181 350 Z" fill="#9d7f5e" />
        <path d="M190 170 L228 192 L516 168 L478 146 Z" fill="#e9d7b7" />
        <path d="M502 182 L516 168 L522 320 L506 320 Z" fill="#2e5d5a" />
        <path d="M226 227 C278 208 407 197 470 213 L467 284 C410 270 286 279 232 299 Z" fill="#f2e3c9" opacity=".12" />
        <path d="M249 238 C300 222 402 214 455 227" fill="none" stroke="#f5c518" strokeWidth="2" opacity=".65" />
        <path d="M228 286 C299 267 406 259 468 274" fill="none" stroke="#f5c518" strokeWidth="2" opacity=".4" />
        <circle cx="285" cy="260" r="26" fill="#173b38" stroke="#f6ddbe" strokeWidth="2" />
        <circle cx="285" cy="260" r="14" fill="#f5c518" opacity=".8" />
        <circle cx="405" cy="244" r="26" fill="#173b38" stroke="#f6ddbe" strokeWidth="2" />
        <circle cx="405" cy="244" r="14" fill="#f5c518" opacity=".8" />
        <path d="M190 170 L220 92 C228 76 246 70 264 74 L390 89 C407 91 416 104 412 120 L399 184" fill="none" stroke="#141314" strokeWidth="12" />
        <path d="M220 92 L390 110" stroke="#f5c518" strokeWidth="3" opacity=".7" />
        <path d="M411 184 L504 202 C521 205 531 217 526 232 L520 254" fill="none" stroke="#141314" strokeWidth="10" />
        <path d="M184 176 C177 194 186 213 203 220" fill="none" stroke="#141314" strokeWidth="8" />
      </g>

      <g className="art-copy" fill="#141314" aria-hidden="true">
        <g fontSize="10" letterSpacing="1.6">
          <text x="88" y="106">FIG. 01 / SPEAKER FEEDBACK SYSTEM</text>
          <text x="88" y="121">UNITY / META QUEST 2 / 24 H</text>
          <text x="696" y="504">FIELD NOTES / JG 2026</text>
        </g>
        <path d="M88 92h228" stroke="#141314" strokeWidth="1" />
        <path d="M709 443v48h91" fill="none" stroke="#f5c518" strokeWidth="1" />
        <g transform="translate(706 443)" fill="#f5c518" fontSize="9" letterSpacing="1.2">
          <text x="0" y="-8">02 / WEARABLE</text>
        </g>
      </g>

      <g transform="translate(94 388) rotate(-5)" aria-hidden="true">
        <rect x="0" y="0" width="176" height="26" fill="#f5c518" stroke="#141314" strokeWidth="1.5" />
        <rect x="10" y="6" width="156" height="14" fill="url(#hero-ruler)" opacity=".8" />
        <text x="12" y="-9" className="art-copy" fontSize="9" letterSpacing="1.4" fill="#141314">MEASURE TWICE / BUILD ONCE</text>
      </g>

      <g transform="translate(572 428) rotate(-33)" aria-hidden="true">
        <rect x="0" y="0" width="12" height="168" fill="#141314" />
        <path d="M0 0h12l-6-25z" fill="#f3e6cf" stroke="#141314" strokeWidth="1" />
        <path d="M0 168h12v10H0z" fill="#d96432" />
        <path d="M3 0h2v168H3z" fill="#f5c518" opacity=".7" />
      </g>

      <g transform="translate(748 96)" aria-hidden="true">
        <path d="M0 34 32 0 76 20 44 54Z" fill="#f5c518" stroke="#141314" strokeWidth="1.5" />
        <path d="M32 0v54M0 34l44 20M76 20L44 54" fill="none" stroke="#141314" strokeWidth="1" />
        <text x="0" y="76" className="art-copy" fontSize="9" letterSpacing="1.3" fill="#f3e6cf">AXONOMETRIC / 03</text>
      </g>

      <g opacity=".85" aria-hidden="true">
        <path d="M815 355l34-23 54 16-8 43-52 13-28-29z" fill="#f2e3c9" stroke="#141314" strokeWidth="1.5" />
        <path d="M849 332v49M903 348l-52 33M815 355l56 26" fill="none" stroke="#141314" strokeWidth="1" />
        <circle cx="862" cy="375" r="14" fill="#d96432" opacity=".8" />
      </g>

      <rect width="1200" height="560" filter="url(#hero-grain)" opacity=".4" />
      <rect x=".75" y=".75" width="1198.5" height="558.5" fill="none" stroke="#141314" strokeWidth="1.5" />
      {children}
    </svg>
  );
}

export type ProjectArtKind = "vr" | "band" | "chat" | "cube" | "chip";

export function ProjectArt({ kind }: { kind: ProjectArtKind }) {
  if (kind === "band") {
    return (
      <svg className="project-svg" viewBox="0 0 640 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrace modulárního náramku">
        <rect width="640" height="380" fill="#1c5a54" />
        <rect x="62" y="44" width="516" height="272" fill="none" stroke="#f3e6cf" strokeWidth="1" opacity=".55" />
        <g fill="#f3e6cf" stroke="#141314" strokeWidth="2">
          <rect x="142" y="136" width="90" height="66" />
          <rect x="248" y="120" width="64" height="98" />
          <rect x="328" y="148" width="76" height="58" />
          <rect x="420" y="126" width="54" height="76" />
        </g>
        <g fill="#d96432">
          <rect x="154" y="150" width="66" height="14" />
          <rect x="260" y="134" width="40" height="14" />
          <rect x="340" y="162" width="52" height="14" />
          <rect x="432" y="140" width="30" height="14" />
        </g>
        <path d="M232 168h16M312 168h16M404 168h16" stroke="#f5c518" strokeWidth="2" />
        <circle cx="500" cy="74" r="38" fill="none" stroke="#f5c518" strokeWidth="1.4" />
        <path d="M500 36v76M462 74h76" stroke="#f5c518" opacity=".4" />
        <text x="74" y="290" className="art-copy" fontSize="10" letterSpacing="1.6" fill="#f3e6cf">WEARABLE SYSTEM / MODULES 01-04</text>
        <text x="74" y="306" className="art-copy" fontSize="8" letterSpacing="1.2" fill="#f5c518">BLE / NFC / SOLAR</text>
      </svg>
    );
  }
  if (kind === "chat") {
    return (
      <svg className="project-svg" viewBox="0 0 640 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrace AI chatbota propojeného s e-shopem">
        <rect width="640" height="380" fill="#e9d7b7" />
        <g stroke="#141314" opacity=".35">
          <path d="M0 95h640M0 190h640M0 285h640M160 0v380M320 0v380M480 0v380" />
        </g>
        <rect x="72" y="70" width="244" height="86" fill="#f3e6cf" stroke="#141314" strokeWidth="2" />
        <rect x="340" y="146" width="224" height="70" fill="#f5c518" stroke="#141314" strokeWidth="2" />
        <rect x="102" y="230" width="292" height="64" fill="#1c5a54" stroke="#141314" strokeWidth="2" />
        <circle cx="104" cy="114" r="8" fill="#d96432" />
        <circle cx="406" cy="182" r="8" fill="#141314" />
        <path d="M104 140h150M104 114h118M368 184h150M102 256h170M102 274h126" stroke="#141314" strokeWidth="5" opacity=".7" />
        <path d="M510 86 548 116 510 146 472 116Z" fill="#d96432" stroke="#141314" strokeWidth="1.5" />
        <text x="72" y="334" className="art-copy" fontSize="10" letterSpacing="1.5" fill="#141314">AI / COMMERCE / CONVERSATION</text>
      </svg>
    );
  }
  if (kind === "cube" || kind === "chip") {
    return (
      <svg className="project-svg" viewBox="0 0 640 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrace 3D modelů a renderů">
        <rect width="640" height="500" fill="#d96432" />
        <path d="M82 326 202 258 322 326 322 470 202 500 82 448Z" fill="#f3e6cf" stroke="#141314" strokeWidth="2" />
        <path d="M322 326 442 258 562 326 562 460 442 500 322 470Z" fill="#1c5a54" stroke="#141314" strokeWidth="2" />
        <path d="M202 258 322 190 442 258 322 326Z" fill="#f5c518" stroke="#141314" strokeWidth="2" />
        <path d="M322 190v136M202 258v190M442 258v200" stroke="#141314" opacity=".45" />
        <ellipse cx="322" cy="326" rx="280" ry="90" fill="none" stroke="#f3e6cf" strokeWidth="1.5" strokeDasharray="5 5" transform="rotate(-10 322 326)" />
        <circle cx="506" cy="98" r="58" fill="#f5c518" />
        <circle cx="506" cy="98" r="34" fill="#c9572d" />
        <text x="52" y="468" className="art-copy" fontSize="10" letterSpacing="1.5" fill="#141314">BLENDER / MODEL / MATERIAL / RENDER</text>
      </svg>
    );
  }
  return (
    <svg className="project-svg" viewBox="0 0 640 540" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrace VR kouče No-prez">
      <rect width="640" height="540" fill="#c9572d" />
      <path d="M35 95 410 40 574 410 120 505Z" fill="#f3e6cf" />
      <path d="M35 95 410 40 574 410 120 505Z" fill="none" stroke="#141314" strokeWidth="2" />
      <g stroke="#1c5a54" opacity=".5">
        <path d="M80 140 500 380M140 80 530 300M195 53 548 240" />
        <path d="M210 110 320 435M330 92 430 410M440 76 548 380" />
      </g>
      <path d="M160 220 212 178 446 158 470 200 476 324 238 352 168 316Z" fill="#141314" />
      <path d="M168 316 238 352 476 324 464 364 244 392 178 352Z" fill="#a37c56" />
      <circle cx="248" cy="260" r="24" fill="#1c5a54" stroke="#f3e6cf" strokeWidth="3" />
      <circle cx="400" cy="244" r="24" fill="#1c5a54" stroke="#f3e6cf" strokeWidth="3" />
      <path d="M212 178 236 84 430 68 446 158" fill="none" stroke="#141314" strokeWidth="13" />
      <path d="M470 198 562 214" stroke="#141314" strokeWidth="9" />
      <circle cx="515" cy="114" r="82" fill="#f5c518" />
      <circle cx="515" cy="114" r="54" fill="#d96432" />
      <text x="40" y="488" className="art-copy" fontSize="10" letterSpacing="1.8" fill="#141314">NO-PREZ / VR COACH / 24H</text>
      <text x="40" y="504" className="art-copy" fontSize="8" letterSpacing="1.2" fill="#141314">UNITY / META QUEST 2</text>
    </svg>
  );
}

export type ToolKind = "unity" | "node" | "blender" | "next" | "zwcad" | "java" | "proxmox" | "cloudflare";

export function ToolMark({ kind }: { kind: ToolKind }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 22,
    height: 22,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };
  switch (kind) {
    case "unity":
      return (
        <svg {...common}>
          <path d="m12 2 8 4.6v9.2L12 21l-8-5.2V6.6L12 2Z" />
          <path d="m12 2 4 2.3-4 2.4-4-2.4L12 2ZM4 6.6l4 2.3v5.4L4 16.6M20 6.6l-4 2.3v5.4l4 2.3M12 21v-8.8M8 8.9l-4-2.3M16 8.9l4-2.3" />
        </svg>
      );
    case "node":
      return (
        <svg {...common}>
          <path d="m12 2 8.5 5v10L12 22l-8.5-5V7L12 2Z" />
          <path d="M8.5 9.5v5.2c0 1.1.9 1.8 2 1.8s2-.7 2-1.8V7.8" />
        </svg>
      );
    case "blender":
      return (
        <svg {...common}>
          <circle cx="11" cy="12" r="6.5" />
          <path d="M4 4h16M17 8l4 4-4 4M11 5.5v13M4.5 12h13" />
        </svg>
      );
    case "next":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8 16V8l8 8V8" />
        </svg>
      );
    case "zwcad":
      return (
        <svg {...common}>
          <path d="M4 4h16v16H4z" />
          <path d="m4 20 16-16M8 4v16M4 8h16" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "proxmox":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="6" />
          <rect x="3" y="14" width="18" height="6" />
          <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg {...common}>
          <path d="M6.5 18h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 8.5 3.8 3.8 0 0 0 6.5 18Z" />
        </svg>
      );
    case "java":
      return (
        <svg {...common}>
          <path d="M8 5c3-2 5 0 3 2s-4 3-2 5" />
          <path d="M14 4c2 1 2 3 0 4" />
          <path d="M6 15h12v2a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-2Z" />
          <path d="M9 10h6" />
        </svg>
      );
  }
}

export function CrosshairOverlay() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="crosshair" aria-hidden="true">
      <path d="M0 50h100M50 0v100" />
      <circle cx="50" cy="50" r="3.2" />
    </svg>
  );
}
