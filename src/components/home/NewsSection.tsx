import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";

type Props = {
  eyebrow: string;
  title: string;
  cta: string;
  ctaHref: string;
  readMore: string;
  items: { href: string; image: string; date: string; dateTime: string; title: string }[];
};

export function NewsSection({ eyebrow, title, cta, ctaHref, readMore, items }: Props) {
  return (
    <section className="bg-white py-12 lg:py-14">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-1.5">{title}</SectionTitle>
          </div>
          <Link href={ctaHref} className="group inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-bold text-ink hover:text-gold-dark">
            {cta}
            <ArrowRight className="arrow-nudge size-4 text-gold" aria-hidden />
          </Link>
        </Reveal>

        <ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((n, i) => (
            <Reveal as="li" key={n.href} delay={i * 130} className="h-full">
              <Link
                href={n.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_8px_28px_-16px_rgb(0_0_0/0.25)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-22px_rgb(0_0_0/0.35)]"
              >
                {/* 3:2 matches the photos, so nothing is cropped */}
                <div data-demo="short" className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={n.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <time
                    dateTime={n.dateTime}
                    className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 text-[12px] font-bold text-ink shadow-sm"
                  >
                    <CalendarDays className="size-3.5 text-gold" aria-hidden />
                    {n.date}
                  </time>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[16.5px] font-bold leading-snug transition-colors group-hover:text-gold-dark">{n.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-bold text-gold-dark">
                    {readMore}
                    <ArrowRight className="arrow-nudge size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
