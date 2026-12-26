import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE } from "@/lib/i18n";

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Public URLs carry no language prefix (e.g. /about). The language comes from the
 * `locale` cookie (set by the header switcher), falling back to French, and the
 * request is rewritten internally to /fr/... or /en/....
 * Old prefixed URLs (/en/about) set the cookie and redirect to the clean URL.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, ...rest] = pathname.split("/");

  if (hasLocale(first)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${rest.join("/")}`;
    const res = NextResponse.redirect(url);
    res.cookies.set(LOCALE_COOKIE, first, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
    return res;
  }

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value ?? "";
  const lang = hasLocale(cookie) ? cookie : defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.rewrite(url);
  // Same URL, different language per cookie: caches must not mix them up.
  res.headers.set("Vary", "Cookie");
  return res;
}

export const config = {
  // Skip Next internals, API routes, the admin panel and files with an extension.
  matcher: ["/((?!_next|api|admin|.*\\..*).*)"],
};
