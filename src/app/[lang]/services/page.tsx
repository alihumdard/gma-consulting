import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { ProcessSteps } from "@/components/services/ProcessSteps";
import { ServiceCards } from "@/components/services/ServiceCards";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { services, tr } from "@/content/home";
import { cta, hero, intro, process, serviceImages } from "@/content/services";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Conseil & stratégie, gestion de projets, communication & événements et produits promotionnels : les domaines d’expertise de GMA Consulting au Niger.",
};

export default async function ServicesPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.services;
  const base = `/${lang}`;

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        titleAccent={page.titleAccent}
        text={page.text}
        image={hero.image}
        breadcrumb={{ home: dict.nav.home, href: base, items: [page.breadcrumb] }}
      />
      <ServiceCards
        eyebrow={tr(intro.eyebrow, lang)}
        title={tr(intro.title, lang)}
        text={tr(intro.text, lang)}
        learnMore={dict.common.learnMore}
        items={services.map((s) => ({
          href: pageHref(base, `services/${s.slug}`),
          image: serviceImages[s.slug],
          icon: s.icon,
          title: tr(s.title, lang),
          text: tr(s.text, lang),
        }))}
      />
      <ProcessSteps
        eyebrow={tr(process.eyebrow, lang)}
        title={tr(process.title, lang)}
        cta={tr(process.cta, lang)}
        href={pageHref(base, "contact")}
        steps={process.steps.map((s) => ({ icon: s.icon, title: tr(s.title, lang), text: tr(s.text, lang) }))}
      />
      <TailoredCta
        image={cta.image}
        title={tr(cta.title, lang)}
        titleAccent={tr(cta.titleAccent, lang)}
        text={tr(cta.text, lang)}
        button={dict.nav.quote}
        href={pageHref(base, "quote")}
      />
    </>
  );
}
