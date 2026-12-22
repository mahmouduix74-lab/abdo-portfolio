import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { ProjectArt } from "@/components/ProjectArt";
import { getContent, isLocale } from "@/content";
import { projectSlugs } from "@/content/types";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projectSlugs.map((slug) => ({ slug }));

async function load(params: Props["params"]) {
  const { locale, slug: rawSlug } = await params;
  const slug = projectSlugs.find((s) => s === rawSlug);
  if (!isLocale(locale) || !slug) notFound();
  const content = getContent(locale);
  return { locale, slug, content, project: content.projects[slug] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, content } = await load(params);
  return {
    title: `${project.title} | ${content.nav.home}`,
    description: project.summary,
  };
}

const row = "grid gap-4 lg:grid-cols-12 lg:gap-8";
const heading = "text-3xl font-bold lg:col-span-4";
const text = "max-w-[62ch] text-lg lg:col-span-8 lg:text-xl lg:leading-relaxed";

export default async function CaseStudy({ params }: Props) {
  const { locale, slug, content, project } = await load(params);
  const { caseStudy } = content;
  const next =
    projectSlugs[(projectSlugs.indexOf(slug) + 1) % projectSlugs.length];

  return (
    <>
      <div className="bg-brand">
        <Header locale={locale} path={`/work/${slug}`} />
        <div className="gutter pt-8 pb-40 sm:pt-14 sm:pb-56">
          <h1 className="display max-w-[16ch] text-[clamp(2.75rem,8vw,7rem)]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[46ch] text-xl">{project.summary}</p>
          <dl className="mt-8 flex flex-wrap gap-x-14 gap-y-4 text-lg">
            <div>
              <dt className="font-bold">{caseStudy.role}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="font-bold">{caseStudy.year}</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>
        </div>
      </div>

      <main id="main" className="gutter pb-20 sm:pb-28">
        <ProjectArt
          slug={slug}
          className="-mt-28 aspect-[4/3] sm:-mt-40 md:aspect-[2/1]"
        />
        <div className="mt-16 space-y-16 sm:mt-24 sm:space-y-24">
          <section className={row}>
            <h2 className={heading}>{caseStudy.problem}</h2>
            <p className={text}>{project.problem}</p>
          </section>
          <section className={row}>
            <h2 className={heading}>{caseStudy.process}</h2>
            <ol className="space-y-8 lg:col-span-8">
              {project.process.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span
                    aria-hidden
                    className="grid size-12 shrink-0 place-items-center rounded-token-sm bg-pop text-xl font-bold"
                  >
                    {(i + 1).toLocaleString(locale === "ar" ? "ar-EG" : "en")}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                    <p className="mt-1 max-w-[56ch] text-lg">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className={row}>
            <h2 className={heading}>{caseStudy.solution}</h2>
            <p className={text}>{project.solution}</p>
          </section>
          <section className={row}>
            <h2 className={heading}>{caseStudy.result}</h2>
            <p className={text}>{project.result}</p>
          </section>
        </div>
      </main>

      <Link
        href={`/${locale}/work/${next}`}
        className="gutter block bg-alt py-14 decoration-4 underline-offset-8 hover:underline"
      >
        <span className="block text-lg">{caseStudy.next}</span>
        <span className="display mt-1 block text-[clamp(2rem,5vw,4.5rem)]">
          {content.projects[next].title}
        </span>
      </Link>
      <Contact locale={locale} />
    </>
  );
}
