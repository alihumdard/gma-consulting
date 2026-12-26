import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

/**
 * "Have a project in mind?" band shown above the footer. Each page passes its own text.
 * A word wrapped in *stars* in the title is shown in gold.
 */
export function CtaBand({ title, text, button, href }: { title: string; text: string; button: string; href: string }) {
  const parts = title.split("*");
  return (
    <section className="relative isolate flex items-center overflow-hidden border-b border-white/10 bg-[#040405] text-white md:min-h-[calc(100vw/8)]">
      {/* Client's strip (8:1): glowing bulb on the left, gold building on the right */}
      <Image src="/images/home/cta-bg.jpg" alt="" fill sizes="100vw" className="-z-10 hidden object-cover object-center md:block" />
      {/* Phones: one full-bleed image focused on the gold building end of the strip (its middle is plain black) */}
      <Image src="/images/home/cta-bg.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover object-right md:hidden" />
      {/* Phones: darken evenly so the text reads well over the building */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/65 md:hidden" />

      <Reveal className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center gap-6 px-6 py-12 text-center md:flex-row md:justify-between md:py-8 md:pl-[18%] md:pr-[24%] md:text-left lg:pl-[15%] lg:pr-[21%]">
        <div>
          <h2 className="text-[26px] font-bold leading-tight tracking-[-0.02em] sm:text-[32px] sm:leading-[40px]">
            {parts.map((p, i) => (i % 2 ? <span key={i} className="text-gold">{p}</span> : p))}
          </h2>
          <p className="mt-1.5 text-[15px] text-white/80 sm:text-[16px]">{text}</p>
        </div>
        <Link
          href={href}
          className="btn-gold group inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-7 py-3.5 text-[15px] font-bold shadow-[0_12px_30px_-12px_rgb(194_141_44/0.7)]"
        >
          {button}
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
