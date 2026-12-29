import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Props = { image: string; title: string; titleAccent: string; titleEnd: string; text: string; button: string; href: string };

/**
 * Dark call to action over a wide strip (glowing team on the left, gold building on the right, 2170×251).
 * On desktop the band keeps the strip's proportions and the text sits in the dark middle; phones get a dark wash.
 */
export function TeamCta({ image, title, titleAccent, titleEnd, text, button, href }: Props) {
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-[#070708] md:min-h-[calc(100vw*251/2170)]">
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover object-[4%_50%] md:object-center" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-black/50 to-black/70 md:hidden" />

      <Reveal className="flex w-full flex-col items-center gap-6 px-6 py-10 text-center md:flex-row md:justify-between md:gap-8 md:py-5 md:pl-[24%] md:pr-[17%] md:text-left">
        <div>
          <h2 className="text-[26px] font-bold leading-tight text-white md:text-[22px] lg:text-[28px]">
            {title} <span className="text-gold">{titleAccent}</span> {titleEnd}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-white/80 md:text-[14px] lg:text-[15px]">{text}</p>
        </div>
        <Link
          href={href}
          className="btn-gold group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-7 py-3.5 text-[15px] font-bold"
        >
          {button}
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
