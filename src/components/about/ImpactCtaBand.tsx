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

export function ImpactCtaBand({ image, title, titleAccent, text, button, href }: Props) {
  return (
    <section className="bg-white px-6 py-10 lg:py-12">
      <Reveal className="mx-auto flex max-w-[1240px] flex-col items-center gap-7 rounded-2xl bg-paper p-7 sm:flex-row sm:gap-8 sm:p-8">
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl sm:w-[260px]">
          <Image src={image} alt="" fill sizes="260px" className="object-cover" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-[22px] font-bold leading-tight sm:text-[26px]">
            {title} <span className="text-gold">{titleAccent}</span>
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-ink/70">{text}</p>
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
