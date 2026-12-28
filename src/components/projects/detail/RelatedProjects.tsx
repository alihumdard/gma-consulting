import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  eyebrow: string;
  title: string;
  cta: string;
  ctaHref: string;
  items: { href: string; image: string; title: string; category: string; categoryIcon: IconName }[];
};

/** "Explore more projects": three compact cards (photo, category, title, round arrow) and a link to the full list. */
export function RelatedProjects({ eyebrow, title, cta, ctaHref, items }: Props) {
  return (
    <section className="bg-[#f9f8f3] py-12 lg:py-14">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal variant="left">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-2 lg:!text-[36px] lg:!leading-[44px]">{title}</SectionTitle>
          </Reveal>
          <Reveal variant="right" className="shrink-0">
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-2 rounded-lg border-2 border-gold px-5 py-2.5 text-[14px] font-bold text-ink transition-colors duration-300 hover:bg-gold hover:text-white"
            >
              {cta}
              <ArrowRight className="arrow-nudge size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.title} delay={i * 130} className="h-full">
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
                <div className="flex flex-1 items-end justify-between gap-4 p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink/70">
                      <Icon name={p.categoryIcon} strokeWidth={1.9} className="size-4 text-gold-dark" />
                      {p.category}
                    </span>
                    <h3 className="mt-1.5 text-[16.5px] font-bold leading-snug">{p.title}</h3>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-gold text-gold-dark transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
