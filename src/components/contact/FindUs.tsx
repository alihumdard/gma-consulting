import { ExternalLink, Handshake, Headset, MessageCircleMore, Users } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import type { TopicIcon } from "@/content/contact";

const ICONS = { handshake: Handshake, message: MessageCircleMore, headset: Headset, users: Users } satisfies Record<TopicIcon, unknown>;

type Props = {
  title: string;
  text: string;
  mapQuery: string;
  mapTitle: string;
  openMap: string;
  topics: { icon: TopicIcon; title: string; text: string }[];
};

/** "Find Us" with an embedded Google map, then the four reasons to get in touch. */
export function FindUs({ title, text, mapQuery, mapTitle, openMap, topics }: Props) {
  const q = encodeURIComponent(mapQuery);
  return (
    <section className="bg-white pb-14 lg:pb-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid items-center gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <Reveal variant="left">
            <h2 className="border-l-4 border-gold pl-4 text-[30px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[34px]">{title}</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink/75">{text}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${q}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-bold text-gold-dark transition-colors hover:text-gold"
            >
              {openMap}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </Reveal>
          <Reveal variant="zoom" className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-[0_18px_40px_-26px_rgb(0_0_0/0.45)]">
            <iframe
              title={mapTitle}
              src={`https://www.google.com/maps?q=${q}&z=13&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[260px] w-full border-0 sm:h-[300px]"
            />
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-y-8 border-t border-black/[0.08] pt-10 lg:grid-cols-4">
          {topics.map((t, i) => {
            const Icon = ICONS[t.icon];
            return (
              <Reveal
                as="li"
                key={t.title}
                delay={i * 110}
                className={`group px-3 text-center lg:px-6 ${i % 2 ? "border-l border-gold/40" : ""} ${i === 2 ? "lg:border-l lg:border-gold/40" : ""}`}
              >
                <Icon className="mx-auto size-10 text-gold transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.6} aria-hidden />
                <h3 className="mt-3 text-[16.5px] font-extrabold">{t.title}</h3>
                <p className="mx-auto mt-1 max-w-[230px] text-[14px] leading-snug text-ink/70">{t.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
