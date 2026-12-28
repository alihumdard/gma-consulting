import Image from "next/image";
import { Check, Lightbulb } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Kind = "challenge" | "solution" | "results";

type Props = {
  rows: { kind: Kind; title: string; text?: string; points?: string[] }[];
  testimonial: { quote: string; name: string; role: string; photo: string };
};

const svg = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Line icons drawn for this section, in the mockup's style: a peak with a flag, a bulb, rising bars with an arrow. */
const ICONS: Record<Kind, React.ReactNode> = {
  challenge: (
    <svg {...svg} aria-hidden className="size-full">
      <path d="M4 42 18 20l6 8 5-6 15 20Z" />
      <path d="M18 20V5" />
      <path d="M18 5h12l-3 4.5 3 4.5H18" fill="currentColor" fillOpacity={0.9} />
    </svg>
  ),
  solution: <Lightbulb strokeWidth={1.4} aria-hidden className="size-full" />,
  results: (
    <svg {...svg} aria-hidden className="size-full">
      <rect x="5" y="32" width="6" height="11" rx="1" fill="currentColor" stroke="none" />
      <rect x="15" y="26" width="6" height="17" rx="1" fill="currentColor" stroke="none" />
      <rect x="25" y="20" width="6" height="23" rx="1" fill="currentColor" stroke="none" />
      <rect x="35" y="13" width="6" height="30" rx="1" fill="currentColor" stroke="none" />
      <path d="M5 24 17 14l6 4L40 5" />
      <path d="M32 5h8v8" />
    </svg>
  ),
};

/** Challenge / Solution / Results rows (gold icon, title, short gold rule, text or checklist) beside the client's quote card. */
export function CaseStudy({ rows, testimonial }: Props) {
  return (
    <section className="bg-white pb-12 pt-4 lg:pb-16">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-6 lg:grid-cols-[1.75fr_1fr] lg:gap-10">
        <div className="divide-y divide-black/[0.07]">
          {rows.map((r, i) => (
            <Reveal
              key={r.kind}
              delay={i * 120}
              className="grid items-center gap-x-6 gap-y-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-[230px_2px_minmax(0,1fr)]"
            >
              <div className="flex items-center gap-4">
                <span className="size-12 shrink-0 text-gold sm:size-14">{ICONS[r.kind]}</span>
                <h3 className="whitespace-nowrap text-[21px] font-extrabold tracking-[-0.01em] sm:text-[23px]">{r.title}</h3>
              </div>
              <span aria-hidden className="hidden h-12 w-[2px] rounded-full bg-gold sm:block" />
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

        <Reveal
          variant="right"
          className="relative isolate flex flex-col justify-center overflow-hidden rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-7 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-8"
        >
          <span aria-hidden className="absolute -bottom-28 -right-24 -z-10 size-72 rounded-full border-[18px] border-gold/10" />
          <span aria-hidden className="block h-9 font-serif text-[80px] font-bold leading-[0.85] text-gold">“</span>
          <blockquote className="mt-4 text-[18px] font-medium italic leading-relaxed text-ink/90">“{testimonial.quote}”</blockquote>
          <Image src={testimonial.photo} alt="" width={64} height={64} className="mt-6 size-16 rounded-full object-cover ring-2 ring-white" />
          <p className="mt-3 text-[16px] font-bold">{testimonial.name}</p>
          <p className="text-[13.5px] text-ink/65">{testimonial.role}</p>
        </Reveal>
      </div>
    </section>
  );
}
