"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";

export function Header({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const other: Lang = lang === "ar" ? "en" : "ar";
  const otherPath = usePathname().replace(/^\/(ar|en)/, `/${other}`);

  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="shell flex items-center justify-between gap-4 py-4">
        <Link href={`/${lang}`} className="font-poster text-3xl leading-none">
          {site.name[lang]}
        </Link>
        <nav className="flex items-center gap-1 font-medium sm:gap-3">
          {(["work", "about", "contact"] as const).map((id) => (
            <Link key={id} href={`/${lang}#${id}`} className="px-2 py-2.5 hover:underline hover:underline-offset-8 max-sm:text-sm">
              {t.nav[id]}
            </Link>
          ))}
          <Link
            href={otherPath}
            lang={other}
            hrefLang={other}
            className="border-2 border-paper px-3 py-1.5 hover:bg-paper hover:text-pit max-sm:text-sm"
          >
            {t.switchLang}
          </Link>
        </nav>
      </div>
    </header>
  );
}
