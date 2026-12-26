import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { Footer } from "@/components/site/Footer";
import { Mail, Phone } from "lucide-react";
import { Header } from "@/components/site/Header";
import { SocialLinks } from "@/components/site/SocialLinks";
import { TopBar } from "@/components/site/TopBar";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { services, tr } from "@/content/home";
import { manrope } from "@/lib/fonts";
import { defaultLocale, hasLocale, locales } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { getDictionary } from "./dictionaries";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: "GMA Consulting", template: "%s | GMA Consulting" },
};

export async function generateStaticParams() {
  return locales.map((l) => ({ lang: l }));
}

export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const [dict, settings] = await Promise.all([getDictionary(), getSettings(lang)]);

  return (
    <html lang={lang} className={`${manrope.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <div aria-hidden className="scroll-progress" />
        {/* Without JavaScript, show content that would otherwise wait for the scroll reveal */}
        <noscript>
          <style>{`.reveal,.reveal>*{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}`}</style>
        </noscript>
        <TopBar settings={settings} />
        <Header
          lang={lang}
          nav={dict.nav}
          services={services.map((s) => ({ slug: s.slug, title: tr(s.title, lang) }))}
          contact={
            <div className="flex items-center gap-2.5">
              <a
                href={`tel:${settings.phones[0].replace(/\s/g, "")}`}
                aria-label={settings.phones[0]}
                className="grid size-11 place-items-center rounded-full bg-gold/10 text-gold-dark transition-colors hover:bg-gold hover:text-white"
              >
                <Phone className="size-[18px]" aria-hidden />
              </a>
              <a
                href={`mailto:${settings.emails[0]}`}
                aria-label={settings.emails[0]}
                className="grid size-11 place-items-center rounded-full bg-gold/10 text-gold-dark transition-colors hover:bg-gold hover:text-white"
              >
                <Mail className="size-[18px]" aria-hidden />
              </a>
              <span aria-hidden className="mx-1.5 h-7 w-px bg-black/10" />
              <SocialLinks links={settings.social_links} className="gap-4 text-ink" iconClass="size-[19px]" />
            </div>
          }
        />
        <main>{children}</main>
        <Footer lang={lang} dict={dict} settings={settings} />
        <WhatsAppButton number={settings.whatsapp_number} label={dict.common.chatWhatsapp} />
      </body>
    </html>
  );
}
