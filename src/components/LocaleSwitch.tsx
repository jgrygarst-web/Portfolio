import Link from "next/link";
import type { Locale } from "@/content/types";

const options: { locale: Locale; href: string; label: string }[] = [
  { locale: "cs", href: "/", label: "CS" },
  { locale: "en", href: "/en", label: "EN" },
];

export function LocaleSwitch({ locale, label }: { locale: Locale; label: string }) {
  return (
    <div role="group" aria-label={label} className="locale-switch">
      {options.map((option) => {
        const active = option.locale === locale;
        return (
          <Link
            key={option.locale}
            href={option.href}
            hrefLang={option.locale}
            aria-current={active ? "page" : undefined}
            className={`locale-option${active ? " is-active" : ""}`}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}
