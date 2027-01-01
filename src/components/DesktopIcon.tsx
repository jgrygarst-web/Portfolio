import { useId, type ReactNode } from "react";
import { GithubIcon } from "./icons";

export type DesktopIconName =
  "projects" | "clients" | "competitions" | "about" | "skills" | "contact" | "github" | "start";

type Light = "down" | "right" | "diagonal" | "radial";

export function DesktopIcon({ name }: { name: DesktopIconName }) {
  const id = useId();
  const paints: ReactNode[] = [];
  function paint(colors: string[], light: Light = "down") {
    const key = id + "-" + paints.length;
    const stops = colors.map((color, i) => (
      <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />
    ));
    paints.push(
      light === "radial" ? (
        <radialGradient key={key} id={key} cx=".32" cy=".24" r=".8">
          {stops}
        </radialGradient>
      ) : (
        <linearGradient key={key} id={key} x2={light === "down" ? 0 : 1} y2={light === "right" ? 0 : 1}>
          {stops}
        </linearGradient>
      ),
    );
    return "url(#" + key + ")";
  }

  const metal = () => paint(["#fff", "#e7f2ff", "#94aad0", "#6c7d9c"], "diagonal");
  const gold = () =>
    paint(["#ba6205", "#ffcb29", "#fffbc1", "#ffdf36", "#ed9500", "#9d4700", "#ffc529"], "right");
  const shine = () => paint(["#fff", "#ffffff00"]);
  let art: ReactNode;

  switch (name) {
    case "projects":
      art = (
        <>
          <path
            d="M3 51 2 14q0-2 2-2l14-3q3-.5 4 1l4 4 24-5q3-.6 3 2l1 34L8 56q-5 1-5-5Z"
            fill={paint(["#ffe575", "#e59416", "#ad5304"])}
            stroke="#9e5708"
            strokeWidth="1.3"
          />
          <path d="M4 48V14l15-3 6 5 26-5" fill="none" stroke="#fff9b4" strokeWidth="1.7" />
          <path d="m8 48 1-28 37-9v30Z" fill="#d9e3f7" stroke="#677990" />
          <path d="m10 46 2-24 39-10-2 27Z" fill="#fff" stroke="#859bbb" />
          <path
            d="M13 44 17 19l37-9-3 29Z"
            fill={paint(["#3098f4", "#1164c6", "#163d99"], "diagonal")}
            stroke="#244882"
          />
          <path
            d="m20 21 29-7-2 15-30 6Zm4 7 1-5 8-2-.5 6-7 2m4-1-.5 4m8-12 8-2-1 6-7 2Zm-1 3 7-2"
            stroke="#baf3ff"
            fill="none"
            strokeWidth=".95"
          />
          <path
            d="M5 55q2-1 3-5l6-19q.6-2 3-2.5L59 19q3-.6 2 3L52 48q-.4 1.5-2.4 1.9L9 58q-3 .5-4-3Z"
            fill={paint(["#fff7b2", "#ffe779", "#ffcc3d", "#f0a221"], "diagonal")}
            stroke="#a96007"
            strokeWidth="1.25"
          />
          <path d="m8 55 8-24 43-10" fill="none" stroke="#fffcc6" strokeWidth="2" />
          <path d="M10 55 49 47l9-23-8 24Z" fill="#ffe991" />
        </>
      );
      break;
    case "clients":
      art = (
        <>
          <circle
            cx="29"
            cy="29"
            r="26.5"
            fill={paint(["#bdeaff", "#48b5ff", "#1177ea", "#1141b2", "#09266d"], "radial")}
            stroke="#0a336c"
            strokeWidth="1.3"
          />
          <g
            fill={paint(["#edffb7", "#90dc52", "#4ba623", "#1e7729"], "diagonal")}
            stroke="#145984"
            strokeWidth=".8"
          >
            <path d="M28 3q-10 0-17 7l2 3 5-1 2 2-4 3-2 5 3 3 2-2 2 3 3-3 2-1 1-4 5-1 1-3-7-4 3-3 4-2Z" />
            <path d="m13 19-1 5 2 6 6 3 2 4 3-1-2-3-3-1-2-4-4-3Z" />
            <path d="m22 35 4-2 6 3 3 4-4 4-1 4-5 4 1-6-3-3-2-4Z" />
            <path d="m34 6-3 3 4 4 5-1-1 4-3 2 1 4 4-1 2 2 2-3 6-2-3-6-5-4Z" />
            <path d="m35 23-4 5 2 6 5-1 2 8 4 1 5-8 4-3-5-2-1-4-6-1-1-2Z" />
          </g>
          <g fill="none" stroke="#d3faff" strokeWidth=".8" opacity=".58" transform="rotate(18 29 29)">
            <ellipse cx="29" cy="29" rx="14" ry="26" />
            <path d="M3 29h52M8 14q21 6 42 0M8 44q21-6 42 0M29 3v52" />
          </g>
          <circle cx="29" cy="29" r="25.4" fill="none" stroke="#97e2ff" strokeOpacity=".7" />
          <ellipse
            cx="23"
            cy="17"
            rx="18"
            ry="10"
            transform="rotate(-27 23 17)"
            fill={shine()}
            opacity=".74"
          />
          <path
            d="m34 27 26 13-11 3 11 12-7 6-10-14-6 10Z"
            fill="#092557"
            opacity=".5"
            transform="translate(-1 1)"
          />
          <path
            d="m34 26 27 13-12 3 11 12-7 6-10-14-6 10Z"
            fill={metal()}
            stroke="#102250"
            strokeWidth="1.8"
          />
          <path d="m38 50-2-21 20 9-11 3 11 14" stroke="white" fill="none" strokeWidth="1.3" />
        </>
      );
      break;
    case "competitions":
      art = (
        <>
          <path
            d="M17 49h30l3 4v6H14v-6Z"
            fill={paint(["#5e78a3", "#222d50", "#081735", "#485473"], "right")}
            stroke="#151e3c"
            strokeWidth="1.6"
          />
          <path d="M17 49h30l3 4H14Z" fill={metal()} stroke="#404a66" />
          <path d="M23 53h18v5H23Z" fill={gold()} stroke="#83541e" />
          <path
            d="M28 34q4 10-7 12l-2 4h26l-2-4q-11-2-7-12Z"
            fill={gold()}
            stroke="#944802"
            strokeWidth="1.4"
          />
          <path d="M22 46h20M20 49h23" stroke="#fffbae" strokeWidth="1.5" />
          {[false, true].map((flip) => (
            <g key={String(flip)} transform={flip ? "translate(64) scale(-1 1)" : undefined}>
              <path
                d="M19 11 7 10q-4 0-3 6 2 13 18 15l-1-5Q9 23 9 15l10 1Z"
                fill={gold()}
                stroke="#974501"
                strokeWidth="1.4"
              />
              <path d="M17 12H7Q4 18 12 25" stroke="#fff9a4" strokeWidth="1.7" fill="none" />
            </g>
          ))}
          <path d="M15 8q1 23 13 28h8Q48 31 49 8Z" fill={gold()} stroke="#9f5200" strokeWidth="1.4" />
          <path d="M19 11q2 15 7 18l-3-18Z" fill="#fffadc" opacity=".83" />
          <path d="M15 10q17 7 34 0" fill="none" stroke="#fffcbe" strokeWidth="1.7" />
          <ellipse cx="32" cy="8" rx="18" ry="4.3" fill={gold()} stroke="#994704" strokeWidth="1.2" />
          <ellipse
            cx="32"
            cy="8"
            rx="15.7"
            ry="2.5"
            fill={paint(["#8e3d04", "#ffae00"], "right")}
            stroke="#fff397"
          />
          <path
            d="m32 15 2.4 5.2 5.8.6-4.3 4 .9 5.7-4.8-2.8-5 2.8 1.2-5.7-4.4-4 5.8-.6Z"
            fill={paint(["#fffdd1", "#ffe257", "#e48400"])}
            stroke="#bf6c00"
            strokeWidth="1.1"
          />
          <rect x="26" y="35" rx="2" width="12" height="4" fill={gold()} stroke="#a75800" />
          <path d="m18 2 1.5 5.5L25 9l-5.5 1.5L18 16l-1.5-5.5L11 9l5.5-1.5Z" fill="white" />
        </>
      );
      break;
    case "about":
      art = (
        <g stroke="#354d73" strokeWidth="1.15">
          <path d="M4 44 20 35l40 5-1 13-16 8-39-5Z" fill={metal()} />
          <path d="m4 44 39 5 17-9-40-5Z" fill="#e1edfc" />
          <path d="M43 49v12l16-8 1-13Z" fill={paint(["#97b1d1", "#576982"], "diagonal")} />
          <path d="M6 46 41 50.5" stroke="white" />
          <path d="m9 49 16 2v3L9 52Z" fill="#1e3755" />
          <path d="m10 50 14 2" stroke="#8098b4" />
          <circle cx="37" cy="55" r="2" fill="#b9ff43" />
          <path d="m29 54 3 .4" stroke="#087e36" strokeWidth="2.5" />
          <path d="M15 44q6-3 6-8l20 2q-3 3 1 6l-7 3Z" fill={metal()} />
          <path d="M5 9q0-2 3-3l11-4 35 5q3 .4 3 4l-1 20-12 11-2 1-34-4q-3-.4-3-4Z" fill={metal()} />
          <path d="M41 11 55 7q3 1 2 6l-1 18-12 11Z" fill={paint(["#9db8d9", "#4e6487"], "diagonal")} />
          <path d="M5 10q0-4 4-3l31 3q4 0 4 5v24q0 5-4 4L9 39q-4 0-4-5Z" fill={metal()} />
          <path d="M6.5 34V11q0-3 3-2.5L40 12" fill="none" stroke="white" strokeWidth="1.8" />
          <path
            d="M10 14q0-3 4-3l22 2.5q3 .5 3 4v16q0 3-4 2.5L13 33q-3-.3-3-4Z"
            fill={paint(["#95dfff", "#348dff", "#1552ca", "#0c266e"], "radial")}
            stroke="#294065"
            strokeWidth="2"
          />
          <path d="M12 19q-1-7 3-6l20 2Q21 17 12 29Z" fill={shine()} stroke="none" />
          <path d="M10 33q1 2 4 2l21 2.5q5 .5 6-3" stroke="#e1f4ff" fill="none" />
          <path d="m34 39 3 .5" stroke="#375079" strokeWidth="2.4" />
          <path d="m34 38.8 2 .3" stroke="#b2fb44" strokeWidth="1.5" />
          <path d="m47 17 7-3m-7 6 7-3m-7 6 7-3m-7 6 7-3m-7 6 7-3" stroke="#445a7e" strokeLinecap="round" />
        </g>
      );
      break;
    case "skills":
      art = (
        <>
          <g transform="translate(4 2.5) scale(.92) rotate(-44 32 32)">
            <path
              d="M29 12h6v22h-6Z"
              fill={paint(["#552400", "#ed9f4d", "#ffd073", "#834100"], "right")}
              stroke="#62340d"
            />
            <path
              d="M27 29h10l1 31q0 5-6 5t-6-5Z"
              fill={paint(["#b73200", "#ff8435", "#ffd38e", "#ff6f1e", "#c43708", "#8b290a"], "right")}
              stroke="#752601"
              strokeWidth="1.5"
            />
            <rect x="26" y="27" width="12" height="6" rx="1" fill={metal()} stroke="#283853" />
            <path d="M27 29h10" stroke="white" />
            <path d="M26 56h12m-12 3h12" stroke="#712205" strokeOpacity=".7" strokeWidth="1.7" />
            <path
              d="M14 1h7l1 3q4 1 5-2h10q10 .5 15 13-7-6-15-4v3H27q-2-4-5-3l-1 3h-7Z"
              fill={metal()}
              stroke="#23334d"
              strokeWidth="1.5"
            />
            <path d="M15 8h6q3 2 6 0h9q9-2 15 6-7-5-14-3v3H27q-2-4-5-3l-1 3h-6Z" fill="#324867" />
            <path d="M15 3h5m8 1h9q5 0 8 3" fill="none" stroke="#fff" strokeWidth="1.7" />
            <path d="M21 2v10m6-10v10" stroke="#2f4466" />
          </g>
          <g transform="translate(1 1) scale(.97) rotate(44 32 32)">
            <path
              d="M27 17C17 12 20 1 27-2v11l5 3 5-3V-2c7 3 10 14 0 19L36 48q0 2 3 5c4 7 0 14-7 14s-11-7-7-14q3-3 3-5Z"
              fill={paint(["#a6bfe6", "#fff", "#deebfc", "#839bc2", "#506284", "#a4b7d6"], "right")}
              stroke="#273d5d"
              strokeWidth="1.5"
            />
            <path d="M25 2q-7 9 4 14l1 33q0 2-3 5-4 5 0 9" fill="none" stroke="white" strokeWidth="1.8" />
            <path d="m31 21 3-1v27l-3 1Z" fill="#5c7194" stroke="#bacde8" strokeWidth=".7" />
            <path d="m32 54 4 2v5l-4 2-4-2v-5Z" fill="#355373" stroke="#f4faff" strokeWidth="1.4" />
            <path d="m28 60 4 2 4-2" stroke="#7895c2" strokeWidth="1.4" fill="none" />
            <path d="M27 8v1l5 3 5-3V0" fill="none" stroke="#536682" strokeWidth="1.7" />
          </g>
        </>
      );
      break;
    case "contact":
      art = (
        <g transform="rotate(-8 32 32)">
          <path
            d="M5 24 29 6q3-2 6 0l24 18v30H5Z"
            fill={paint(["#ffd067", "#c57916", "#9f4a02"])}
            stroke="#7f430c"
            strokeWidth="1.6"
          />
          <path
            d="M11 40V7q0-2 2-2h38q2 0 2 2v33Z"
            fill={paint(["#fff", "#f2faff", "#acc8ed"], "diagonal")}
            stroke="#47638e"
            strokeWidth="1.3"
          />
          <path d="M13 38V7h38" stroke="white" strokeWidth="2" fill="none" />
          <g
            stroke={paint(["#52acff", "#0861d3", "#0b348e"])}
            strokeWidth="3.6"
            fill="none"
            strokeLinecap="round"
          >
            <path d="M38 17l-2 8q-1 5 4 3c7-3 6-17-6-17-15-1-20 21-4 23q5 1 9-1" />
            <ellipse cx="31.5" cy="22.5" rx="4.8" ry="5.9" transform="rotate(25 31.5 22.5)" />
          </g>
          <path
            d="m5 24 25 16q2 1 4 0l25-16v31q0 2-2 2H7q-2 0-2-2Z"
            fill={paint(["#ffef9d", "#ffd152", "#ed9309"], "diagonal")}
            stroke="#8e5005"
            strokeWidth="1.4"
          />
          <path d="M7 54V28l20 13m9-1 21-13" stroke="#fff7c0" strokeWidth="1.8" fill="none" />
          <path
            d="m5 55 23-17q4-3 8 0l23 17q0 2-2 2H7q-2 0-2-2Z"
            fill={paint(["#fff6b8", "#ffdb69", "#f3ac25"])}
            stroke="#ad6508"
            strokeWidth="1.2"
          />
          <path d="m8 55 21-16q3-2 6 0l21 16" stroke="#fff5bb" strokeWidth="1.7" fill="none" />
        </g>
      );
      break;
    case "github":
      art = (
        <>
          <circle
            cx="32"
            cy="33"
            r="28"
            fill={paint(["#f2fcff", "#acc1e2", "#576b90", "#263858"], "diagonal")}
            stroke="#122d60"
            strokeWidth="1.7"
          />
          <circle
            cx="31"
            cy="31"
            r="26.5"
            fill={paint(["#fbfdff", "#6e93cc", "#d0e4ff", "#fff"], "diagonal")}
            stroke="#a9c5e1"
            strokeWidth="1.4"
          />
          <circle
            cx="31"
            cy="31"
            r="24"
            fill={paint(["#467acf", "#1c3e80", "#101f4a", "#040b1e"], "radial")}
            stroke="#122c58"
            strokeWidth="1.6"
          />
          <GithubIcon x="10" y="10" width="42" height="42" color="#f6fbff" />
          <ellipse
            cx="28"
            cy="19"
            rx="17"
            ry="9.5"
            fill={shine()}
            opacity=".65"
            transform="rotate(-17 28 19)"
          />
          <path d="M14 14A24 24 0 0 1 46 12" fill="none" stroke="white" strokeWidth="1.5" />
          <path d="M18 53q16 9 30-3" stroke="#e1efff" fill="none" />
        </>
      );
      break;
    case "start":
      art = (
        <g transform="translate(8 1) skewX(-11)" strokeWidth=".9">
          <path
            d="M4 10Q16 3 29 8v21Q16 24 4 31Z"
            fill={paint(["#e5370c", "#ff8540", "#ee4617", "#c62608"], "right")}
            stroke="#972309"
          />
          <path
            d="M32 9q13 6 25-1v21q-12 7-25 1Z"
            fill={paint(["#529b09", "#8acf0e", "#b5ef50", "#65b406"], "right")}
            stroke="#437806"
          />
          <path
            d="M4 34q12-7 25-2v21Q16 48 4 55Z"
            fill={paint(["#1068d8", "#53bfff", "#1787e5", "#0744ad"], "right")}
            stroke="#093b90"
          />
          <path
            d="M32 33q13 6 25-1v21q-12 7-25 1Z"
            fill={paint(["#ec9300", "#ffcd18", "#fff054", "#ffbb04"], "right")}
            stroke="#b87703"
          />
          <path
            d="M5 11Q16 5 28 9m5 1.5q12 5 23-.8M5 35q11-6 23-2m5 1.5q12 5 23-.8"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            opacity=".58"
          />
        </g>
      );
      break;
  }

  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" strokeLinejoin="round">
      <defs>
        {paints}
        <filter id={id} x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="1.2" dy="1.7" stdDeviation="1.3" floodColor="#031733" floodOpacity=".55" />
        </filter>
      </defs>
      <g filter={"url(#" + id + ")"}>{art}</g>
    </svg>
  );
}
