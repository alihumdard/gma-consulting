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
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] items-center gap-6 px-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8">
        <Reveal className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4 lg:block">
          <div>
            <Eyebrow className="whitespace-nowrap">{eyebrow}</Eyebrow>
            <SectionTitle className="mt-2 lg:!text-[32px] lg:!leading-[38px]">{title}</SectionTitle>
          </div>
          <Link href={ctaHref} className="group inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-bold text-gold-dark hover:text-gold lg:mt-4">
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </Reveal>

        <div>
          <ul className="grid gap-4 md:grid-cols-3">
            {items.map((n, i) => (
              <Reveal as="li" key={n.href} delay={i * 110}>
                <Link
                  href={n.href}
                  title={n.title}
                  className="group flex h-full overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_6px_24px_-12px_rgb(0_0_0/0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgb(0_0_0/0.3)]"
                >
                  <div data-demo="short" className="relative w-[44%] shrink-0 overflow-hidden">
                    <Image src={n.image} alt="" fill sizes="180px" className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
                  </div>
                  <div className="flex min-h-[100px] flex-1 flex-col justify-center p-3.5">
                    <time dateTime={n.dateTime} className="self-start rounded bg-paper px-2 py-0.5 text-[11.5px] font-semibold text-ink/80">
                      {n.date}
                    </time>
                    <h3 className="mt-2 flex items-end gap-1.5 text-[13.5px] font-bold leading-snug">
                      <span className="line-clamp-2">{n.title}</span>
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
