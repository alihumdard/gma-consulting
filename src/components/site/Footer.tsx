import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import type { SiteSettings } from "@/lib/settings";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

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
    { href: `${base}/about`, label: dict.nav.about },
    { href: `${base}/services`, label: dict.nav.services },
    { href: `${base}/projects`, label: dict.nav.projects },
  ];
  const more = [
    { href: `${base}/products`, label: dict.nav.products },
    { href: `${base}/team`, label: dict.nav.team },
    { href: `${base}/news`, label: dict.nav.news },
    { href: `${base}/quote`, label: dict.nav.quote },
  ];
  const phone = settings.phones[0];
  const email = settings.emails[0];
  const year = await currentYear();

  const linkCls = "inline-block text-[14.5px] text-white/85 transition-all duration-300 hover:translate-x-1 hover:text-gold";
  const headCls = "relative mb-5 pb-3 text-[16px] font-bold text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-8 after:bg-gold";

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
        <div>
          <Link href={base} aria-label="GMA Consulting">
            <Logo light />
          </Link>
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-white/80">{settings.footer_text}</p>
        </div>

        <div>
          <h3 className={headCls}>{dict.footer.quickLinks}</h3>
          <ul className="space-y-2.5">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={headCls}>{dict.footer.more}</h3>
          <ul className="space-y-2.5">
            {more.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={headCls}>{dict.footer.contact}</h3>
          <ul className="space-y-3 text-[14.5px] text-white/85">
            <li className="flex items-center gap-3">
              <MapPin className="size-4 shrink-0" aria-hidden />
              {settings.address}
            </li>
            <li>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                <Phone className="size-4 shrink-0" aria-hidden />
                {phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`} className="flex items-center gap-3 break-all transition-colors hover:text-gold">
                <Mail className="size-4 shrink-0" aria-hidden />
                {email}
              </a>
            </li>
          </ul>
          <SocialLinks links={settings.social_links} className="mt-5 gap-5" iconClass="size-5" />
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 py-6 text-[13.5px] sm:flex-row">
          <p className="text-white/85">
            © {year} {settings.site_name}. {dict.common.rights}
          </p>
          <p className="font-semibold text-gold">{dict.common.conception}</p>
        </div>
      </div>
    </footer>
  );
}
