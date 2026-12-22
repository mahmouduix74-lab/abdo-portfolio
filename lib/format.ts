import type { Lang } from "./i18n";

const digits = (value: string, lang: Lang) =>
  lang === "ar" ? value.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]) : value;

export function formatDuration(seconds: number, lang: Lang) {
  if (seconds >= 60) {
    const rest = String(seconds % 60).padStart(2, "0");
    return digits(`${Math.floor(seconds / 60)}:${rest}`, lang);
  }
  if (lang === "en") return `${seconds} seconds`;
  return `${digits(String(seconds), lang)} ${seconds >= 3 && seconds <= 10 ? "ثواني" : "ثانية"}`;
}

export const formatCount = (value: number, lang: Lang) => digits(String(value), lang);
