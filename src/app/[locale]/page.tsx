import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Controls } from "@/components/Controls";
import { Header } from "@/components/Header";
import { ProjectArt } from "@/components/ProjectArt";
import { getContent, isLocale } from "@/content";
import { site } from "@/content/site";
import { projectSlugs } from "@/content/types";

const sectionTitle = "display text-[clamp(2.5rem,7vw,6rem)]";

// The first project leads; the other two share a row, unevenly.
const projectLayout = [
  { item: "md:col-span-12", art: "aspect-[4/3] md:aspect-[2/1]" },
  { item: "md:col-span-7", art: "aspect-[4/3]" },
  { item: "md:col-span-5 md:self-end", art: "aspect-[4/3]" },
];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { hero, controls, work, projects, about, services, testimonials } =
    getContent(locale);

  return (
    <>
      <div className="bg-brand">
        <Header locale={locale} />
      </div>

      <main id="main">
        <section className="gutter bg-brand pb-12 sm:pb-16">
          {/* Wide screens: English stacks the name and tucks the controls
              beside "Ali"; Arabic is shorter, so the name fits on one line. */}
          <h1 className="display hero-name ltr:lg:-mb-[1.05em]">
            <span className="block rtl:lg:inline">{hero.name[0]}</span>{" "}
            <span className="block rtl:lg:inline">{hero.name[1]}</span>
          </h1>
          <div className="grid gap-10 ltr:mt-8 lg:grid-cols-12 lg:gap-8 ltr:lg:mt-0">
            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
              <Controls text={controls} />
            </div>
            <div className="ltr:lg:col-span-12 ltr:lg:grid ltr:lg:grid-cols-12 ltr:lg:items-end ltr:lg:gap-8 rtl:lg:col-span-5 rtl:lg:row-start-1">
              <p className="text-xl font-bold ltr:lg:col-span-5">{hero.role}</p>
              <div className="mt-3 ltr:lg:col-span-7 ltr:lg:mt-0">
                <p className="max-w-[52ch] text-lg">{hero.intro}</p>
                <a
                  href="#work"
                  className="mt-6 inline-block rounded-token-sm bg-ink px-6 py-3 font-bold text-white"
                >
                  {hero.cta}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="gutter py-20 sm:py-28">
          <h2 className={sectionTitle}>{work.title}</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-12">
            {projectSlugs.map((slug, i) => (
              <li key={slug} className={projectLayout[i].item}>
                <Link href={`/${locale}/work/${slug}`} className="group block">
                  <ProjectArt slug={slug} className={projectLayout[i].art} />
                  <h3 className="mt-5 text-2xl font-bold sm:text-3xl">
                    {projects[slug].title}
                  </h3>
                  <p className="mt-1 text-lg">{projects[slug].summary}</p>
                  <p className="mt-2 font-bold underline decoration-2 underline-offset-6 group-hover:decoration-4">
                    {work.open}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="about"
          className="gutter grid gap-14 bg-ink py-20 text-white sm:py-28 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-7">
            <h2 className={sectionTitle}>{about.title}</h2>
            <p className="mt-8 max-w-[38ch] text-[clamp(1.25rem,2.2vw,1.875rem)] leading-relaxed">
              {about.text}
            </p>
            {site.cvUrl && (
              <a
                href={site.cvUrl}
                className="mt-8 inline-block rounded-token-sm bg-pop px-6 py-3 font-bold text-ink"
              >
                {about.cv}
              </a>
            )}
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-bold">{about.experienceTitle}</h3>
            <ul className="mt-6 space-y-7">
              {about.experience.map((job) => (
                <li key={job.role}>
                  <p className="text-xl font-bold text-brand">{job.role}</p>
                  <p>{job.company}</p>
                  <p>{job.period}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="gutter bg-alt py-20 sm:py-28">
          <h2 className={sectionTitle}>{services.title}</h2>
          <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {services.items.map((service) => (
              <div key={service.title}>
                <dt className="text-2xl font-bold">{service.title}</dt>
                <dd className="mt-1 max-w-[42ch] text-lg">{service.text}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-16 text-2xl font-bold">{services.toolsTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-3 text-lg">
            {services.tools.map((tool, i) => (
              <li key={i} className="rounded-token-sm bg-white px-4 py-2">
                {tool}
              </li>
            ))}
          </ul>
        </section>

        {testimonials.items.length > 0 && (
          <section id="testimonials" className="gutter bg-brand py-20 sm:py-28">
            <h2 className={sectionTitle}>{testimonials.title}</h2>
            <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {testimonials.items.map((item, i) => (
                <li key={i} className="first:md:col-span-2">
                  <figure>
                    <blockquote
                      className={
                        i === 0
                          ? "max-w-[34ch] text-[clamp(1.625rem,3.6vw,3.25rem)] leading-snug font-bold rtl:leading-relaxed"
                          : "max-w-[42ch] text-xl"
                      }
                    >
                      <p>{item.quote}</p>
                    </blockquote>
                    <figcaption className="mt-4 text-lg">
                      <span className="block font-bold">{item.name}</span>
                      {item.role}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Contact locale={locale} />
    </>
  );
}
