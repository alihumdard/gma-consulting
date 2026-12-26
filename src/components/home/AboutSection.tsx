import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  buildingImage: string;
  teamImage: string;
  eyebrow: string;
  title: string;
  text: string;
  points: { icon: IconName; title: string; text: string }[];
  cta: string;
  href: string;
};

export function AboutSection({ buildingImage, teamImage, eyebrow, title, text, points, cta, href }: Props) {
  return (
    <section className="relative overflow-hidden bg-white py-12 lg:py-14">
      {/* Faint gold crescent between the columns and a ring at the right edge, as in mockup 01 */}
      <svg aria-hidden viewBox="0 0 200 400" className="pointer-events-none absolute left-[40%] top-6 hidden h-[70%] text-gold/[0.12] lg:block" fill="currentColor">
        <path d="M190 6C120 30 40 120 18 300c-3 26-6 60-6 94 18-150 70-270 178-336z" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 300 300"
        className="pointer-events-none absolute -right-40 -top-6 h-[340px] w-[340px] text-gold/[0.09] lg:h-[420px] lg:w-[420px]"
        fill="none"
      >
        <circle cx="150" cy="150" r="138" stroke="currentColor" strokeWidth="10" />
      </svg>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-stretch lg:gap-12">
        {/* Building photo fills the column height (so both columns line up top and bottom);
            the team photo overlaps its bottom-right corner in a white frame, as in mockup 01. */}
        <Reveal variant="mask" className="lg:h-full">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]">
            <div className="absolute inset-y-0 left-0 w-[76%] overflow-hidden rounded-2xl lg:bottom-[9%]">
              <Image src={buildingImage} alt="GMA Consulting" fill sizes="(min-width: 1024px) 440px, 72vw" className="object-cover object-[52%_center]" />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[3/2] w-[46%] overflow-hidden rounded-2xl border-[6px] border-white bg-white shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)]">
              <Image src={teamImage} alt="" fill sizes="(min-width: 1024px) 340px, 56vw" className="rounded-[10px] object-cover" />
            </div>
          </div>
        </Reveal>

        <Reveal variant="right">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-1.5 max-w-md">{title}</SectionTitle>
          <p className="mt-2.5 max-w-[520px] text-[14.5px] leading-relaxed text-ink/75">{text}</p>

          <div className="mt-5 grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <ul className="space-y-3">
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
