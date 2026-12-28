import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";

type Props = { image: string; eyebrow: string; title: string; text: string; cta: string; href: string };

/** Product set photo with a slanted gold panel behind it, then the branding pitch and an outline quote button. */
export function BrandingSolution({ image, eyebrow, title, text, cta, href }: Props) {
  return (
    <section className="bg-white pb-14 lg:pb-20">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal variant="mask" className="relative isolate mr-3 sm:mr-5">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgb(0_0_0/0.45)]">
            <Image src={image} alt="" fill sizes="(min-width: 1240px) 580px, (min-width: 1024px) 46vw, 92vw" className="object-cover" />
          </div>
          <span aria-hidden className="absolute -bottom-2.5 -right-4 top-[5%] -z-10 w-[28%] origin-bottom -skew-x-[7deg] rounded-[26px] bg-gradient-to-b from-[#ffdc78] via-[#f3bf45] to-[#e2a833] shadow-[0_18px_40px_-18px_rgb(226_168_51/0.7)] sm:-right-6" />
        </Reveal>

        <Reveal variant="right">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-2 lg:!text-[38px] lg:!leading-[46px]">{title}</SectionTitle>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{text}</p>
          <Link
            href={href}
            className="group mt-7 inline-flex items-center gap-2 rounded-lg border-2 border-gold px-6 py-3 text-[15px] font-bold text-ink transition-colors duration-300 hover:bg-gold hover:text-white"
          >
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
