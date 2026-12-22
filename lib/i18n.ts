export const langs = ["ar", "en"] as const;
export type Lang = (typeof langs)[number];
export type L10n = Record<Lang, string>;

export const isLang = (value: string): value is Lang =>
  (langs as readonly string[]).includes(value);

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
