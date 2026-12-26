"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

/* SVG flags: emoji flags do not render on Windows. */
export function FlagFR({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 2" className={`overflow-hidden rounded-[2px] ${className}`} aria-hidden>
      <rect width="1" height="2" fill="#0055A4" />
      <rect x="1" width="1" height="2" fill="#fff" />
      <rect x="2" width="1" height="2" fill="#EF4135" />
    </svg>
  );
}

export function FlagGB({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={`overflow-hidden rounded-[2px] ${className}`} aria-hidden>
      <clipPath id="gb-clip">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#gb-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

/**
 * Stores the chosen language in the cookie the proxy reads, then reloads the current URL.
 * A full reload (not a client refresh) guarantees no page from the other language is reused.
 */
export function useChangeLocale(lang: Locale) {
  const [pending, setPending] = useState(false);
  const change = (code: Locale) => {
    if (code === lang) return;
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
    setPending(true);
    window.location.reload();
  };
  return { change, pending };
}

export const languages: { code: Locale; label: string; Flag: typeof FlagFR }[] = [
  { code: "fr", label: "Français", Flag: FlagFR },
  { code: "en", label: "English", Flag: FlagGB },
];

/** Dropdown: flag + code + chevron. Choosing a language stores it in a cookie and re-renders the same URL. */
export function LanguageSwitcher({ lang, className = "" }: { lang: Locale; className?: string }) {
  const [open, setOpen] = useState(false);
  const { change, pending } = useChangeLocale(lang);
  const choose = (code: Locale) => {
    setOpen(false);
    change(code);
  };
  const ref = useRef<HTMLDivElement>(null);
  const current = languages.find((l) => l.code === lang) ?? languages[0];

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    // translate="no": browser auto-translate must not turn "EN" into "IN" or rename the languages.
    <div ref={ref} translate="no" className={`relative notranslate ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={current.label}
        aria-busy={pending}
        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-[13.5px] font-bold transition-[color,background-color,border-color,opacity] duration-200 ${pending ? "opacity-60" : ""} ${
          open ? "border-gold/50 bg-cream" : "border-black/10 bg-neutral-50 hover:border-gold/40 hover:bg-cream"
        }`}
      >
        <current.Flag className="h-[14px] w-[21px] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]" />
        {current.code.toUpperCase()}
        <ChevronDown className={`size-4 text-neutral-500 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      <div
        role="menu"
        className={`absolute right-0 top-full z-20 mt-2 w-44 origin-top-right rounded-xl border border-black/5 bg-white p-1.5 shadow-xl transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-95 opacity-0"
        }`}
      >
        {languages.map(({ code, label, Flag }) => (
          <button
            type="button"
            key={code}
            lang={code}
            role="menuitem"
            tabIndex={open ? 0 : -1}
            onClick={() => choose(code)}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[14px] font-semibold transition-colors ${
              code === lang ? "bg-cream text-gold-dark" : "hover:bg-neutral-50"
            }`}
          >
            <Flag className="h-[14px] w-[21px] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]" />
            <span className="flex-1">{label}</span>
            {code === lang && <Check className="size-4" aria-hidden />}
          </button>
        ))}
      </div>
    </div>
  );
}
