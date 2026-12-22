import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Grade } from "@/components/grade";
import { Player } from "@/components/player";
import { ScenePlayer } from "@/components/scene-player";
import { Visual } from "@/components/visual";
import { categories, projects, site } from "@/content/site";
import { ui } from "@/content/ui";
import { formatDuration } from "@/lib/format";
import { isLang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!isLang(lang) || !project) notFound();
  return {
    title: project.title[lang],
    description: project.summary[lang],
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: { ar: `/ar/work/${slug}`, en: `/en/work/${slug}` },
    },
    openGraph: project.poster ? { images: [project.poster] } : undefined,
  };
}

const frame = {
  "16:9": "aspect-video max-w-[calc(78svh*16/9)]",
  "9:16": "aspect-9/16 max-w-[calc(72svh*9/16)]",
  "1:1": "aspect-square max-w-[72svh]",
};

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (!isLang(lang) || index < 0) notFound();

  const t = ui[lang];
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const wide = project.aspect === "16:9";

  const facts = [
    [t.client, project.client[lang]],
    [t.role, project.role[lang]],
    [t.software, project.software.join(", ")],
    [t.duration, formatDuration(project.duration, lang)],
  ];
  const story = [
    [t.brief, project.brief[lang]],
    [t.edit, project.edit[lang]],
    [t.result, project.result[lang]],
  ];

  const intro = (
    <div>
      <h1 className="text-6xl sm:text-8xl">{project.title[lang]}</h1>
      <p className="mt-4 max-w-[50ch] text-xl">{project.summary[lang]}</p>
      <dl className={`mt-8 grid grid-cols-2 gap-x-10 gap-y-5 ${wide ? "lg:grid-cols-4" : ""}`}>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-mist">{label}</dt>
            <dd className="font-medium"><bdi>{value}</bdi></dd>
          </div>
        ))}
      </dl>
    </div>
  );

  return (
    <article data-cat={project.category}>
      <div className="shell pt-28">
        <Link href={`/${lang}#work`} className="text-link inline-block py-2">{t.back}</Link>
        <div className={wide ? "mt-6 grid gap-12" : "mt-6 grid gap-12 md:grid-cols-[auto_1fr] md:items-end"}>
          <div className={`relative w-full overflow-hidden bg-pit ${frame[project.aspect]} ${wide ? "" : "md:w-[72svh]"}`}>
            {project.video ? (
              <Player url={project.video} title={project.title[lang]} />
            ) : (
              <ScenePlayer project={project} labels={t} />
            )}
          </div>
          {intro}
        </div>
        {site.placeholder && <p className="mt-8 text-mist">{t.placeholder}</p>}

        <div className="mt-20 grid gap-12 border-t-8 border-(--cat) pt-10 lg:grid-cols-3">
          {story.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="text-4xl">{heading}</h2>
              <p className="mt-3 max-w-[46ch] text-lg">{body}</p>
            </section>
          ))}
        </div>

        {(project.grade || site.placeholder) && (
          <section className="mt-24">
            <h2 className="text-4xl sm:text-5xl">{t.grade}</h2>
            <p className="mt-2 mb-6 text-mist">{t.gradeHint}</p>
            <Grade project={project} labels={t} />
          </section>
        )}
      </div>

      <Link
        href={`/${lang}/work/${next.slug}`}
        data-cat={next.category}
        className="relative mt-24 block overflow-hidden focus-visible:-outline-offset-4"
      >
        <Visual project={next} />
        <span className="absolute inset-0 bg-pit/60" />
        <span className="shell relative block py-24 sm:py-32">
          <span className="block text-xl">{t.next}</span>
          <span className="mt-2 block font-poster text-6xl leading-tight sm:text-8xl">{next.title[lang]}</span>
          <span className="mt-2 block font-medium text-(--cat)">{categories[next.category][lang]}</span>
        </span>
      </Link>
    </article>
  );
}
