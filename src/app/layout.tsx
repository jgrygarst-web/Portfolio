import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { content, site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Jakub Grygar — Web, VR, AI & CAD",
    template: `%s — ${site.name}`,
  },
  description:
    "Student informačních technologií v Ostravě. Vítěz AT&T Hackathonu Junior 2026 (NoPrez), TOP 30 Samsung Solve for Tomorrow (SKAPLAR), webové, VR a AI aplikace, CAD dokumentace i vlastní serverová infrastruktura.",
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical: "/",
    languages: {
      cs: "/",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: site.url,
    siteName: `${site.name} — Portfolio`,
    title: "Jakub Grygar — Web, VR, AI & CAD",
    description:
      "Student IT v Ostravě. Vítěz AT&T Hackathonu Junior 2026 (NoPrez), TOP 30 Samsung Solve for Tomorrow (SKAPLAR), živé webové, 3D/VR a AI projekty.",
    images: [
      {
        url: "/images/hackathon-winner.jpg",
        width: 1280,
        height: 800,
        alt: "Jakub Grygar a tým AYA na pódiu AT&T Hackathon Junior 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jakub Grygar — Web, VR, AI & CAD",
    description:
      "Student IT v Ostravě. Vítěz AT&T Hackathonu Junior 2026 (NoPrez), TOP 30 Samsung Solve for Tomorrow (SKAPLAR), živé webové, 3D/VR a AI projekty.",
    images: ["/images/hackathon-winner.jpg"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

// Apply the saved display settings before first paint, including on a language switch.
const themeScript = `const root=document.documentElement;
root.classList.add("js");
try {
  const theme=localStorage.getItem("theme");
  root.classList.toggle("dark",theme ? theme==="dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  const crt=localStorage.getItem("crt-softness");
  if(crt!==null && +crt>=0 && +crt<=100) root.style.setProperty("--softness",String(+crt));
  root.classList.toggle("no-lines",localStorage.getItem("crt-scanlines")==="off");
} catch {}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Student informačních technologií, vývojář a CAD projektant",
  description: content.cs.hero.bio,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ostrava",
    addressCountry: "CZ",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: content.cs.education.fullName,
  },
  award: [
    "AT&T Hackathon Junior 2026 — 1. místo, celkový vítěz (NoPrez)",
    "AT&T Hackathon Junior 2026 — 1. místo, nejlepší nápad (NoPrez)",
    "Samsung Solve for Tomorrow 2026/2027 — TOP 30 týmů ČR/SR (SKAPLAR)",
  ],
  sameAs: site.socials
    .filter((social) => social.icon !== "mail")
    .map((social) => social.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="cs" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
