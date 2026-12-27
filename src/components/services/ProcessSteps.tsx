import Link from "next/link";
import { ArrowRight, ChevronsRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  eyebrow: string;
  title: string;
  /** Optional outline button beside the heading. */
  cta?: string;
  href?: string;
  steps: { icon: IconName; title: string; text: string }[];
};

/** "Our working process": four numbered steps joined by chevrons (a 2x2 grid on phones). */
export function ProcessSteps({ eyebrow, title, cta, href, steps }: Props) {
  return (
    <section className="bg-[#f9f8f3] py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal variant="left">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-2 max-w-[560px] lg:!text-[36px] lg:!leading-[44px]">{title}</SectionTitle>
          </Reveal>
          {cta && href && (
            <Reveal variant="right" className="shrink-0">
              <Link
                href={href}
                className="group inline-flex items-center gap-2 rounded-lg border-2 border-gold px-5 py-2.5 text-[14px] font-bold text-ink transition-colors duration-300 hover:bg-gold hover:text-white"
              >
                {cta}
                <ArrowRight className="arrow-nudge size-4" aria-hidden />
              </Link>
            </Reveal>
          )}
        </div>

        <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4 lg:gap-x-8">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 160} className="relative flex flex-col items-center text-center">
              {i < steps.length - 1 && (
                <ChevronsRight
                  aria-hidden
                  className="absolute -right-4 top-[30px] hidden size-6 translate-x-1/2 text-gold lg:block"
                  strokeWidth={2}
                />
              )}
              <span className="group relative grid size-[76px] place-items-center rounded-full border-2 border-gold/50 bg-white text-gold-dark shadow-[0_10px_24px_-14px_rgb(194_141_44/0.6)] transition-colors duration-300 hover:bg-gold hover:text-white">
                <Icon name={s.icon} strokeWidth={1.7} className="size-8" />
                <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-gold text-[13px] font-bold text-white ring-4 ring-[#f9f8f3]">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-4 text-[17px] font-bold">{s.title}</h3>
              <p className="mt-1.5 max-w-[220px] text-[14px] leading-relaxed text-grey">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
