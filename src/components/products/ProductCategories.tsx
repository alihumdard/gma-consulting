"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Pagination } from "@/components/site/Pagination";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  more: string;
  href: string;
  items: { icon: IconName; image: string; title: string; text: string }[];
  labels: { previous: string; next: string; page: string };
};

/** Cards per page: two rows of three on desktop. */
const PER_PAGE = 6;

/**
 * "A wide range of branded items": heading with a side note, then product-family cards (cut-out photo on beige, text right),
 * six per page; page numbers only appear once there are more.
 */
export function ProductCategories({ eyebrow, title, text, more, href, items, labels }: Props) {
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = items.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const goTo = (n: number) => {
    setPage(Math.min(Math.max(1, n), pages));
    // Bring the top of the grid back into view so the new cards are seen from the first one
    const top = gridRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy({ top: top - 160, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid gap-5 lg:grid-cols-[1fr_minmax(0,500px)] lg:items-center lg:gap-12">
          <Reveal variant="left">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-2 max-w-[520px]">{title}</SectionTitle>
          </Reveal>
          <Reveal variant="right">
            <p className="border-l-2 border-gold pl-5 text-[15px] leading-relaxed text-ink/75">{text}</p>
          </Reveal>
        </div>

        <div ref={gridRef} key={current} className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 130} className="h-full">
              <Link
                href={href}
                aria-label={`${p.title}: ${more}`}
                className="group flex h-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_8px_30px_-16px_rgb(0_0_0/0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_22px_44px_-22px_rgb(0_0_0/0.3)]"
              >
                <div className="relative w-[46%] shrink-0 bg-gradient-to-br from-[#f6efe4] to-[#e9dccb]">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1240px) 180px, (min-width: 1024px) 14vw, (min-width: 640px) 22vw, 44vw"
                    className="object-contain p-4 drop-shadow-[0_12px_14px_rgb(0_0_0/0.25)] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex min-h-[200px] flex-1 flex-col p-5">
                  <Icon name={p.icon} strokeWidth={1.7} className="size-8 text-gold" />
                  <h3 className="mt-3 text-[17px] font-extrabold leading-snug">{p.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/70">{p.text}</p>
                  <div className="mt-auto pt-4">
                    <span className="grid h-8 w-11 place-items-center rounded-full border-2 border-gold text-gold-dark transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Pagination pages={pages} current={current} onChange={goTo} labels={labels} />
      </div>
    </section>
  );
}
