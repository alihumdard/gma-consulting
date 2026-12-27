import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionHeading";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  items: { title: string; text: string }[];
};

/** "What we cover": a light cream card as tall as the list (as in the mockup) with the heading on the left, a checked list of what the service includes on the right. */
export function CoverList({ eyebrow, title, text, items }: Props) {
  return (
    <section className="bg-white py-8 lg:py-10">
      <div className="mx-auto grid max-w-[1240px] items-stretch gap-8 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal
          variant="left"
          className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-7 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-9 sm:pr-40"
        >
          <p className="relative text-[12.5px] font-bold uppercase tracking-[0.12em] text-gold-dark">{eyebrow}</p>
          <SectionTitle className="relative mt-2 max-w-[400px] !text-[26px] !leading-[1.2] sm:!text-[32px]">{title}</SectionTitle>
          <p className="relative mt-3 max-w-[340px] pr-16 text-[15px] leading-relaxed text-ink/75 sm:pr-0">{text}</p>
          <Image
            src="/images/services/target-mark.png"
            alt=""
            width={349}
            height={360}
            className="pointer-events-none absolute bottom-5 right-5 w-[72px] sm:bottom-auto sm:right-10 sm:top-1/2 sm:w-[96px] sm:-translate-y-1/2"
          />
        </Reveal>

        <ul className="flex flex-col justify-between divide-y divide-black/[0.08]">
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
