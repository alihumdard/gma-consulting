import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { AboutSection } from "@/components/home/AboutSection";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { HeroSlider } from "@/components/home/HeroSlider";
import { NewsSection } from "@/components/home/NewsSection";
import { ProductsBand } from "@/components/home/ProductsBand";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustLogos } from "@/components/home/TrustLogos";
import { CtaBand } from "@/components/site/CtaBand";
import {
  about,
  categoryLabels,
  clientLogos,
  features,
  heroSlides,
  news,
  products,
  projectCategories,
  projects,
  services,
  testimonials,
  tr,
} from "@/content/home";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { getDictionary } from "./dictionaries";
import { pageHref } from "@/lib/links";

export const metadata: Metadata = {
  title: { absolute: "GMA Consulting — Créons l’étincelle" },
  description:
    "GMA Consulting, cabinet de conseil au Niger : expertise, gestion de projets, communication, événements et produits promotionnels.",
};

export default async function HomePage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const [dict, settings] = await Promise.all([getDictionary(), getSettings(lang)]);
  const h = dict.home;
  const base = `/${lang}`;
  const dateFmt = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <>
      <HeroSlider
        slides={heroSlides.map((s) => ({
          image: s.image,
          titleTop: tr(s.titleTop, lang),
          titleAccent: tr(s.titleAccent, lang),
          text: tr(s.text, lang),
        }))}
        eyebrow={settings.site_name}
        quoteLabel={dict.nav.quote}
        quoteHref={pageHref(base, "quote")}
        whatsappLabel={dict.common.whatsapp}
        whatsappHref={`https://wa.me/${settings.whatsapp_number.replace(/\D/g, "")}`}
        labels={{ previous: dict.common.previous, next: dict.common.next, goToSlide: dict.common.goToSlide }}
      />

      <FeatureStrip items={features.map((f) => ({ icon: f.icon, title: tr(f.title, lang), text: tr(f.text, lang) }))} />

      <AboutSection
        buildingImage={about.buildingImage}
        teamImage={about.teamImage}
        eyebrow={h.aboutEyebrow}
        title={h.aboutTitle}
        text={tr(about.text, lang)}
        points={about.points.map((p) => ({ icon: p.icon, title: tr(p.title, lang), text: tr(p.text, lang) }))}
        cta={h.aboutCta}
        href={pageHref(base, "about")}
      />

      <ServicesSection
        eyebrow={h.servicesEyebrow}
        title={h.servicesTitle}
        cta={h.servicesCta}
        ctaHref={pageHref(base, "services")}
        learnMore={dict.common.learnMore}
        items={services.map((s) => ({
          href: pageHref(base, `services/${s.slug}`),
          icon: s.icon,
          title: tr(s.title, lang),
          text: tr(s.text, lang),
        }))}
      />

      <ProjectsSection
        eyebrow={h.projectsEyebrow}
        title={h.projectsTitle}
        allLabel={h.projectsAll}
        cta={h.projectsCta}
        ctaHref={pageHref(base, "projects")}
        empty={h.projectsEmpty}
        filters={projectCategories.map((c) => ({ key: c.key, label: tr(c.label, lang) }))}
        projects={projects.map((p) => ({
          href: pageHref(base, `projects/${p.slug}`),
          category: p.category,
          categoryLabel: tr(categoryLabels[p.category], lang),
          image: p.image,
          title: tr(p.title, lang),
        }))}
      />

      <ProductsBand
        eyebrow={h.productsEyebrow}
        title={h.productsTitle}
        text={h.productsText}
        cta={h.productsCta}
        href={pageHref(base, "products")}
        items={products.map((p) => ({ image: p.image, name: tr(p.name, lang) }))}
      />

      <NewsSection
        eyebrow={h.newsEyebrow}
        title={h.newsTitle}
        cta={h.newsCta}
        ctaHref={pageHref(base, "news")}
        items={news.map((n) => ({
          href: pageHref(base, `news/${n.slug}`),
          image: n.image,
          dateTime: n.date,
          date: dateFmt.format(new Date(`${n.date}T12:00:00Z`)),
          title: tr(n.title, lang),
        }))}
      />

      <Testimonials
        eyebrow={h.testimonialsEyebrow}
        title={h.testimonialsTitle}
        text={h.testimonialsText}
        items={testimonials.map((t) => ({ quote: tr(t.quote, lang), name: t.name, role: tr(t.role, lang), photo: t.photo }))}
        labels={{ previous: dict.common.previous, next: dict.common.next }}
      />

      <TrustLogos title={h.trustTitle} logos={clientLogos} />

      <CtaBand title={h.ctaTitle} text={h.ctaText} button={h.ctaButton} href={pageHref(base, "quote")} />
    </>
  );
}
