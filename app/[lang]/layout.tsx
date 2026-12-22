import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Contact } from "@/components/contact";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { dirOf, isLang, langs } from "@/lib/i18n";
import "../fonts";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#0f2129" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const title = `${site.name[lang]}${lang === "ar" ? "، " : ", "}${site.role[lang]}`;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: title, template: `%s | ${site.name[lang]}` },
    description: site.headline[lang],
    robots: site.placeholder ? { index: false } : undefined,
  };
}

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={dirOf(lang)} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-20 bg-paper px-4 py-3 text-pit focus:not-sr-only focus:absolute">
          {ui[lang].skip}
        </a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Contact lang={lang} />
      </body>
    </html>
  );
}
