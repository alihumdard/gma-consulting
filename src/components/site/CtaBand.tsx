import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

/** "Have a project in mind?" band shown above the footer. Each page passes its own text. */
export function CtaBand({ title, text, button, href }: { title: string; text: string; button: string; href: string }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-black text-white">
      {/* Gold light swirl on the left of a black backdrop */}
      <Image
        src="/images/home/cta-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-left"
      />
      {/* Phones: the text sits over the swirl, so darken it a little */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45 md:bg-transparent" />

      <Reveal className="mx-auto grid max-w-[1240px] items-center gap-6 px-6 py-14 text-center md:grid-cols-[minmax(0,1fr)_auto] md:gap-10 md:pl-[34%] md:text-left lg:py-16 lg:pl-[30%]">
        <div>
          <h2 className="text-[26px] font-bold leading-tight tracking-[-0.02em] sm:text-[32px] sm:leading-[40px]">{title}</h2>
          <p className="mt-2 text-[15px] text-white/80 sm:text-[16px]">{text}</p>
        </div>
        <Link
          href={href}
          className="btn-gold group inline-flex items-center justify-center gap-2 justify-self-center rounded-md px-7 py-3.5 text-[15px] font-bold shadow-[0_12px_30px_-12px_rgb(194_141_44/0.7)] md:justify-self-end"
        >
          {button}
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
