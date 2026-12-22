import { ar } from "./ar";
import { en } from "./en";
import { locales, type Content, type Locale } from "./types";

const content: Record<Locale, Content> = { ar, en };

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getContent = (locale: Locale) => content[locale];

export const otherLocale = (locale: Locale): Locale =>
  locale === "ar" ? "en" : "ar";
