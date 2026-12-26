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
    <section className="bg-white py-12 lg:py-14">
      <div className="mx-auto grid max-w-[1240px] gap-6 px-6 lg:grid-cols-[190px_1fr] lg:gap-8">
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
          <ul className="grid gap-4 md:grid-cols-3">
            {items.map((n, i) => (
              <Reveal as="li" key={n.href} delay={i * 110}>
                <Link
                  href={n.href}
                  title={n.title}
                  className="group flex h-full overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_6px_24px_-12px_rgb(0_0_0/0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgb(0_0_0/0.3)]"
                >
                  <div className="relative w-[36%] shrink-0 overflow-hidden">
                    <Image src={n.image} alt="" fill sizes="140px" className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
                  </div>
                  <div className="flex min-h-[112px] flex-1 flex-col justify-center p-3.5">
                    <time dateTime={n.dateTime} className="self-start rounded bg-cream px-2 py-0.5 text-[11.5px] font-semibold text-gold-dark">
                      {n.date}
                    </time>
                    <h3 className="mt-2 flex items-end gap-1.5 text-[13.5px] font-bold leading-snug">
                      <span className="line-clamp-3">{n.title}</span>
                      <ArrowRight className="arrow-nudge mb-0.5 size-4 shrink-0 text-gold" aria-hidden />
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
