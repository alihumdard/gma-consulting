import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { ImpactCtaBand } from "@/components/about/ImpactCtaBand";
import { ImpactStats } from "@/components/about/ImpactStats";
import { Strengths } from "@/components/about/Strengths";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { PageHero } from "@/components/site/PageHero";
import { ctaBand, hero, impact, strengths, values, whoWeAre } from "@/content/about";
import { tr } from "@/content/home";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const about = dict.pages.about;
  const base = `/${lang}`;

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        titleAccent={about.titleAccent}
        text={about.text}
        image={hero.image}
      />
      <Breadcrumb home={dict.nav.home} href={base} items={[about.breadcrumb]} />
      <WhoWeAre
        image={whoWeAre.image}
        eyebrow={tr(whoWeAre.eyebrow, lang)}
        title={tr(whoWeAre.title, lang)}
        paragraphs={whoWeAre.paragraphs.map((p) => tr(p, lang))}
        values={values.map((v) => ({ icon: v.icon, title: tr(v.title, lang), text: tr(v.text, lang) }))}
      />
      <Strengths
        eyebrow={tr(strengths.eyebrow, lang)}
        title={tr(strengths.title, lang)}
        text={tr(strengths.text, lang)}
        cta={tr(strengths.cta, lang)}
        href={pageHref(base, "contact")}
        points={strengths.points.map((p) => ({ icon: p.icon, title: tr(p.title, lang), text: tr(p.text, lang) }))}
      />
      <ImpactStats
        image={impact.image}
        eyebrowTop={tr(impact.eyebrowTop, lang)}
        eyebrowAccent={tr(impact.eyebrowAccent, lang)}
        stats={impact.stats.map((s) => ({ icon: s.icon, value: s.value, label: tr(s.label, lang) }))}
      />
      <ImpactCtaBand
        image={ctaBand.image}
        title={tr(ctaBand.title, lang)}
        titleAccent={tr(ctaBand.titleAccent, lang)}
        text={tr(ctaBand.text, lang)}
        button={dict.nav.quote}
        href={pageHref(base, "quote")}
      />
    </>
  );
}
