"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitcher, languages } from "./LanguageSwitcher";
import { Logo } from "./Logo";

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  services: { slug: string; title: string }[];
};

export function Header({ lang, nav, services }: Props) {
  const pathname = usePathname() ?? `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open. Menu links close it on click.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  const base = `/${lang}`;
  const links = [
    { href: base, label: nav.home },
    { href: `${base}/about`, label: nav.about },
    { href: `${base}/services`, label: nav.services, dropdown: true },
    { href: `${base}/projects`, label: nav.projects },
    { href: `${base}/products`, label: nav.products },
    { href: `${base}/team`, label: nav.team },
    { href: `${base}/news`, label: nav.news },
    { href: `${base}/contact`, label: nav.contact },
  ];
  const isActive = (href: string) => (href === base ? pathname === base : pathname.startsWith(href));
  const switchTo = (l: Locale) => pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${l}`);

  return (
    <>
    <header
      className={`animate-header-in sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_6px_24px_-12px_rgb(0_0_0/0.25)]" : ""}`}
    >
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between gap-5 px-6 transition-all duration-300 ${scrolled ? "h-[64px] sm:h-[84px]" : "h-[72px] sm:h-[92px]"}`}
      >
        <Link href={base} aria-label="GMA Consulting" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-5 whitespace-nowrap text-[14.5px] font-bold">
            {links.map((link) => (
              <li key={link.href} className={link.dropdown ? "group/dd relative" : ""}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`relative flex items-center gap-1 py-2 transition-colors hover:text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-gold after:transition-transform after:duration-300 ${
                    isActive(link.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {link.label}
                  {link.dropdown && <ChevronDown className="size-3.5 transition-transform duration-300 group-hover/dd:rotate-180" aria-hidden />}
                </Link>
                {link.dropdown && (
                  <div className="invisible absolute left-1/2 top-full z-10 w-64 -translate-x-1/2 translate-y-2 scale-[0.98] pt-3 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/dd:visible group-hover/dd:scale-100 group-focus-within/dd:scale-100 group-hover/dd:translate-y-0 group-hover/dd:opacity-100 group-focus-within/dd:visible group-focus-within/dd:translate-y-0 group-focus-within/dd:opacity-100">
                    <ul className="overflow-hidden rounded-xl border border-black/5 bg-white p-2 shadow-xl">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`${base}/services/${s.slug}`}
                            className="block rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors hover:bg-paper hover:text-ink"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-black/5 pt-1">
                        <Link
                          href={`${base}/services`}
                          className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] font-semibold text-gold-dark transition-colors hover:bg-gold hover:text-white"
                        >
                          {nav.allServices}
                          <ArrowRight className="arrow-nudge size-4" aria-hidden />
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher lang={lang} hrefFor={switchTo} className="hidden sm:block" />
          <Link
            href={`${base}/quote`}
            className="btn-gold group hidden items-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-[14px] font-bold sm:inline-flex"
          >
            {nav.quote}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={nav.menu}
            aria-expanded={open}
            className="rounded-md p-2 hover:bg-neutral-100 xl:hidden"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </div>

    </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-black/45 backdrop-blur-[2px] transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] xl:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        className={`fixed right-0 top-0 z-[61] flex h-dvh w-[min(86vw,24rem)] flex-col overflow-hidden overscroll-contain bg-white shadow-2xl transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] xl:hidden ${open ? "visible translate-x-0" : "invisible translate-x-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label={nav.menu}
        aria-hidden={!open}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-black/5 px-5 py-3">
          <Logo className="w-[120px]" />
          <button type="button" onClick={() => setOpen(false)} aria-label={nav.close} className="rounded-md p-2 hover:bg-neutral-100">
            <X className="size-6" />
          </button>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">
          {links.map((link, i) => (
            <li
              key={link.href}
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
              className={`transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
            >
              <Link
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-[16px] font-semibold ${isActive(link.href) ? "bg-paper text-ink" : "hover:bg-neutral-50"}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="shrink-0 space-y-3 border-t border-black/5 p-5">
          <div translate="no" className="notranslate grid grid-cols-2 gap-2">
            {languages.map(({ code, label, Flag }) => (
              <Link
                key={code}
                href={switchTo(code)}
                hrefLang={code}
                lang={code}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-[14px] font-bold ${
                  code === lang ? "border-gold/50 bg-paper text-ink" : "border-black/10 hover:bg-neutral-50"
                }`}
              >
                <Flag className="h-[14px] w-[21px]" />
                {label}
              </Link>
            ))}
          </div>
          <Link
            href={`${base}/quote`}
            tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
            className="btn-gold flex items-center justify-center gap-2 rounded-md px-5 py-3 font-bold"
          >
            {nav.quote}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </aside>
    </>
  );
}
