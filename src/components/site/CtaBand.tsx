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
      {/* Phones: the strip's middle is plain black, so show its two ends instead, bulb on the left and building on the right */}
      {["left", "right"].map((side) => (
        <div
          key={side}
          aria-hidden
          className={`absolute bottom-0 -z-10 h-[62%] w-[50%] overflow-hidden md:hidden ${
            side === "left" ? "left-0 [mask-image:linear-gradient(90deg,#000_55%,transparent)]" : "right-0 [mask-image:linear-gradient(270deg,#000_55%,transparent)]"
          }`}
        >
          <Image
            src="/images/home/cta-bg.jpg"
            alt=""
            width={2172}
            height={271}
            sizes="1600px"
            className={`absolute top-0 h-full w-auto max-w-none ${side === "left" ? "left-0" : "right-0"}`}
          />
        </div>
      ))}
      {/* Phones: a soft dark centre keeps the text readable over the two ends */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.75)_30%,rgb(0_0_0/0.2)_80%)] md:hidden" />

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
