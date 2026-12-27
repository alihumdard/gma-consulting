import Image from "next/image";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  image: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  values: { icon: IconName; title: string; text: string }[];
};

export function WhoWeAre({ image, eyebrow, title, paragraphs, values }: Props) {
  return (
    <section className="bg-white py-8 lg:py-10">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <Reveal variant="mask">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image src={image} alt={title} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
          </div>
        </Reveal>

        <Reveal variant="right">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-1.5">{title}</SectionTitle>
          {paragraphs.map((p) => (
            <p key={p} className="mt-3.5 text-[14.5px] leading-relaxed text-ink/75">
              {p}
            </p>
          ))}
        </Reveal>
      </div>

      <ul className="mx-auto mt-9 grid max-w-[1240px] grid-cols-1 rounded-xl bg-paper px-6 sm:grid-cols-3">
        {values.map((v, i) => (
          <Reveal
            as="li"
            key={v.title}
            delay={i * 100}
            className="group flex items-center gap-4 py-5 sm:px-6 sm:first:pl-0 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-black/10"
          >
            <Icon
              name={v.icon}
              strokeWidth={1.6}
              className="size-9 shrink-0 text-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
            />
            <div>
              <h3 className="text-[15px] font-bold leading-tight">{v.title}</h3>
              <p className="mt-1 text-[13px] text-grey">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
