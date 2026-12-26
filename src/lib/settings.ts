import { apiGet } from "./api";
import type { Locale } from "./i18n";

export type SiteSettings = {
  site_name: string;
  phones: string[];
  emails: string[];
  address: string;
  whatsapp_number: string;
  footer_text: string;
  social_links: { facebook?: string | null; linkedin?: string | null; youtube?: string | null; instagram?: string | null };
};

// Fallbacks use the client's real contact details (architecture doc, "Client details for settings").
const defaults: Record<Locale, SiteSettings> = {
  fr: {
    site_name: "GMA Consulting",
    phones: ["+227 96 61 74 08", "+227 98 96 70 42"],
    emails: ["infogmaconsulting@gmail.com"],
    address: "Quartier RYAD, Niamey, Niger",
    whatsapp_number: "22796617408",
    footer_text:
      "Cabinet de conseil basé au Niger, accompagnant les organisations en expertise, gestion de projets, communication et solutions promotionnelles.",
    social_links: {},
  },
  en: {
    site_name: "GMA Consulting",
    phones: ["+227 96 61 74 08", "+227 98 96 70 42"],
    emails: ["infogmaconsulting@gmail.com"],
    address: "Quartier RYAD, Niamey, Niger",
    whatsapp_number: "22796617408",
    footer_text:
      "A consulting firm based in Niger, supporting organizations with expertise, project management, communication and promotional solutions.",
    social_links: {},
  },
};

/** Site settings from the API, with built-in defaults if the API is unreachable or a value is empty. */
export async function getSettings(lang: Locale): Promise<SiteSettings> {
  const base = defaults[lang];
  try {
    const { data } = await apiGet<{ data: Partial<SiteSettings> }>("/settings", lang, ["settings"]);
    const merged = { ...base };
    for (const [key, value] of Object.entries(data ?? {})) {
      if (value !== null && value !== "" && !(Array.isArray(value) && value.length === 0) && key in base) {
        (merged as Record<string, unknown>)[key] = value;
      }
    }
    return merged;
  } catch {
    return base;
  }
}
