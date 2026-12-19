import type { Locale } from "./types";

export function formatLocalizedDate(isoDate: string, locale: Locale): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}
