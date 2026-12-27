"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";

type Project = { href: string; category: string; categoryLabel: string; image: string; title: string };

type Props = {
  eyebrow: string;
  title: string;
  allLabel: string;
  cta: string;
  ctaHref: string;
  empty: string;
  filters: { key: string; label: string }[];
  projects: Project[];
};

const MAX = 3;

export function ProjectsSection({ eyebrow, title, allLabel, cta, ctaHref, empty, filters, projects }: Props) {
  const [filter, setFilter] = useState("all");
  const shown = (filter === "all" ? projects : projects.filter((p) => p.category === filter)).slice(0, MAX);
  const tabs = [{ key: "all", label: allLabel }, ...filters];

  return (
    <section className="bg-paper py-12 lg:py-14">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-1.5">{title}</SectionTitle>
          </div>
          <div role="tablist" aria-label={title} className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={filter === t.key}
                onClick={() => setFilter(t.key)}
                className={`cursor-pointer rounded-md px-4 py-2.5 text-center text-[13.5px] sm:px-5 sm:py-2 font-semibold shadow-sm transition-all duration-300 ${
                  filter === t.key ? "bg-gold text-white shadow-gold/30" : "bg-white text-ink hover:-translate-y-0.5 hover:text-gold"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <Link href={ctaHref} className="group inline-flex items-center gap-2 text-[15px] font-bold text-ink transition-colors hover:text-ink/70">
            {cta}
            <ArrowRight className="arrow-nudge size-4 text-gold" aria-hidden />
          </Link>
        </Reveal>

        <div key={filter} className="mt-7 grid gap-6 md:grid-cols-3">
          {shown.length === 0 && <p className="animate-fade-up col-span-full py-10 text-center text-grey">{empty}</p>}
          {shown.map((p, i) => (
            <Reveal key={p.title} delay={i * 140} className="h-full">
            <Link
              href={p.href}
              className="group block h-full overflow-hidden rounded-xl bg-white shadow-[0_4px_18px_-10px_rgb(0_0_0/0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-20px_rgb(0_0_0/0.35)]"
            >
              <div data-demo className="relative aspect-[8/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="text-[15.5px] font-bold leading-snug">{p.title}</h3>
                  <span className="mt-2 inline-block rounded-full bg-paper px-3 py-0.5 text-[12px] font-semibold text-ink/80">
                    {p.categoryLabel}
                  </span>
                </div>
                <ArrowRight className="arrow-nudge size-5 shrink-0 text-gold" aria-hidden />
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
