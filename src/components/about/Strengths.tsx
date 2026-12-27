import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  points: { icon: IconName; title: string; text: string }[];
};

export function Strengths({ eyebrow, title, text, cta, href, points }: Props) {
  return (
    <section className="bg-paper py-8 lg:py-10">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <Reveal variant="left">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle as="h2" className="mt-1.5 max-w-[380px] !text-[28px] !leading-[1.2] sm:!text-[32px]">{title}</SectionTitle>
          <p className="mt-3 max-w-[400px] text-[14.5px] leading-relaxed text-ink/75">{text}</p>
          <Link
            href={href}
            className="btn-gold group mt-5 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-bold"
          >
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </Reveal>

        <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} className="flex items-start gap-3.5">
              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold-dark">
                <Icon name={p.icon} strokeWidth={1.8} className="size-6" />
              </span>
              <div>
                <h3 className="text-[15px] font-bold leading-tight">{p.title}</h3>
                <p className="mt-1 text-[13.5px] leading-snug text-ink/70">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
