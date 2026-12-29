import { ArrowRight, CalendarDays, Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  info: { title: string; text: string; phone: string; email: string; address: string; hours: string };
  phones: string[];
  email: string;
  address: string;
  hours: string[];
  meeting: { title: string; text: string; button: string; href: string };
};

function Row({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold text-ink shadow-[0_10px_22px_-12px_rgb(194_141_44/0.8)]">
        <Icon className="size-5" strokeWidth={2.25} aria-hidden />
      </span>
      <div className="min-w-0">
        <h3 className="text-[16px] font-extrabold">{label}</h3>
        <div className="mt-0.5 text-[14.5px] leading-snug text-ink/75">{children}</div>
      </div>
    </li>
  );
}

/** Beside the form: contact details and a dark "Schedule a Meeting" card; both grow so the column ends level with the form. */
export function ContactAside({ info, phones, email, address, hours, meeting }: Props) {
  return (
    <aside className="flex flex-col gap-6">
      <Reveal variant="right" className="flex flex-1 flex-col rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-6 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-7">
        <h2 className="border-l-4 border-gold pl-4 text-[23px] font-extrabold leading-tight sm:text-[25px]">{info.title}</h2>
        <p className="mt-2 pl-5 text-[14.5px] leading-snug text-ink/70">{info.text}</p>
        <ul className="mt-6 flex flex-1 flex-col justify-around gap-5">
          <Row icon={Phone} label={info.phone}>
            {phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s+/g, "")}`} className="block transition-colors hover:text-gold-dark">
                {p}
              </a>
            ))}
          </Row>
          <Row icon={Mail} label={info.email}>
            <a href={`mailto:${email}`} className="break-all transition-colors hover:text-gold-dark">
              {email}
            </a>
          </Row>
          <Row icon={MapPin} label={info.address}>
            {address}
          </Row>
          <Row icon={Clock} label={info.hours}>
            {hours.map((h) => (
              <span key={h} className="block">
                {h}
              </span>
            ))}
          </Row>
        </ul>
      </Reveal>

      <Reveal
        variant="right"
        delay={120}
        className="relative isolate flex flex-col justify-center overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-7"
      >
        <span aria-hidden className="absolute -right-10 -top-10 -z-10 size-40 rounded-full border-[10px] border-gold/35" />
        <span aria-hidden className="absolute -bottom-20 -left-16 -z-10 size-52 rounded-full bg-gold/15 blur-3xl" />
        <h2 className="flex items-center gap-3 text-[23px] font-extrabold leading-tight sm:text-[25px]">
          <CalendarDays className="size-7 shrink-0 text-gold" aria-hidden />
          {meeting.title}
        </h2>
        <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">{meeting.text}</p>
        <a
          href={meeting.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex w-fit items-center gap-2.5 rounded-lg border-2 border-gold px-6 py-3 text-[15px] font-bold text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
        >
          {meeting.button}
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </a>
      </Reveal>
    </aside>
  );
}
