import { process, services, site, testimonials } from "@/content/site";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";

/** House lights up: the one bright section between two dark ones. */
export function About({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="about" className="bg-paper py-20 text-pit sm:py-28">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_3fr]">
          <h2 className="text-6xl sm:text-8xl">{t.nav.about}</h2>
          <div>
            <p className="max-w-[52ch] text-2xl leading-relaxed sm:text-3xl sm:leading-relaxed">{site.about[lang]}</p>
            <p className="mt-8">
              <span className="font-semibold">{t.tools}: </span>
              <bdi>{site.tools.join(", ")}</bdi>
            </p>
          </div>
        </div>

        <div className="mt-24 grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_3fr]">
          <h3 className="text-4xl sm:text-5xl">{t.services}</h3>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.title.en}>
                <dt className="font-poster text-2xl">{service.title[lang]}</dt>
                <dd className="mt-1">{service.body[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-24 text-4xl sm:text-5xl">{t.process}</h3>
        <ol className="mt-8 grid gap-x-1 gap-y-6 lg:grid-cols-5">
          {process.map((step) => (
            <li key={step.title.en} className="max-lg:border-s-8 max-lg:border-petrol max-lg:ps-5">
              <h4 className="font-poster text-2xl leading-tight lg:bg-petrol lg:px-4 lg:py-4 lg:text-paper">{step.title[lang]}</h4>
              <p className="mt-1 lg:mt-3 lg:px-4">{step.body[lang]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Testimonials({ lang }: { lang: Lang }) {
  const t = ui[lang];
  if (!testimonials.length && !site.placeholder) return null;
  return (
    <section className="shell py-20 sm:py-28">
      <h2 className="text-5xl sm:text-7xl">{t.testimonials}</h2>
      {testimonials.length ? (
        <ul className="mt-12 grid gap-12 lg:grid-cols-2">
          {testimonials.map((item) => (
            <li key={item.name + item.quote.en}>
              <figure>
                <blockquote className="max-w-[48ch] text-2xl leading-relaxed">{item.quote[lang]}</blockquote>
                <figcaption className="mt-4">
                  <span className="font-semibold">{item.name}</span>
                  <span className="block text-mist">{item.title[lang]}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 max-w-[48ch] border-2 border-dashed border-seam p-6 text-xl text-mist sm:p-8">
          {lang === "ar"
            ? "المكان ده محجوز لكلام عملاء حقيقيين: جملتين عن الشغل، واسم العميل وصفته."
            : "This spot is reserved for real clients: two sentences about the work, with their name and role."}
        </p>
      )}
    </section>
  );
}
