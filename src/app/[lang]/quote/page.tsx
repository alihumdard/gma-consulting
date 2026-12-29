import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { QuoteAside } from "@/components/quote/QuoteAside";
import { RequestForm } from "@/components/forms/RequestForm";
import { QuoteProcess } from "@/components/quote/QuoteProcess";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import { services, tr } from "@/content/home";
import { budgets, ctaImage, hero, steps, timelines, why } from "@/content/quote";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getSettings } from "@/lib/settings";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Demandez un devis personnalisé à GMA Consulting : conseil, gestion de projets, communication, événements et produits promotionnels.",
};

export default async function QuotePage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const [dict, settings] = await Promise.all([getDictionary(), getSettings(lang)]);
  const page = dict.pages.quote;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        titleAccent={page.titleAccent}
        text={page.text}
        image={hero.image}
        focus="wideRightDim"
        mobileImage={hero.mobileImage}
        accentBreak
        narrowText
        breadcrumb={{ home: dict.nav.home, href: base, items: [page.breadcrumb] }}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0">
            <Reveal variant="left">
              <Eyebrow>{page.formEyebrow}</Eyebrow>
              <SectionTitle className="mt-2">{page.formTitle}</SectionTitle>
              <p className="mt-3 max-w-[640px] text-[15.5px] leading-relaxed text-ink/75">{page.formText}</p>
            </Reveal>
            <Reveal className="mt-7">
              <RequestForm
                services={[...services.map((s) => t(s.title)), page.otherService]}
                timelines={timelines.map(t)}
                budgets={budgets.map(t)}
                mailTo={settings.emails[0]}
                labels={page}
              />
            </Reveal>
          </div>

          <QuoteAside
            whyTitle={page.whyTitle}
            why={why.map((w) => ({ icon: w.icon, title: t(w.title), text: t(w.text) }))}
            direct={{
              title: page.direct,
              text: page.directText,
              schedule: page.schedule,
              scheduleHref: `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(page.scheduleMsg)}`,
            }}
            contact={{ phone: settings.phones[0], email: settings.emails[0], address: settings.address }}
          />
        </div>
      </section>

      <QuoteProcess title={page.processTitle} steps={steps.map((s) => ({ icon: s.icon, title: t(s.title), text: t(s.text) }))} />

      <TailoredCta
        image={ctaImage}
        title={page.ctaTitle}
        titleAccent={page.ctaAccent}
        titleEnd={page.ctaEnd}
        text={page.ctaText}
        button={page.ctaButton}
        href={pageHref(base, "contact")}
      />
    </>
  );
}
