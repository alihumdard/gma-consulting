import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { ProjectStats } from "@/components/projects/ProjectStats";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { categoryLabels, projectCategories, projects, tr } from "@/content/home";
import { hero, portfolio, stats } from "@/content/projects";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Événements institutionnels, formations, conseil et produits promotionnels : une sélection de projets réalisés par GMA Consulting.",
};

export default async function ProjectsPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.projects;
  const h = dict.home;
  const base = `/${lang}`;
  const iconOf = Object.fromEntries(projectCategories.map((c) => [c.key, c.icon]));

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
      <ProjectsGrid
        eyebrow={tr(portfolio.eyebrow, lang)}
        title={tr(portfolio.title, lang)}
        titleAccent={tr(portfolio.titleAccent, lang)}
        text={tr(portfolio.text, lang)}
        allLabel={h.projectsAll}
        empty={h.projectsEmpty}
        viewProject={tr(portfolio.viewProject, lang)}
        filters={projectCategories.map((c) => ({ key: c.key, label: tr(c.label, lang), icon: c.icon }))}
        projects={projects.map((p) => ({
          href: pageHref(base, `projects/${p.slug}`),
          category: p.category,
          categoryLabel: tr(categoryLabels[p.category], lang),
          categoryIcon: iconOf[p.category],
          image: p.image,
          title: tr(p.title, lang),
          text: tr(p.text, lang),
        }))}
        labels={{ previous: dict.common.previous, next: dict.common.next, page: dict.common.page }}
      />
      <ProjectStats stats={stats.map((s) => ({ icon: s.icon, value: s.value, label: tr(s.label, lang) }))} />
      <CtaBand title={h.ctaTitle} text={h.ctaText} button={h.ctaButton} href={pageHref(base, "quote")} />
    </>
  );
}
