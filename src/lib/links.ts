/**
 * Paths whose pages exist ("" is the home page), matched exactly: "services" does not open "services/<slug>".
 * Links to any other path point to "#" so visitors never land on "page not found".
 * When a page ships, add its path here (e.g. "contact") and its links go live.
 */
const BUILT = new Set<string>(["", "about", "services"]);

/** Link for `path` under the locale `base` (e.g. pageHref("/fr", "services")), or "#" while that page isn't built. */
export function pageHref(base: string, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  if (!BUILT.has(clean)) return "#";
  return clean ? `${base}/${clean}` : base;
}
