import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";

type Props = {
  eyebrow: string;
  title: string;
  cta: string;
  ctaHref: string;
  items: { href: string; image: string; date: string; dateTime: string; title: string }[];
};

/** Mockup layout: heading on the left, three compact horizontal cards, "view all" above them on the right. */
export function NewsSection({ eyebrow, title, cta, ctaHref, items }: Props) {
  return (
    <section className="bg-white py-12 lg:py-14">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-6 px-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-center lg:gap-7">
        <Reveal className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4 lg:block">
          <div>
            <Eyebrow className="whitespace-nowrap">{eyebrow}</Eyebrow>
            <SectionTitle className="mt-2 lg:!text-[32px] lg:!leading-[38px]">{title}</SectionTitle>
          </div>
          <Link href={ctaHref} className="group inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-bold text-ink hover:text-gold-dark lg:hidden">
            {cta}
            <ArrowRight className="arrow-nudge size-4 text-gold" aria-hidden />
          </Link>
        </Reveal>

        <div>
          <Reveal variant="fade" className="mb-3 hidden justify-end lg:flex">
            <Link href={ctaHref} className="group inline-flex items-center gap-1.5 text-[14px] font-bold text-ink hover:text-gold-dark">
              {cta}
              <ArrowRight className="arrow-nudge size-4 text-gold" aria-hidden />
            </Link>
          </Reveal>
          <ul className="grid gap-3.5 md:grid-cols-3">
            {items.map((n, i) => (
              <Reveal as="li" key={n.title} delay={i * 110} className="h-full">
                <Link
                  href={n.href}
                  className="group flex h-full items-center gap-3 rounded-xl border border-black/[0.07] bg-white p-2.5 shadow-[0_6px_24px_-14px_rgb(0_0_0/0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_18px_36px_-18px_rgb(0_0_0/0.3)]"
                >
                  {/* 3:2 thumbnail, the photos' own shape, so nothing is cropped */}
                  <div data-demo="short" className="relative aspect-[3/2] w-[36%] shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={n.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 140px, 40vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0 flex-1 py-0.5 pr-1">
                    <time dateTime={n.dateTime} className="text-[12px] font-bold text-gold-dark">
                      {n.date}
                    </time>
                    <div className="mt-1 flex items-end gap-2">
                      <h3 className="flex-1 text-[13.5px] font-bold leading-snug transition-colors group-hover:text-gold-dark">{n.title}</h3>
                      <ArrowRight className="arrow-nudge mb-0.5 size-4 shrink-0 text-gold" aria-hidden />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
