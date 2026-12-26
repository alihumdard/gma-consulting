import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "./i18n";

const API_URL = process.env.API_URL ?? "http://localhost:8020/api/v1";

/**
 * Cached GET to the public Laravel API.
 * Content refreshes every 5 minutes, and at once when Laravel calls /api/revalidate
 * with the matching tag (e.g. "services", "settings").
 */
export async function apiGet<T>(path: string, lang: Locale, tags: string[] = []): Promise<T> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  cacheTag("api", ...tags);

  const sep = path.includes("?") ? "&" : "?";
  const res = await fetch(`${API_URL}${path}${sep}lang=${lang}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`API ${res.status} on ${path}`);
  return res.json() as Promise<T>;
}
