import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";

// Static interface text (menus, buttons, labels). Content text comes from the API.
const dictionaries = {
  fr: () => import("../../../messages/fr.json").then((m) => m.default),
  en: () => import("../../../messages/en.json").then((m) => m.default),
};

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["fr"]>>;

export async function getDictionary(): Promise<Dictionary> {
  const locale = await lang();
  if (!locale || !hasLocale(locale)) notFound();
  return dictionaries[locale]();
}
