import "@fontsource-variable/alexandria";
import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RestoreLook } from "@/components/RestoreLook";
import { getContent, isLocale } from "@/content";
import { site } from "@/content/site";
import { locales } from "@/content/types";

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { meta } = getContent(locale);
  return {
    title: meta.title,
    description: meta.description,
    robots: site.isDraft ? { index: false, follow: false } : undefined,
  };
}

export default async function RootLayout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { nav, draftNotice } = getContent(locale);

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>
        <RestoreLook />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-ink focus:p-4 focus:text-white"
        >
          {nav.skip}
        </a>
        {site.isDraft && (
          <p className="gutter bg-ink py-2 text-sm text-white">{draftNotice}</p>
        )}
        {children}
      </body>
    </html>
  );
}
