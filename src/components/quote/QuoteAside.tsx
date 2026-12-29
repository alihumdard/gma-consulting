import { ArrowRight, CalendarDays, Handshake, Mail, MapPin, Phone, ShieldCheck, Target, Zap } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import type { WhyIcon } from "@/content/quote";

const WHY_ICONS = { target: Target, zap: Zap, shield: ShieldCheck, handshake: Handshake } satisfies Record<WhyIcon, unknown>;

type Props = {
  whyTitle: string;
  why: { icon: WhyIcon; title: string; text: string }[];
  direct: { title: string; text: string; schedule: string; scheduleHref: string };
  contact: { phone: string; email: string; address: string };
};

/**
 * Beside the form: why ask us for a quote, and a dark card with direct contact details. Both cards grow to share the
 * column so it ends level with the form.
 */
export function QuoteAside({ whyTitle, why, direct, contact }: Props) {
  return (
    <aside className="flex flex-col gap-6">
      <Reveal variant="right" className="flex flex-1 flex-col rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-6 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-7">
        <h2 className="border-l-4 border-gold pl-4 text-[23px] font-extrabold leading-tight sm:text-[25px]">{whyTitle}</h2>
        <ul className="mt-6 flex flex-1 flex-col justify-around gap-5">
          {why.map((w) => {
            const Icon = WHY_ICONS[w.icon];
            return (
              <li key={w.title} className="flex gap-4">
                <Icon className="mt-0.5 size-8 shrink-0 text-gold" strokeWidth={1.75} aria-hidden />
                <div>
                  <h3 className="text-[16.5px] font-extrabold leading-snug">{w.title}</h3>
                  <p className="mt-1 text-[14px] leading-snug text-ink/70">{w.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal
        variant="right"
        delay={120}
        className="relative isolate flex flex-1 flex-col justify-center overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-7"
      >
        <span aria-hidden className="absolute -right-10 -top-10 -z-10 size-40 rounded-full border-[10px] border-gold/35" />
        <span aria-hidden className="absolute -bottom-20 -left-16 -z-10 size-52 rounded-full bg-gold/15 blur-3xl" />
        <h2 className="text-[23px] font-extrabold leading-tight sm:text-[25px]">{direct.title}</h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{direct.text}</p>
        <ul className="mt-5 space-y-3.5 text-[15.5px]">
          <li>
            <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="flex items-center gap-3.5 transition-colors hover:text-gold">
              <Phone className="size-5 shrink-0 text-gold" aria-hidden />
              {contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3.5 break-all transition-colors hover:text-gold">
              <Mail className="size-5 shrink-0 text-gold" aria-hidden />
              {contact.email}
            </a>
          </li>
          <li className="flex items-center gap-3.5">
            <MapPin className="size-5 shrink-0 text-gold" aria-hidden />
            {contact.address}
          </li>
        </ul>
        <a
          href={direct.scheduleHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 flex items-center gap-3 border-t border-white/15 pt-5 text-[16px] font-bold text-gold"
        >
          <CalendarDays className="size-6 shrink-0" aria-hidden />
          {direct.schedule}
          <ArrowRight className="arrow-nudge ml-auto size-5" aria-hidden />
        </a>
      </Reveal>
    </aside>
  );
}
