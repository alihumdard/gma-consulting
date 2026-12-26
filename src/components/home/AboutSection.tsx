import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  points: { icon: IconName; title: string; text: string }[];
  cta: string;
  href: string;
};

export function AboutSection({ image, eyebrow, title, text, points, cta, href }: Props) {
  return (
    <section className="relative overflow-hidden bg-white py-12 lg:py-14">
      {/* Faint gold ring at the right edge, as in mockup 01 (the crescent is part of the photo) */}
      <svg
        aria-hidden
        viewBox="0 0 300 300"
        className="pointer-events-none absolute -right-40 -top-6 h-[340px] w-[340px] text-gold/[0.09] lg:h-[420px] lg:w-[420px]"
        fill="none"
      >
        <circle cx="150" cy="150" r="138" stroke="currentColor" strokeWidth="10" />
      </svg>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <Reveal variant="mask">
          <div>
            <Image
              src={image}
              alt="GMA Consulting"
              width={1622}
              height={778}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        <Reveal variant="right">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-2 max-w-md">{title}</SectionTitle>
          <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-ink/75">{text}</p>

          <div className="mt-6 grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <ul className="space-y-4">
              {points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={200 + i * 120} className="group flex items-start gap-3.5">
                  <Icon
                    name={p.icon}
                    strokeWidth={1.8}
                    className="mt-0.5 size-7 shrink-0 text-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:scale-110"
                  />
                  <div>
                    <h3 className="text-[15.5px] font-bold leading-tight">{p.title}</h3>
                    <p className="mt-1 text-[13.5px] text-ink/70">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Link
              href={href}
              className="group inline-flex items-center gap-2 justify-self-start whitespace-nowrap rounded-md border border-gold/70 bg-white px-5 py-3 text-[14px] font-bold text-gold-dark transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-white hover:shadow-[0_10px_24px_-12px_rgb(194_141_44/0.7)] sm:justify-self-end"
            >
              {cta}
              <ArrowRight className="arrow-nudge size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
