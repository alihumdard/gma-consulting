import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as langParam } from "next/root-params";
import { ProcessSteps } from "@/components/services/ProcessSteps";
import { TailoredCta } from "@/components/services/TailoredCta";
import { CoverList } from "@/components/services/detail/CoverList";
import { DetailIntro } from "@/components/services/detail/DetailIntro";
import { ValueResults } from "@/components/services/detail/ValueResults";
import { PageHero } from "@/components/site/PageHero";
import { services, tr } from "@/content/home";
import { serviceDetails } from "@/content/serviceDetails";
import { cta as servicesCta } from "@/content/services";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../../dictionaries";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: tr(service.title, lang), description: tr(service.text, lang) };
}

export default async function ServiceDetailPage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();

  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.serviceDetail;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={t(detail.heroTitle)}
        titleAccent={t(detail.heroAccent)}
        text={t(detail.heroText)}
        image={detail.heroImage}
        breadcrumb={{
          home: dict.nav.home,
          href: base,
          items: [{ label: dict.pages.services.breadcrumb, href: pageHref(base, "services") }, t(service.title)],
        }}
      />
      <DetailIntro
        image={detail.introImage}
        eyebrow={t(service.title)}
        title={t(detail.introTitle)}
        text={t(detail.introText)}
        highlights={detail.highlights.map((h) => ({ icon: h.icon, title: t(h.title) }))}
      />
      <CoverList
        eyebrow={page.coverEyebrow}
        title={t(detail.coverTitle)}
        text={t(detail.coverText)}
        icon={detail.coverIcon}
        items={detail.coverItems.map((c) => ({ title: t(c.title), text: t(c.text) }))}
      />
      <ProcessSteps
        eyebrow={page.processEyebrow}
        title={t(detail.processTitle)}
        steps={detail.steps.map((s) => ({ icon: s.icon, title: t(s.title), text: t(s.text) }))}
      />
      <ValueResults
        eyebrow={page.resultsEyebrow}
        title={page.resultsTitle}
        items={detail.results.map((r) => ({ icon: r.icon, title: t(r.title) }))}
      />
      <TailoredCta
        image={servicesCta.image}
        title={t(detail.ctaTitle)}
        titleAccent={t(detail.ctaAccent)}
        text={t(detail.ctaText)}
        button={dict.nav.quote}
        href={pageHref(base, "quote")}
      />
    </>
  );
}
