import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { BrandingSolution } from "@/components/products/BrandingSolution";
import { ProductCategories } from "@/components/products/ProductCategories";
import { WhyChoose } from "@/components/products/WhyChoose";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { tr } from "@/content/home";
import { branding, categories, cta, hero, intro, why } from "@/content/products";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Produits promotionnels",
  description:
    "Casquettes, mugs, sacs, clés USB, coffrets cadeaux et papeterie personnalisés : les produits promotionnels de GMA Consulting au Niger.",
};

export default async function ProductsPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.products;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);
  const quote = pageHref(base, "quote");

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
      <ProductCategories
        eyebrow={t(intro.eyebrow)}
        title={t(intro.title)}
        text={t(intro.text)}
        more={page.more}
        href={quote}
        items={categories.map((c) => ({ icon: c.icon, image: c.image, title: t(c.title), text: t(c.text) }))}
        labels={{ previous: dict.common.previous, next: dict.common.next, page: dict.common.page }}
      />
      <WhyChoose title={t(why.title)} items={why.items.map((w) => ({ icon: w.icon, title: t(w.title) }))} />
      <BrandingSolution
        image={branding.image}
        eyebrow={t(branding.eyebrow)}
        title={t(branding.title)}
        text={t(branding.text)}
        cta={t(branding.cta)}
        href={quote}
      />
      <TailoredCta
        image={cta.image}
        title={t(cta.title)}
        titleAccent={t(cta.titleAccent)}
        text={t(cta.text)}
        button={dict.nav.quote}
        href={quote}
      />
    </>
  );
}
