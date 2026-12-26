export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Cookie that remembers the visitor's language (URLs carry no /fr or /en prefix). */
export const LOCALE_COOKIE = "locale";
