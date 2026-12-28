import Image from "next/image";
import { Check, Quote } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import type { IconName } from "@/content/home";

type Props = {
  rows: { icon: IconName; title: string; text?: string; points?: string[] }[];
  testimonial: { quote: string; name: string; role: string; photo: string };
};

/** Challenge / Solution / Results rows (icon tile, title, text or checklist) beside the client's quote card. */
export function CaseStudy({ rows, testimonial }: Props) {
  return (
    <section className="bg-white pb-12 pt-4 lg:pb-16">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-6 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
        <div className="divide-y divide-black/[0.08]">
          {rows.map((r, i) => (
            <Reveal key={r.title} delay={i * 120} className="grid items-center gap-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)] sm:gap-6">
              <div className="flex items-center gap-4 sm:border-r sm:border-gold/50 sm:pr-6">
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#fbf1dc] text-gold-dark sm:size-[72px]">
                  <Icon name={r.icon} strokeWidth={1.6} className="size-8 sm:size-9" />
                </span>
                <h3 className="text-[20px] font-bold leading-tight sm:text-[22px]">{r.title}</h3>
              </div>
              {r.points ? (
                <ul className="space-y-2">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-ink/80">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold text-white">
                        <Check className="size-3" strokeWidth={3.2} aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[14.5px] leading-relaxed text-ink/80">{r.text}</p>
              )}
            </Reveal>
          ))}
        </div>

        <Reveal variant="right" className="relative isolate h-fit overflow-hidden rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-7 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-8">
          <span aria-hidden className="absolute -bottom-24 -right-20 -z-10 size-64 rounded-full border-[14px] border-gold/10" />
          <Quote className="size-10 fill-gold text-gold" aria-hidden />
          <blockquote className="mt-4 text-[17px] italic leading-relaxed text-ink/85">“{testimonial.quote}”</blockquote>
          <div className="mt-6 flex items-center gap-3.5">
            <Image src={testimonial.photo} alt="" width={56} height={56} className="size-14 rounded-full object-cover ring-2 ring-white" />
            <div>
              <p className="text-[15.5px] font-bold">{testimonial.name}</p>
              <p className="text-[13.5px] text-ink/65">{testimonial.role}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
