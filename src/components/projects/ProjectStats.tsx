import { StatCounter } from "@/components/about/StatCounter";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import type { IconName } from "@/content/home";

/** Light cream band of key figures; numbers count up when the band scrolls into view. */
export function ProjectStats({ stats }: { stats: { icon: IconName; value: string; label: string }[] }) {
  return (
    <section className="bg-white px-6 pb-12 lg:pb-14">
      <Reveal className="mx-auto grid max-w-[1240px] grid-cols-2 gap-y-6 rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] px-5 py-7 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:px-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex items-center justify-center gap-3.5 px-2 sm:gap-4 ${i % 2 ? "border-l border-gold/25" : ""} ${i > 0 ? "lg:border-l lg:border-gold/25" : ""}`}
          >
            <Icon name={s.icon} strokeWidth={1.6} className="size-9 shrink-0 text-gold-dark sm:size-11" />
            <div>
              <p className="text-[24px] font-bold leading-none sm:text-[30px]">
                <StatCounter value={s.value} />
              </p>
              <p className="mt-1.5 text-[12.5px] leading-snug text-ink/70 sm:text-[13.5px]">{s.label}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
