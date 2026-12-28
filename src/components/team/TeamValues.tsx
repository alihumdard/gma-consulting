import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = { eyebrow: string; title: string; items: { icon: IconName; title: string; text: string }[] };

/** "What drives us": heading on the left, four values with gold icons split by thin gold rules. */
export function TeamValues({ eyebrow, title, items }: Props) {
  return (
    <section className="bg-white py-12 lg:py-14">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 lg:grid-cols-[260px_1fr] lg:gap-6">
        <Reveal variant="left" className="text-center lg:text-left">
          <Eyebrow className="justify-center lg:justify-start">{eyebrow}</Eyebrow>
          <SectionTitle className="mt-2">{title}</SectionTitle>
        </Reveal>
        <ul className="grid grid-cols-2 gap-y-8 sm:grid-cols-4">
          {items.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 110}
              className={`flex flex-col items-center px-3 text-center ${i % 2 ? "border-l border-gold/40" : ""} sm:border-gold/40 ${i > 0 ? "sm:border-l" : "lg:border-l"}`}
            >
              <Icon name={v.icon} strokeWidth={1.6} className="size-10 text-gold" />
              <h3 className="mt-3 text-[16px] font-bold">{v.title}</h3>
              <p className="mt-1 text-[13.5px] leading-snug text-ink/70">{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
