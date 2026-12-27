"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Project = { href: string; category: string; categoryLabel: string; categoryIcon: IconName; image: string; title: string; text: string };

type Props = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  text: string;
  allLabel: string;
  empty: string;
  viewProject: string;
  filters: { key: string; label: string; icon: IconName }[];
  projects: Project[];
  labels: { previous: string; next: string; page: string };
};

/** Cards per page: two rows of three on desktop. */
const PER_PAGE = 6;

/**
 * "Our portfolio": centred heading, filter tabs with icons, and the projects as cards (photo, category, title, summary),
 * six per page. The page numbers only appear once there is more than one page; changing the filter goes back to page 1.
 */
export function ProjectsGrid({ eyebrow, title, titleAccent, text, allLabel, empty, viewProject, filters, projects, labels }: Props) {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const goTo = (n: number) => {
    setPage(Math.min(Math.max(1, n), pages));
    // Bring the top of the grid back into view so the new cards are seen from the first one
    const top = gridRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy({ top: top - 160, behavior: "smooth" });
  };
  const tabs: { key: string; label: string; icon?: IconName }[] = [{ key: "all", label: allLabel }, ...filters];

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 text-[12.5px] font-bold uppercase tracking-[0.14em] text-gold-dark">
            <span aria-hidden className="h-px w-10 bg-gold/60 sm:w-16" />
            {eyebrow}
            <span aria-hidden className="h-px w-10 bg-gold/60 sm:w-16" />
          </p>
          <SectionTitle className="mt-3 lg:!text-[40px] lg:!leading-[48px]">
            {title} <span className="text-gold">{titleAccent}</span>
          </SectionTitle>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{text}</p>
        </Reveal>

        <Reveal delay={120}>
          <div role="tablist" aria-label={title} className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
            {tabs.map((t) => {
              const on = filter === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setFilter(t.key);
                    setPage(1);
                  }}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-[14px] font-semibold transition-all duration-300 sm:px-5 ${
                    on
                      ? "border-gold bg-gold text-white shadow-[0_10px_22px_-12px_rgb(194_141_44/0.8)]"
                      : "border-black/10 bg-white text-ink hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold-dark"
                  } ${t.key === "all" ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  {t.icon && <Icon name={t.icon} strokeWidth={1.8} className="size-4" />}
                  {t.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div ref={gridRef} key={`${filter}-${current}`} className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.length === 0 && <p className="animate-fade-up col-span-full py-10 text-center text-grey">{empty}</p>}
          {shown.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 130} className="h-full">
              <Link
                href={p.href}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-[0_6px_24px_-14px_rgb(0_0_0/0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_22px_40px_-20px_rgb(0_0_0/0.3)]"
              >
                <div className="relative aspect-[2/1] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1240px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-[#fbf1dc] px-2.5 py-1 text-[12px] font-semibold text-ink/85">
                    <Icon name={p.categoryIcon} strokeWidth={1.9} className="size-3.5 text-gold-dark" />
                    {p.categoryLabel}
                  </span>
                  <h3 className="mt-3 text-[17px] font-bold leading-snug">{p.title}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-grey">{p.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-gold-dark">
                    {viewProject}
                    <ArrowRight className="arrow-nudge size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {pages > 1 && (
          <nav aria-label={labels.page} className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              disabled={current === 1}
              aria-label={labels.previous}
              className="grid size-10 cursor-pointer place-items-center rounded-lg border border-black/10 bg-white text-ink transition-colors hover:border-gold hover:text-gold-dark disabled:cursor-default disabled:opacity-40 disabled:hover:border-black/10 disabled:hover:text-ink"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goTo(n)}
                aria-current={n === current ? "page" : undefined}
                aria-label={`${labels.page} ${n}`}
                className={`grid size-10 cursor-pointer place-items-center rounded-lg border text-[14px] font-bold transition-colors ${
                  n === current
                    ? "border-gold bg-gold text-white shadow-[0_10px_22px_-12px_rgb(194_141_44/0.8)]"
                    : "border-black/10 bg-white text-ink hover:border-gold hover:text-gold-dark"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              disabled={current === pages}
              aria-label={labels.next}
              className="grid size-10 cursor-pointer place-items-center rounded-lg border border-black/10 bg-white text-ink transition-colors hover:border-gold hover:text-gold-dark disabled:cursor-default disabled:opacity-40 disabled:hover:border-black/10 disabled:hover:text-ink"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
