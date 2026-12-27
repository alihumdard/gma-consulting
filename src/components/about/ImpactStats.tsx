import Image from "next/image";
import { StatCounter } from "@/components/about/StatCounter";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import type { IconName } from "@/content/home";

type Props = {
  image: string;
  eyebrowTop: string;
  eyebrowAccent: string;
  stats: { icon: IconName; value: string | null; label: string }[];
};

export function ImpactStats({ image, eyebrowTop, eyebrowAccent, stats }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-12">
      <Image src={image} alt="" fill sizes="100vw" className="hidden object-cover opacity-35 md:block" />
      <div aria-hidden className="absolute inset-0 bg-ink md:bg-ink/80" />
      <div className="relative mx-auto grid max-w-[1240px] gap-8 px-6 text-center md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] md:items-center md:text-left">
        <Reveal variant="left" className="min-w-0 shrink-0 md:border-r md:border-white/15 md:pr-10">
          <h2 className="text-[22px] font-bold leading-tight text-white sm:text-[26px]">
            {eyebrowTop} <span className="text-gold">{eyebrowAccent}</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-16 md:contents">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 120}
              className="flex flex-col items-center gap-2 whitespace-nowrap text-center md:mx-auto md:border-l md:border-white/15 md:pl-8 md:first:border-0 md:first:pl-0"
            >
              <Icon name={s.icon} strokeWidth={1.8} className="size-8 shrink-0 text-gold" />
              <div className="leading-tight">
                {s.value && (
                  <div className="text-[26px] font-bold text-white sm:text-[30px]">
                    <StatCounter value={s.value} />
                  </div>
                )}
                <div className="text-[13.5px] font-medium text-white/70">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
