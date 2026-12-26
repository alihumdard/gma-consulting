import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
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
  // The site has its own FR/EN versions: stop the browser from machine-translating one into the other
  other: { google: "notranslate" },
};

export async function generateStaticParams() {
  return locales.map((l) => ({ lang: l }));
}

export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const [dict, settings] = await Promise.all([getDictionary(), getSettings(lang)]);

  return (
    <html lang={lang} translate="no" className={`notranslate ${manrope.variable} antialiased`}>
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
        />
        <main>{children}</main>
        <Footer lang={lang} dict={dict} settings={settings} />
        <WhatsAppButton number={settings.whatsapp_number} label={dict.common.chatWhatsapp} />
      </body>
    </html>
  );
}
