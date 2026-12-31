import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";
import { site } from "@/content/site";

const description =
  "IT student in Ostrava, Czechia. AT&T Hackathon Junior 2026 Winner (NoPrez), Samsung Solve for Tomorrow TOP 30 (SKAPLAR), web, 3D/VR, AI, CAD documentation and enterprise homelab infrastructure.";

export const metadata: Metadata = {
  title: { absolute: "Jakub Grygar — Web, VR, AI & CAD" },
  description,
  alternates: {
    canonical: "/en",
    languages: {
      cs: "/",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${site.url}/en`,
    siteName: `${site.name} — Portfolio`,
    title: "Jakub Grygar — Web, VR, AI & CAD",
    description,
    images: [
      {
        url: "/images/hackathon-winner.jpg",
        width: 1280,
        height: 800,
        alt: "Jakub Grygar and Team AYA on stage at AT&T Hackathon Junior 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jakub Grygar — Web, VR, AI & CAD",
    description,
    images: ["/images/hackathon-winner.jpg"],
  },
};

export default function EnglishPage() {
  return (
    <>
      {/*
        Celý web sdílí jeden root layout s lang="cs". Tady jazyk dokumentu
        přepneme ještě před vykreslením, aby ho čtečky i prohlížeč viděly správně.
      */}
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="en"' }} />
      <Portfolio locale="en" />
    </>
  );
}
