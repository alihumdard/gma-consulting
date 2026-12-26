import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/settings";
import { SocialLinks } from "./SocialLinks";

export function TopBar({ settings }: { settings: SiteSettings }) {
  const phone = settings.phones[0];
  const email = settings.emails[0];
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  return (
    <div className="bg-ink text-white">
      {/* Phones: phone number, email and social icons on one compact line */}
      <div className="flex h-9 items-center justify-between gap-3 px-6 text-[12.5px] md:hidden">
        <a href={tel} className="flex items-center gap-1.5 font-semibold transition-colors hover:text-gold">
          <Phone className="size-3.5 text-gold" aria-hidden />
          {phone}
        </a>
        <div className="flex items-center gap-3.5">
          <a href={`mailto:${email}`} aria-label={email} className="transition-colors hover:text-gold">
            <Mail className="size-4" aria-hidden />
          </a>
          <span aria-hidden className="h-3.5 w-px bg-white/30" />
          <SocialLinks links={settings.social_links} className="gap-3.5" iconClass="size-4" />
        </div>
      </div>

      <div className="mx-auto hidden h-10 max-w-[1240px] items-center justify-between px-6 text-[13px] md:flex">
        <ul className="flex items-center gap-5">
          <li className="flex items-center gap-2">
            <MapPin className="size-3.5" aria-hidden />
            {settings.address}
          </li>
          <li aria-hidden className="h-3.5 w-px bg-white/30" />
          <li>
            <a href={tel} className="flex items-center gap-2 transition-colors hover:text-gold">
              <Phone className="size-3.5" aria-hidden />
              {phone}
            </a>
          </li>
          <li aria-hidden className="h-3.5 w-px bg-white/30" />
          <li>
            <a href={`mailto:${email}`} className="flex items-center gap-2 transition-colors hover:text-gold">
              <Mail className="size-3.5" aria-hidden />
              {email}
            </a>
          </li>
        </ul>
        <SocialLinks links={settings.social_links} className="gap-4" iconClass="size-4" />
      </div>
    </div>
  );
}
