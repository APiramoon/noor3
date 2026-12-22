import type { Locale, Dictionary } from "./types";
import { fa } from "./fa";
import { en } from "./en";

export const LOCALES: readonly Locale[] = ["fa", "en"] as const;
export const DEFAULT_LOCALE: Locale = "fa";
export const LOCALE_COOKIE_NAME = "noor_locale";

const dictionaries: Record<Locale, Dictionary> = {
  fa,
  en,
};

export function isValidLocale(value: string | undefined | null): value is Locale {
  return value === "fa" || value === "en";
}

export function resolveLocale(value: string | undefined | null): Locale {
  return isValidLocale(value) ? value : DEFAULT_LOCALE;
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "fa" ? "rtl" : "ltr";
}

export function formatNumber(value: number, locale: Locale, decimals = 0): string {
  return new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: true,
  }).format(value);
}

/**
 * Formats engineering metrics with Western Latin numerals and tabular alignment
 * across both locales for technical consistency (IEC/MWp drawings standard).
 */
export function formatMetric(value: number, decimals = 0): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: true,
  }).format(value);
}
