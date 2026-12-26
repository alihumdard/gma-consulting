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
  learnMore: string;
  items: { href: string; icon: IconName; title: string; text: string }[];
};

export function ServicesSection({ eyebrow, title, cta, ctaHref, learnMore, items }: Props) {
  return (
    <section className="border-y border-black/[0.04] bg-paper py-12 lg:py-14">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-1.5">{title}</SectionTitle>
          </div>
          <Link href={ctaHref} className="group inline-flex items-center gap-2 text-[15px] font-bold text-ink transition-colors hover:text-ink/70">
            {cta}
            <ArrowRight className="arrow-nudge size-4 text-gold" aria-hidden />
          </Link>
        </Reveal>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 110} className="h-full">
              <Link
                href={item.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white p-6 shadow-[0_6px_24px_-12px_rgb(0_0_0/0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_20px_40px_-20px_rgb(0_0_0/0.25)]"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                <span className="grid size-12 place-items-center rounded-full bg-paper text-ink transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                  <Icon name={item.icon} strokeWidth={1.8} className="size-6" />
                </span>
                <h3 className="mt-4 text-[16.5px] font-bold">{item.title}</h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-grey">{item.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-gold-dark">
                  {learnMore}
                  <ArrowRight className="arrow-nudge size-4" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
