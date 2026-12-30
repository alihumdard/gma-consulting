import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/settings";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";
import { pageHref } from "@/lib/links";

/** Current year, cached for a day (Cache Components does not allow a bare `new Date()` while prerendering). */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ lang, dict, settings }: { lang: Locale; dict: Dictionary; settings: SiteSettings }) {
  const base = `/${lang}`;
  const quick = [
    { href: base, label: dict.nav.home },
    { href: pageHref(base, "about"), label: dict.nav.about },
    { href: pageHref(base, "services"), label: dict.nav.services },
    { href: pageHref(base, "projects"), label: dict.nav.projects },
  ];
  const more = [
    { href: pageHref(base, "products"), label: dict.nav.products },
    { href: pageHref(base, "team"), label: dict.nav.team },
    { href: pageHref(base, "news"), label: dict.nav.news },
    { href: pageHref(base, "quote"), label: dict.nav.quote },
  ];
  const email = settings.emails[0];
  const year = await currentYear();

  const linkCls = "inline-block text-[14.5px] text-white/85 transition-all duration-300 hover:translate-x-1 hover:text-gold";
  const headCls = "relative mb-5 pb-3 text-[16px] font-bold text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-8 after:bg-gold";

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-9 px-6 py-12 sm:gap-10 sm:py-14 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
        <Reveal delay={0} className="col-span-2 sm:col-span-1">
          <Link href={base} aria-label="GMA Consulting">
            <Logo light className="w-[140px] sm:w-[160px]" />
          </Link>
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-white/80">{settings.footer_text}</p>
        </Reveal>

        <Reveal delay={120}>
          <h3 className={headCls}>{dict.footer.quickLinks}</h3>
          <ul className="space-y-2.5">
            {quick.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={240}>
          <h3 className={headCls}>{dict.footer.more}</h3>
          <ul className="space-y-2.5">
            {more.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={360} className="col-span-2 sm:col-span-1">
          <h3 className={headCls}>{dict.footer.contact}</h3>
          <ul className="space-y-3 text-[14.5px] text-white/85">
            <li className="flex items-center gap-3">
              <MapPin className="size-4 shrink-0" aria-hidden />
              {settings.address}
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-1 size-4 shrink-0" aria-hidden />
              <span className="flex flex-col gap-1">
                {settings.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="transition-colors hover:text-gold">
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li>
              <a href={`mailto:${email}`} className="flex items-center gap-3 break-all transition-colors hover:text-gold">
                <Mail className="size-4 shrink-0" aria-hidden />
                {email}
              </a>
            </li>
          </ul>
          <SocialLinks links={settings.social_links} className="mt-5 gap-5" iconClass="size-5" />
        </Reveal>
      </div>

      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col items-center justify-between gap-1 border-t border-white/15 py-4 text-center text-[12.5px] sm:flex-row sm:gap-3 sm:py-5 sm:text-[13.5px]">
          <p className="text-white/85">
            © {year} {settings.site_name}. {dict.common.rights}
            <span aria-hidden className="mx-2 text-white/35">|</span>
            <Link href={pageHref(base, "privacy")} className="underline-offset-2 transition-colors hover:text-gold hover:underline">
              {dict.common.privacy}
            </Link>
          </p>
          <p className="font-semibold text-gold">{dict.common.conception}</p>
        </div>
      </div>
    </footer>
  );
}
