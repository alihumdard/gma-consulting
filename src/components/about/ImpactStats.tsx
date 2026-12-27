import Image from "next/image";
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
    <section className="relative isolate overflow-hidden bg-ink py-10 sm:py-0">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-8 px-6 py-6 text-center sm:py-10 md:flex-row md:items-center md:justify-between md:gap-10 md:text-left">
        <Reveal variant="left" className="shrink-0 md:border-r md:border-white/15 md:pr-10">
          <h2 className="whitespace-nowrap text-[22px] font-bold leading-tight text-white sm:text-[26px]">
            {eyebrowTop} <span className="text-gold">{eyebrowAccent}</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:flex sm:flex-wrap sm:justify-center sm:gap-10 md:flex-1 md:flex-nowrap md:justify-between">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120} className="flex flex-col items-center gap-1.5 whitespace-nowrap text-center sm:border-l sm:border-white/15 sm:pl-6 first:border-0 first:pl-0">
              <Icon name={s.icon} strokeWidth={1.8} className="size-6 shrink-0 text-gold" />
              <div className="leading-tight">
                {s.value && <div className="text-[22px] font-bold text-white sm:text-[26px]">{s.value}</div>}
                <div className="text-[12.5px] font-medium text-white/70">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
