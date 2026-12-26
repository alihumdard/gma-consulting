import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/settings";
import { SocialLinks } from "./SocialLinks";

export function TopBar({ settings }: { settings: SiteSettings }) {
  const phone = settings.phones[0];
  const email = settings.emails[0];
  return (
    <div className="hidden bg-ink text-[13px] text-white md:block">
      <div className="mx-auto flex h-10 max-w-[1200px] items-center justify-between px-6">
        <ul className="flex items-center gap-5">
          <li className="flex items-center gap-2">
            <MapPin className="size-3.5" aria-hidden />
            {settings.address}
          </li>
          <li aria-hidden className="h-3.5 w-px bg-white/30" />
          <li>
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 transition-colors hover:text-gold">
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
