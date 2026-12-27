/**
 * Top-level sections whose pages exist ("" is the home page).
 * Links to any other section point to "#" so visitors never land on "page not found".
 * When a page ships, add its first path segment here (e.g. "about") and its links go live.
 */
const BUILT = new Set<string>(["", "about"]);

/** Link for `path` under the locale `base` (e.g. pageHref("/fr", "services/web")), or "#" while that page isn't built. */
export function pageHref(base: string, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  if (!BUILT.has(clean.split("/")[0])) return "#";
  return clean ? `${base}/${clean}` : base;
}
