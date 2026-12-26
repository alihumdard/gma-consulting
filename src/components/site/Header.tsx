"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, BriefcaseBusiness, ChevronDown, FolderKanban, Gift, House, Info, Menu, MessageCircle, Newspaper, Users, X } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitcher, languages } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { pageHref } from "@/lib/links";

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  services: { slug: string; title: string }[];
};

const icons = [House, Info, BriefcaseBusiness, FolderKanban, Gift, Users, Newspaper, MessageCircle];

export function Header({ lang, nav, services }: Props) {
  const pathname = usePathname() ?? `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);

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
    { href: pageHref(base, "about"), label: nav.about },
    { href: pageHref(base, "services"), label: nav.services, dropdown: true },
    { href: pageHref(base, "projects"), label: nav.projects },
    { href: pageHref(base, "products"), label: nav.products },
    { href: pageHref(base, "team"), label: nav.team },
    { href: pageHref(base, "news"), label: nav.news },
    { href: pageHref(base, "contact"), label: nav.contact },
  ];
  const isActive = (href: string) => href !== "#" && (href === base ? pathname === base : pathname.startsWith(href));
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
              <li key={link.label} className={link.dropdown ? "group/dd relative" : ""}>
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
                            href={pageHref(base, `services/${s.slug}`)}
                            className="block rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors hover:bg-paper hover:text-ink"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-black/5 pt-1">
                        <Link
                          href={pageHref(base, "services")}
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
            href={pageHref(base, "quote")}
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
        className={`fixed inset-0 z-[60] touch-none bg-black/50 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] xl:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        className={`fixed right-0 top-0 z-[61] flex h-dvh w-[min(86vw,24rem)] flex-col overflow-hidden overscroll-none bg-white shadow-2xl transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] xl:hidden ${open ? "visible translate-x-0" : "invisible translate-x-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label={nav.menu}
        aria-hidden={!open}
      >
        {/* Brand band */}
        <div className="relative flex shrink-0 items-center justify-between overflow-hidden bg-ink px-5 py-3.5">
          <span aria-hidden className="absolute -right-10 -top-14 size-36 rounded-full bg-gold/25" />
          <span aria-hidden className="absolute -right-4 top-8 size-16 rounded-full border border-gold/40" />
          <Logo light className="relative w-[108px]" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={nav.close}
            tabIndex={open ? 0 : -1}
            className="relative grid size-10 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-gold"
          >
            <X className="size-5" />
          </button>
        </div>

        <ul className={`min-h-0 flex-1 space-y-[clamp(2px,0.7dvh,6px)] overscroll-none px-3 py-[clamp(8px,2dvh,16px)] ${svcOpen ? "overflow-y-auto" : "touch-none overflow-hidden"}`}>
          {links.map((link, i) => {
            const active = isActive(link.href);
            const Icon = icons[i];
            const row = `flex w-full items-center gap-3.5 rounded-xl px-2.5 py-[clamp(3px,1.1dvh,9px)] text-[15.5px] font-bold transition-colors ${active ? "bg-paper text-ink" : "text-ink/85 hover:bg-neutral-50"}`;
            const tile = (
              <span className={`grid size-9 shrink-0 place-items-center rounded-lg transition-colors ${active ? "bg-gold text-white" : "bg-gold/10 text-gold-dark"}`}>
                <Icon className="size-[17px]" aria-hidden />
              </span>
            );
            return (
              <li
                key={link.label}
                style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
                className={`transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
              >
                {link.dropdown ? (
                  <>
                    <button type="button" onClick={() => setSvcOpen((v) => !v)} aria-expanded={svcOpen} tabIndex={open ? 0 : -1} className={row}>
                      {tile}
                      <span className="flex-1 text-left">{link.label}</span>
                      <ChevronDown className={`mr-1 size-4 text-ink/50 transition-transform duration-300 ${svcOpen ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${svcOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <ul className="ml-[26px] overflow-hidden border-l-2 border-gold/30 pl-4">
                        {services.map((sv) => (
                          <li key={sv.slug}>
                            <Link
                              href={pageHref(base, `services/${sv.slug}`)}
                              tabIndex={open && svcOpen ? 0 : -1}
                              onClick={() => setOpen(false)}
                              className="block py-1.5 text-[14px] font-medium text-ink/75 transition-colors hover:text-gold-dark"
                            >
                              {sv.title}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href={link.href}
                            tabIndex={open && svcOpen ? 0 : -1}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-1.5 py-1.5 text-[14px] font-bold text-gold-dark"
                          >
                            {nav.allServices}
                            <ArrowRight className="size-3.5" aria-hidden />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link href={link.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={row}>
                    {tile}
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="shrink-0 space-y-3 border-t border-black/5 px-4 pb-5 pt-4">
          {/* Language: segmented control */}
          <div translate="no" className="notranslate grid grid-cols-2 gap-1 rounded-xl bg-paper p-1">
            {languages.map(({ code, label, Flag }) => (
              <Link
                key={code}
                href={switchTo(code)}
                hrefLang={code}
                lang={code}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-[14px] font-bold transition-all ${
                  code === lang ? "bg-white text-ink shadow-sm" : "text-ink/60 hover:text-ink"
                }`}
              >
                <Flag className="h-[14px] w-[21px]" />
                {label}
              </Link>
            ))}
          </div>
          <Link
            href={pageHref(base, "quote")}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="btn-gold flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-bold"
          >
            {nav.quote}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </aside>
    </>
  );
}
