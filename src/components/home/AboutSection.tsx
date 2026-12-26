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
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      {/* Faint gold arc in the background, as in the mockup */}
      <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] text-gold/10" fill="none">
        <path d="M60 380C80 200 200 60 390 30" stroke="currentColor" strokeWidth="26" strokeLinecap="round" />
      </svg>

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.02fr] lg:gap-12">
        <Reveal variant="mask">
          <Image
            src={image}
            alt="GMA Consulting"
            width={1779}
            height={884}
            sizes="(min-width: 1024px) 580px, 100vw"
            className="h-auto w-full transition-transform duration-700 hover:scale-[1.015]"
          />
        </Reveal>

        <Reveal variant="right">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-2 max-w-md">{title}</SectionTitle>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-grey">{text}</p>

          <div className="mt-6 grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <ul className="space-y-4">
              {points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={150 + i * 120} className="group flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full text-gold transition-colors duration-300 group-hover:bg-cream">
                    <Icon name={p.icon} strokeWidth={1.7} className="size-7" />
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-bold">{p.title}</h3>
                    <p className="mt-0.5 text-[14px] text-grey">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Link
              href={href}
              className="group inline-flex items-center gap-2 justify-self-start rounded-md border border-gold px-5 py-3 text-[14px] font-bold text-gold-dark transition-colors duration-300 hover:bg-gold hover:text-white sm:justify-self-end"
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
