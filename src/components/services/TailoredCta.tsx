import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  image: string;
  title: string;
  titleAccent: string;
  text: string;
  button: string;
  href: string;
};

/**
 * Dark full-width call to action over a wide photo (building on the left, gold swoosh on the right).
 * A compact band: the 3:1 photo is cropped a little top and bottom; on phones the text sits over a dark wash.
 */
export function TailoredCta({ image, title, titleAccent, text, button, href }: Props) {
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-[#070708] md:min-h-[200px] lg:min-h-[230px]">
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover object-[left_35%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/65 md:bg-transparent md:bg-[linear-gradient(90deg,transparent_15%,rgb(0_0_0/0.55)_40%,rgb(0_0_0/0.55)_70%,transparent)]" />

      <Reveal className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-6 px-6 py-10 text-center md:flex-row md:justify-end md:gap-10 md:py-7 md:text-left">
        <div className="md:max-w-[480px] md:border-l-2 md:border-gold md:pl-7 lg:max-w-[540px]">
          <h2 className="text-[26px] font-bold leading-tight text-white sm:text-[32px]">
            {title} <span className="text-gold">{titleAccent}</span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/80">{text}</p>
        </div>
        <Link
          href={href}
          className="btn-gold group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-7 py-3.5 text-[15px] font-bold md:mr-[6%]"
        >
          {button}
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
