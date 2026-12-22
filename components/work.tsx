"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { categories, projects, site, type Category, type Project } from "@/content/site";
import { ui } from "@/content/ui";
import { formatCount, formatDuration } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { Visual } from "./visual";

const ratio: Record<Project["aspect"], number> = { "16:9": 16 / 9, "9:16": 9 / 16, "1:1": 1 };

const scrub = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--t", String((event.clientX - box.left) / box.width));
};

export function Work({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [filter, setFilter] = useState<Category | null>(null);
  const shown = filter ? projects.filter((p) => p.category === filter) : projects;
  const used = (Object.keys(categories) as Category[]).filter((c) => projects.some((p) => p.category === c));

  return (
    <section id="work" className="shell py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <h2 className="text-6xl sm:text-8xl">{t.work}</h2>
        <div role="group" aria-label={t.filter} className="flex flex-wrap gap-2">
          {[null, ...used].map((category) => (
            <button
              key={category ?? "all"}
              type="button"
              data-cat={category ?? undefined}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className="flex min-h-11 items-center gap-2 border-2 border-seam px-4 font-medium hover:border-paper aria-pressed:border-paper aria-pressed:bg-paper aria-pressed:text-pit"
            >
              {category && <span className="h-4 w-2 bg-(--cat)" aria-hidden="true" />}
              {category ? categories[category][lang] : t.all}
              <span className="opacity-70">
                {formatCount(category ? projects.filter((p) => p.category === category).length : projects.length, lang)}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-mist">
        <span className="pointer-coarse:hidden">{t.workHint} </span>
        {site.placeholder && t.placeholder}
      </p>

      {/* Rows share a height and each project keeps the shape it was cut for. */}
      <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-10 [--row:52vw] sm:[--row:19rem] xl:[--row:22rem]">
        {shown.map((project) => {
          const r = ratio[project.aspect];
          return (
            <li
              key={project.slug}
              data-cat={project.category}
              style={{ flex: `${r} 1 calc(var(--row) * ${r})`, maxWidth: `calc(var(--row) * ${r * 1.35})` }}
              className="max-sm:max-w-none!"
            >
              <Link href={`/${lang}/work/${project.slug}`} className="group block" onPointerMove={scrub}>
                <div className="relative h-(--row) overflow-hidden">
                  <Visual project={project} sizes="(min-width: 80rem) 45vw, 100vw" />
                </div>
                <div className="h-2 bg-(--cat)" />
                <h3 className="mt-3 text-3xl group-hover:underline group-hover:decoration-2 group-hover:underline-offset-8">
                  {project.title[lang]}
                </h3>
                <p className="mt-1 leading-snug text-mist">
                  {categories[project.category][lang]}
                  {lang === "ar" ? "، " : ", "}
                  {formatDuration(project.duration, lang)}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
