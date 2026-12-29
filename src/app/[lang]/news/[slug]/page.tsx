import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as langParam } from "next/root-params";
import { Article } from "@/components/news/detail/Article";
import { DetailSidebar } from "@/components/news/detail/DetailSidebar";
import { RelatedNews } from "@/components/news/detail/RelatedNews";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { tr } from "@/content/home";
import { articles, cta, hero, newsCategories, type Article as ArticleData } from "@/content/news";
import { newsDetails } from "@/content/newsDetails";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../../dictionaries";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: tr(article.title, lang),
    description: tr(article.excerpt, lang),
    openGraph: { title: tr(article.title, lang), description: tr(article.excerpt, lang), images: [article.image], type: "article" },
  };
}

export default async function NewsDetailPage({ params }: PageProps<"/[lang]/news/[slug]">) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  const detail = newsDetails[slug];
  if (!article || !detail) notFound();

  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const news = dict.pages.news;
  const page = dict.pages.newsDetail;
  const base = `/${lang}`;
  const newsHref = pageHref(base, "news");
  const t = (v: { fr: string; en: string }) => tr(v, lang);
  const fmt = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  const date = (a: ArticleData) => fmt.format(new Date(`${a.date}T00:00:00Z`));
  const categoryLabel = (a: ArticleData) => t(newsCategories.find((c) => c.key === a.category)!.label);
  const toItem = (a: ArticleData) => ({
    href: pageHref(base, `news/${a.slug}`),
    image: a.image,
    title: t(a.title),
    date: date(a),
    categoryLabel: categoryLabel(a),
  });

  const title = t(article.title);
  const others = articles.filter((a) => a.slug !== slug);
  // Same category first, then the newest of the rest.
  const related = [...others.filter((a) => a.category === article.category), ...others.filter((a) => a.category !== article.category)].slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={news.eyebrow}
        title={news.title}
        titleAccent={news.titleAccent}
        text={news.text}
        image={hero.image}
        focus="wideRight"
        mobileImage={hero.mobileImage}
        breadcrumb={{ home: dict.nav.home, href: base, items: [{ label: news.breadcrumb, href: newsHref }, title] }}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_330px]">
          <Article
            title={title}
            lead={t(article.excerpt)}
            image={article.image}
            date={date(article)}
            categoryLabel={categoryLabel(article)}
            intro={t(detail.intro)}
            highlights={detail.highlights.map(t)}
            outcome={t(detail.outcome)}
            quote={{ text: t(detail.quote.text), name: detail.quote.name, role: t(detail.quote.role) }}
            gallery={detail.gallery}
            labels={page}
          />
          <DetailSidebar
            newsHref={newsHref}
            current={article.category}
            categories={newsCategories.map((c) => ({ key: c.key, label: t(c.label), count: articles.filter((a) => a.category === c.key).length }))}
            recent={others.slice(0, 5).map(toItem)}
            labels={{ ...news, recent: page.recent }}
          />
        </div>
      </section>

      <RelatedNews title={page.related} items={related.map(toItem)} />

      <TailoredCta
        image={cta.image}
        title={page.ctaTitle}
        titleAccent={page.ctaAccent}
        text={page.ctaText}
        button={page.ctaButton}
        href={pageHref(base, "contact")}
      />
    </>
  );
}
