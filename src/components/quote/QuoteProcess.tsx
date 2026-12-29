import { ArrowRight, FileCheck2, FileText, Rocket, Search } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import type { StepIcon } from "@/content/quote";

const ICONS = { file: FileText, search: Search, proposal: FileCheck2, rocket: Rocket } satisfies Record<StepIcon, unknown>;

/** "Our Simple Process": title on the left, four numbered steps joined by arrows. */
export function QuoteProcess({ title, steps }: { title: string; steps: { icon: StepIcon; title: string; text: string }[] }) {
  return (
    <section className="bg-white pb-14 lg:pb-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid items-center gap-8 border-t border-black/[0.08] pt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6">
          <Reveal variant="left">
            <h2 className="border-l-4 border-gold pl-4 text-[28px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[32px] lg:max-w-[180px]">{title}</h2>
          </Reveal>
          <ol className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4 lg:gap-x-8">
            {steps.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <Reveal as="li" key={s.title} delay={i * 120} className="group relative text-center">
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#fbebc8] text-gold-dark shadow-[0_10px_24px_-14px_rgb(194_141_44/0.7)] transition-[background-color,color,transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:bg-gold group-hover:text-white group-hover:shadow-[0_16px_30px_-14px_rgb(194_141_44/0.9)]">
                    <Icon className="size-7" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[16px] font-extrabold leading-snug transition-colors duration-300 group-hover:text-gold-dark">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-[210px] text-[14px] leading-snug text-ink/70">{s.text}</p>
                  {i < steps.length - 1 && (
                    <ArrowRight aria-hidden className="absolute -right-[22px] top-6 hidden size-5 text-gold lg:block" />
                  )}
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
