import Link from "next/link";
import { ArrowRight, CalendarDays, Check, LockKeyhole, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  glanceTitle: string;
  glance: string[];
  question: { title: string; text: string; button: string; href: string };
  details: { title: string; rows: { label: string; value: string }[] };
};

const CARD = "rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-6 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-7";

/** Privacy sidebar: the policy at a glance, a dark "privacy question" card and the policy's dates and version. */
export function PrivacyAside({ glanceTitle, glance, question, details }: Props) {
  return (
    <aside className="flex flex-col gap-6">
      <Reveal variant="right" className={`${CARD} flex flex-1 flex-col`}>
        <h2 className="flex items-center gap-3 text-[23px] font-extrabold leading-tight">
          <LockKeyhole className="size-8 shrink-0 text-gold" strokeWidth={1.75} aria-hidden />
          {glanceTitle}
        </h2>
        <ul className="mt-5 flex flex-1 flex-col justify-around gap-4">
          {glance.map((g) => (
            <li key={g} className="flex gap-3 text-[14.5px] leading-snug text-ink/80">
              <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-gold text-white">
                <Check className="size-3.5" strokeWidth={3} aria-hidden />
              </span>
              {g}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal variant="right" delay={120} className="relative isolate overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-7">
        <span aria-hidden className="absolute -right-10 -top-10 -z-10 size-40 rounded-full border-[10px] border-gold/35" />
        <span aria-hidden className="absolute -bottom-20 -left-16 -z-10 size-52 rounded-full bg-gold/15 blur-3xl" />
        <h2 className="flex items-center gap-3 text-[23px] font-extrabold leading-tight">
          <ShieldCheck className="size-9 shrink-0 text-gold" strokeWidth={1.75} aria-hidden />
          {question.title}
        </h2>
        <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">{question.text}</p>
        <Link
          href={question.href}
          className="group mt-6 inline-flex w-fit items-center gap-2.5 rounded-lg border-2 border-gold px-6 py-3 text-[15px] font-bold text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
        >
          {question.button}
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </Link>
      </Reveal>

      <Reveal variant="right" delay={180} className={CARD}>
        <h2 className="flex items-center gap-3 text-[23px] font-extrabold leading-tight">
          <CalendarDays className="size-8 shrink-0 text-gold" strokeWidth={1.75} aria-hidden />
          {details.title}
        </h2>
        <dl className="mt-4 divide-y divide-black/[0.08] border-t border-black/[0.08]">
          {details.rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-4 py-3.5 text-[14.5px]">
              <dt className="font-bold">{r.label}</dt>
              <dd className="text-ink/80">{r.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </aside>
  );
}
