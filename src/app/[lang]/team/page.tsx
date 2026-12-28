import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { PageHero } from "@/components/site/PageHero";
import { Leadership } from "@/components/team/Leadership";
import { TeamCta } from "@/components/team/TeamCta";
import { TeamGrid } from "@/components/team/TeamGrid";
import { TeamValues } from "@/components/team/TeamValues";
import { tr } from "@/content/home";
import { cta, hero, intro, leadership, members, values } from "@/content/team";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Équipe",
  description: "L’équipe de GMA Consulting : des experts en conseil, gestion de projets, communication et produits promotionnels au Niger.",
};

export default async function TeamPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.team;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);
  const contact = pageHref(base, "contact");

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        titleAccent={page.titleAccent}
        text={page.text}
        image={hero.image}
        focus="wideRight"
        mobileImage={hero.mobileImage}
        breadcrumb={{ home: dict.nav.home, href: base, items: [page.breadcrumb] }}
      />
      <TeamGrid
        eyebrow={t(intro.eyebrow)}
        title={t(intro.title)}
        text={t(intro.text)}
        cta={t(intro.cta)}
        ctaHref={contact}
        members={members.map((m) => ({ name: m.name, role: t(m.role), photo: m.photo }))}
      />
      <Leadership
        eyebrow={t(leadership.eyebrow)}
        title={t(leadership.title)}
        titleAccent={t(leadership.titleAccent)}
        text={t(leadership.text)}
        cta={t(leadership.cta)}
        ctaHref={contact}
        leader={{
          name: leadership.leader.name,
          role: t(leadership.leader.role),
          photo: leadership.leader.photo,
          quote: t(leadership.leader.quote),
        }}
      />
      <TeamValues
        eyebrow={t(values.eyebrow)}
        title={t(values.title)}
        items={values.items.map((v) => ({ icon: v.icon, title: t(v.title), text: t(v.text) }))}
      />
      <TeamCta
        image={cta.image}
        title={t(cta.title)}
        titleAccent={t(cta.titleAccent)}
        titleEnd={t(cta.titleEnd)}
        text={t(cta.text)}
        button={dict.nav.quote}
        href={pageHref(base, "quote")}
      />
    </>
  );
}
