import { Check } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  icon: IconName;
  items: { title: string; text: string }[];
};

/** "What we cover": a light cream card (as in the mockup) with the heading on the left, a checked list of what the service includes on the right. */
export function CoverList({ eyebrow, title, text, icon, items }: Props) {
  return (
    <section className="bg-white py-8 lg:py-10">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal variant="left" className="relative overflow-hidden rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-7 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-9 sm:pr-36">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="relative mt-2 max-w-[400px] !text-[26px] !leading-[1.2] sm:!text-[32px]">{title}</SectionTitle>
          <p className="relative mt-3 max-w-[340px] pr-20 text-[15px] sm:pr-0 leading-relaxed text-ink/75">{text}</p>
          <span aria-hidden className="absolute bottom-5 right-5 grid size-20 place-items-center rounded-full bg-gold/10 text-gold/45 sm:bottom-auto sm:right-9 sm:top-1/2 sm:size-24 sm:-translate-y-1/2">
            <Icon name={icon} strokeWidth={1.5} className="size-11 sm:size-14" />
          </span>
        </Reveal>

        <ul className="divide-y divide-black/[0.08]">
          {items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 120} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-gold text-white">
                <Check className="size-4" strokeWidth={3} aria-hidden />
              </span>
              <div>
                <h3 className="text-[16px] font-bold leading-tight">{it.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-grey">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
