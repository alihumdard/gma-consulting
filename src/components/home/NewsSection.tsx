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

export function NewsSection({ eyebrow, title, cta, ctaHref, items }: Props) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1240px] gap-6 px-6 lg:grid-cols-[230px_1fr] lg:gap-8">
        <Reveal className="flex items-end justify-between gap-4 lg:block">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-1.5 !text-[26px] sm:!text-[28px]">{title}</SectionTitle>
          </div>
          <Link href={ctaHref} className="group inline-flex items-center gap-1.5 text-[14px] font-bold text-gold-dark hover:text-gold lg:hidden">
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </Reveal>

        <div>
          <div className="mb-3 hidden justify-end lg:flex">
            <Link href={ctaHref} className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-gold-dark hover:text-gold">
              {cta}
              <ArrowRight className="arrow-nudge size-4" aria-hidden />
            </Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {items.map((n, i) => (
              <Reveal as="li" key={n.href} delay={i * 110}>
                <Link
                  href={n.href}
                  className="group flex h-full overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_6px_24px_-12px_rgb(0_0_0/0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgb(0_0_0/0.3)]"
                >
                  <div className="relative w-[38%] shrink-0 overflow-hidden">
                    <Image src={n.image} alt="" fill sizes="140px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex min-h-[118px] flex-1 flex-col p-4">
                    <time dateTime={n.dateTime} className="self-start rounded bg-cream px-2 py-0.5 text-[11.5px] font-semibold text-gold-dark">
                      {n.date}
                    </time>
                    <h3 className="mt-2.5 flex-1 text-[13.5px] font-bold leading-snug">
                      {n.title}
                      <ArrowRight className="arrow-nudge ml-1.5 inline size-4 text-gold" aria-hidden />
                    </h3>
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
