import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About, Testimonials } from "@/components/about";
import { Reel } from "@/components/reel";
import { Work } from "@/components/work";
import { isLang } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: { canonical: `/${lang}`, languages: { ar: "/ar", en: "/en" } } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <Reel lang={lang} />
      <Work lang={lang} />
      <About lang={lang} />
      <Testimonials lang={lang} />
    </>
  );
}
