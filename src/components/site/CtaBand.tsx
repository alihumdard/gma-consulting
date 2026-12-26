import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

/** "Have a project in mind?" band shown above the footer. Each page passes its own text. */
export function CtaBand({ title, text, button, href }: { title: string; text: string; button: string; href: string }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(90deg,#1a1712_0%,#1d1d1d_45%,#151515_100%)] text-white">
      {/* Gold light-bulb sketch on the left, with a soft glow */}
      <div aria-hidden className="pointer-events-none absolute -left-6 top-1/2 hidden h-48 w-48 -translate-y-1/2 sm:block lg:left-16">
        <div className="animate-glow absolute inset-6 rounded-full bg-gold/30 blur-3xl" />
        <svg viewBox="0 0 100 100" className="relative h-full w-full text-gold/80" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M50 14c-15 0-27 11-27 25 0 9 5 15 10 20 3 3 4 6 4 10v4h26v-4c0-4 1-7 4-10 5-5 10-11 10-20 0-14-12-25-27-25Z" />
          <path d="M40 80h20M42 86h16M44 73l3-17h6l3 17" />
          <path d="M84 6c-10 18-26 26-42 30" strokeLinecap="round" />
        </svg>
      </div>

      <Reveal className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-6 px-6 py-10 text-center md:flex-row md:justify-center md:gap-16 md:text-left">
        <div>
          <h2 className="text-[26px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px] sm:leading-[36px]">{title}</h2>
          <p className="mt-1.5 text-[15px] text-white/85">{text}</p>
        </div>
        <Link href={href} className="btn-gold group inline-flex shrink-0 items-center gap-2 rounded-md px-7 py-3.5 text-[15px] font-bold">
          {button}
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
