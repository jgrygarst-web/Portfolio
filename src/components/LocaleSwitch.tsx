import type { Locale } from "@/content/types";

export function LocaleSwitch({ locale, label }: { locale: Locale; label: string }) {
  const language = (code: Locale) => (
    <a
      href={code === "cs" ? "/" : "/en"}
      hrefLang={code}
      aria-current={locale === code ? "page" : undefined}
    >
      {code.toUpperCase()}
    </a>
  );
  return (
    <div role="group" aria-label={label} className="locale-switch">
      {language("cs")} <span aria-hidden="true">/</span> {language("en")}
    </div>
  );
}
