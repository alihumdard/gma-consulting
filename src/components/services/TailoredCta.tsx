import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  image: string;
  title: string;
  titleAccent: string;
  /** Words after the gold accent, e.g. "in Mind?" in "Have a Project in Mind?". */
  titleEnd?: string;
  text: string;
  button: string;
  href: string;
};

/**
 * Dark full-width call to action over a wide photo (building on the left, gold swoosh on the right).
 * The photo is an 8:1 strip, so on desktop the band keeps that ratio and nothing is cropped; the text sits in the dark middle
 * between the building and the swoosh. On phones the building end shows under a dark wash.
 */
export function TailoredCta({ image, title, titleAccent, titleEnd, text, button, href }: Props) {
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-[#070708] md:min-h-[calc(100vw/8)]">
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover object-left md:object-center" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/65 md:hidden" />

      <Reveal className="flex w-full flex-col items-center gap-6 px-6 py-10 text-center md:flex-row md:justify-between md:gap-8 md:py-6 md:pl-[29%] md:pr-[13%] md:text-left">
        <div className="md:max-w-[520px] md:border-l-2 md:border-gold md:pl-6">
          <h2 className="text-[26px] font-bold leading-tight text-white md:text-[24px] lg:text-[30px]">
            {title} <span className="text-gold">{titleAccent}</span>
            {titleEnd && <> {titleEnd}</>}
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
