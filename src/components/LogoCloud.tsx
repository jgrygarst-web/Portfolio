import type { Content } from "@/content/types";
import { Skills } from "@/components/Skills";
import { ToolMark, type ToolKind } from "@/components/Illustrations";

const tools: Array<{ name: string; kind: ToolKind }> = [
  { name: "Next.js", kind: "next" },
  { name: "Unity 6", kind: "unity" },
  { name: "Node.js", kind: "node" },
  { name: "Blender", kind: "blender" },
  { name: "ZWCAD", kind: "zwcad" },
  { name: "Proxmox", kind: "proxmox" },
  { name: "Cloudflare", kind: "cloudflare" },
  { name: "Java", kind: "java" },
];

export function LogoCloud({ c }: { c: Content }) {
  return (
    <section id="skills" className="proof-section" aria-labelledby="skills-heading">
      <div className="wrap">
        <div className="tool-cloud">
          <p>{c.logoCloud.caption}</p>
          <ul>
            {tools.map((tool) => (
              <li key={tool.name}>
                <ToolMark kind={tool.kind} />
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <Skills c={c} />
      </div>
    </section>
  );
}
