import type { Locale } from "@/content/types";
import { content } from "@/content/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { LogoCloud } from "@/components/LogoCloud";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export function Portfolio({ locale }: { locale: Locale }) {
  const c = content[locale];

  return (
    <>
      <a href="#obsah" className="skip-link">
        {c.ui.skip}
      </a>

      <Header c={c} locale={locale} />

      <main id="obsah" lang={locale}>
        <Hero c={c} />
        <Projects c={c} locale={locale} />
        <LogoCloud c={c} />
        <Contact c={c} />
      </main>

      <Footer c={c} />
    </>
  );
}
