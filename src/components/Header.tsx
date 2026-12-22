import Link from "next/link";
import { getContent, otherLocale } from "@/content";
import type { Locale } from "@/content/types";

/** `path` is the current page without its language, so switching stays on it. */
export function Header({
  locale,
  path = "",
}: {
  locale: Locale;
  path?: string;
}) {
  const { nav } = getContent(locale);
  const other = otherLocale(locale);
  const links = [
    ["work", nav.work],
    ["about", nav.about],
    ["services", nav.services],
    ["contact", nav.contact],
  ];

  return (
    <header className="gutter flex flex-wrap items-center gap-x-4 gap-y-1 py-4 sm:gap-x-7 font-medium">
      {path && (
        <Link href={`/${locale}`} className="py-2 text-xl font-black">
          {nav.home}
        </Link>
      )}
      <nav
        className={`flex flex-wrap gap-x-4 sm:gap-x-7 ${
          path ? "order-last w-full sm:order-none sm:w-auto" : ""
        }`}
      >
        {links.map(([id, label]) => (
          <Link
            key={id}
            href={`/${locale}#${id}`}
            className="py-2 decoration-2 underline-offset-6 hover:underline"
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link
        href={`/${other}${path}`}
        lang={other}
        hrefLang={other}
        className="ms-auto rounded-token-sm bg-ink px-4 py-2 text-white"
      >
        <span className="sr-only sm:not-sr-only">{nav.switchLabel}</span>
        <span aria-hidden className="sm:hidden">
          {nav.switchShort}
        </span>
      </Link>
    </header>
  );
}
