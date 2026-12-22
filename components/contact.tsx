import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";

export function Contact({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const { email, whatsapp, links } = site.contact;
  const channels = [
    { label: lang === "ar" ? "إيميل" : "Email", href: email && `mailto:${email}`, text: email },
    { label: lang === "ar" ? "واتساب" : "WhatsApp", href: whatsapp && `https://wa.me/${whatsapp}`, text: whatsapp && `+${whatsapp}` },
    ...links.map((link) => ({ ...link, text: link.label })),
  ].filter((channel) => channel.href || site.placeholder);

  return (
    <footer id="contact" className="bg-pit">
      <div className="shell grid gap-x-16 gap-y-12 py-20 sm:py-28 lg:grid-cols-[3fr_2fr] lg:items-end">
        <div>
          <h2 className="max-w-[12ch] text-6xl sm:text-8xl">{t.contact}</h2>
          <p className="mt-6 text-xl">{t.contactBody}</p>
        </div>
        <dl className="border-t-2 border-seam">
          {channels.map(({ label, href, text }) => (
            <div key={label} className="flex items-baseline justify-between gap-6 border-b-2 border-seam py-3">
              <dt className="font-medium">{label}</dt>
              <dd>
                {href ? (
                  <a href={href} dir="ltr" className="text-link py-2">{text}</a>
                ) : (
                  <span className="text-mist">{t.soon}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </footer>
  );
}
