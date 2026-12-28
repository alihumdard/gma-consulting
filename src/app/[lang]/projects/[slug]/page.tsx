import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as langParam } from "next/root-params";
import { CaseStudy } from "@/components/projects/detail/CaseStudy";
import { ProjectGallery } from "@/components/projects/detail/ProjectGallery";
import { ProjectInfo } from "@/components/projects/detail/ProjectInfo";
import { RelatedProjects } from "@/components/projects/detail/RelatedProjects";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { projectCategories, projects, tr } from "@/content/home";
import { detailHero, projectDetails } from "@/content/projectDetails";
import { cta as servicesCta } from "@/content/services";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../../dictionaries";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: tr(project.title, lang), description: tr(project.text, lang) };
}

export default async function ProjectDetailPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const detail = projectDetails[slug];
  if (!project || !detail) notFound();

  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.projectDetail;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);
  const category = (key: string) => projectCategories.find((c) => c.key === key)!;
  const title = t(project.title);

  // Same category first, then the rest, so the three suggestions stay relevant.
  const related = [
    ...projects.filter((p) => p.slug !== slug && p.category === project.category),
    ...projects.filter((p) => p.slug !== slug && p.category !== project.category),
  ].slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={title}
        titleAccent=""
        text={t(detail.heroText)}
        image={detailHero}
        focus="threeQuarters"
        breadcrumb={{
          home: dict.nav.home,
          href: base,
          items: [{ label: dict.pages.projects.breadcrumb, href: pageHref(base, "projects") }, title],
        }}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-6 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
          <Reveal variant="left">
            <ProjectGallery
              images={detail.gallery}
              title={title}
              labels={{ previous: dict.common.previous, next: dict.common.next, goTo: page.photo }}
            />
          </Reveal>
          <Reveal variant="right" delay={150} className="h-full">
            <ProjectInfo
              title={page.infoTitle}
              rows={[
                { icon: category(project.category).icon, label: page.category, value: t(category(project.category).label) },
                { icon: "briefcase", label: page.client, value: t(detail.client) },
                { icon: "calendar", label: page.duration, value: t(detail.duration) },
                { icon: "mapPin", label: page.location, value: t(detail.location) },
                { icon: "users", label: page.stakeholders, value: t(detail.stakeholders) },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <CaseStudy
        rows={[
          { kind: "challenge", title: page.challenge, text: t(detail.challenge) },
          { kind: "solution", title: page.solution, text: t(detail.solution) },
          { kind: "results", title: page.results, points: detail.results.map(t) },
        ]}
        testimonial={{
          quote: t(detail.testimonial.quote),
          name: detail.testimonial.name,
          role: t(detail.testimonial.role),
          photo: detail.testimonial.photo,
        }}
      />

      <RelatedProjects
        eyebrow={page.relatedEyebrow}
        title={page.relatedTitle}
        cta={page.viewAll}
        ctaHref={pageHref(base, "projects")}
        items={related.map((p) => ({
          href: pageHref(base, `projects/${p.slug}`),
          image: p.image,
          title: t(p.title),
          category: t(category(p.category).label),
          categoryIcon: category(p.category).icon,
        }))}
      />

      <TailoredCta
        image={servicesCta.image}
        title={page.ctaTitle}
        titleAccent={page.ctaAccent}
        text={page.ctaText}
        button={dict.nav.quote}
        href={pageHref(base, "quote")}
      />
    </>
  );
}
