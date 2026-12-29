import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { NewsBoard, type NewsItem } from "@/components/news/NewsBoard";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { tr } from "@/content/home";
import { articles, cta, hero, newsCategories, type Article } from "@/content/news";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Actualités",
  description: "Actualités, événements et analyses de GMA Consulting : conseil, gestion de projets, communication et produits promotionnels au Niger.",
};

export default async function NewsPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.news;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);

  // Dates are formatted here (server) so the client list shows the same text it was rendered with.
  const fmt = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  const toItem = (a: Article): NewsItem => ({
    href: pageHref(base, `news/${a.slug}`),
    image: a.image,
    title: t(a.title),
    excerpt: t(a.excerpt),
    date: fmt.format(new Date(`${a.date}T00:00:00Z`)),
    category: a.category,
    categoryLabel: t(newsCategories.find((c) => c.key === a.category)!.label),
  });
  const [featured, ...rest] = articles;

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
      <NewsBoard
        featured={toItem(featured)}
        items={rest.map(toItem)}
        latest={rest.slice(0, 3).map(toItem)}
        categories={newsCategories.map((c) => ({ key: c.key, label: t(c.label), count: articles.filter((a) => a.category === c.key).length }))}
        labels={{ ...page, previous: dict.common.previous, next: dict.common.next, page: dict.common.page }}
      />
      <TailoredCta
        image={cta.image}
        title={t(cta.title)}
        titleAccent={t(cta.titleAccent)}
        text={t(cta.text)}
        button={t(cta.button)}
        href={pageHref(base, "contact")}
      />
    </>
  );
}
