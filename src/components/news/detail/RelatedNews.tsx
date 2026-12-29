import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, DateLine } from "@/components/news/parts";
import { Reveal } from "@/components/site/Reveal";

type Item = { href: string; image: string; title: string; date: string; categoryLabel: string };

/** "Related News & Insights": three compact cards with a round arrow, under a gold-barred title. */
export function RelatedNews({ title, items }: { title: string; items: Item[] }) {
  return (
    <section className="bg-white pb-14 lg:pb-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="border-t border-black/[0.08] pt-10">
          <Reveal variant="left">
            <h2 className="border-l-4 border-gold pl-3 text-[26px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[30px]">{title}</h2>
          </Reveal>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((n, i) => (
              <Reveal key={n.href + n.title} delay={i * 120} className="h-full">
                <Link
                  href={n.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-[0_8px_26px_-16px_rgb(0_0_0/0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_22px_40px_-22px_rgb(0_0_0/0.3)]"
                >
                  <span className="relative block aspect-[16/7] overflow-hidden">
                    <Image src={n.image} alt="" fill sizes="(min-width: 1240px) 390px, (min-width: 640px) 45vw, 92vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    <Badge>{n.categoryLabel}</Badge>
                  </span>
                  <span className="flex flex-1 items-end justify-between gap-4 px-5 pb-5 pt-4">
                    <span>
                      <DateLine date={n.date} />
                      <span className="mt-2 line-clamp-2 min-h-[2lh] text-[17px] font-extrabold leading-snug transition-colors group-hover:text-gold-dark">{n.title}</span>
                    </span>
                    <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-gold text-gold-dark transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                      <ArrowRight className="size-4" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
