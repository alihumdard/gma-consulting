import Image from "next/image";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  highlights: { icon: IconName; title: string }[];
};

/** Photo with a slanted gold panel behind it, then the service pitch and four highlight icons. */
export function DetailIntro({ image, eyebrow, title, text, highlights }: Props) {
  return (
    <section className="bg-white pb-6 pt-12 lg:pb-8 lg:pt-16">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal variant="mask" className="relative isolate mr-3 sm:mr-5">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgb(0_0_0/0.45)]">
            <Image src={image} alt="" fill sizes="(min-width: 1240px) 580px, (min-width: 1024px) 46vw, 92vw" className="object-cover" />
          </div>
          {/* Mockup accent: a gold panel leaning out behind the right edge of the photo */}
          <span aria-hidden className="absolute -bottom-2.5 -right-4 top-[5%] -z-10 w-[28%] origin-bottom -skew-x-[7deg] rounded-[26px] bg-gradient-to-b from-[#ffdc78] via-[#f3bf45] to-[#e2a833] shadow-[0_18px_40px_-18px_rgb(226_168_51/0.7)] sm:-right-6" />
        </Reveal>

        <Reveal variant="right">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-2 lg:!text-[38px] lg:!leading-[46px]">{title}</SectionTitle>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{text}</p>

          <ul className="mt-7 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
            {highlights.map((h, i) => (
              <li
                key={h.title}
                className={`flex flex-col items-center px-2 text-center ${i % 2 ? "border-l border-black/10" : ""} sm:border-black/10 ${i > 0 ? "sm:border-l" : "sm:border-l-0"}`}
              >
                <span className="grid size-12 place-items-center rounded-full bg-gold/10 text-gold-dark">
                  <Icon name={h.icon} strokeWidth={1.7} className="size-6" />
                </span>
                <span className="mt-2.5 text-[13.5px] font-bold leading-snug">{h.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
