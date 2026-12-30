/**
 * Paths whose pages exist ("" is the home page), matched exactly. A trailing "/*" also opens one level below it,
 * e.g. "services/*" opens "services/<slug>".
 * Links to any other path point to "#" so visitors never land on "page not found".
 * When a page ships, add its path here (e.g. "contact") and its links go live.
 */
const BUILT = new Set<string>(["", "about", "services", "services/*", "projects", "projects/*", "products", "team", "news", "news/*", "quote", "contact", "privacy"]);

/** Link for `path` under the locale `base` (e.g. pageHref("/fr", "services")), or "#" while that page isn't built. */
export function pageHref(base: string, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const parent = clean.includes("/") ? `${clean.slice(0, clean.lastIndexOf("/"))}/*` : null;
  if (!BUILT.has(clean) && !(parent && BUILT.has(parent))) return "#";
  return clean ? `${base}/${clean}` : base;
}
