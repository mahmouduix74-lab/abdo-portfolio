import { getContent } from "@/content";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";

export function Contact({ locale }: { locale: Locale }) {
  const { contact } = getContent(locale);
  return (
    <footer id="contact" className="gutter bg-pop py-20 sm:py-28">
      <h2 className="display max-w-[14ch] text-[clamp(2.75rem,8vw,7rem)]">
        {contact.title}
      </h2>
      <p className="mt-6 max-w-prose text-lg">{contact.text}</p>
      <a
        href={`mailto:${site.email}`}
        dir="ltr"
        className="mt-8 inline-block max-w-full rounded-token bg-ink px-6 py-4 text-[clamp(1.125rem,3vw,2rem)] font-bold break-all text-white sm:px-9 sm:py-6"
      >
        {site.email}
      </a>
      {site.social.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-lg font-medium">
          {site.social.map(({ label, url }) => (
            <li key={url}>
              <a href={url} className="underline decoration-2 underline-offset-6">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </footer>
  );
}
