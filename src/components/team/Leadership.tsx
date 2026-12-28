import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { signature } from "@/lib/fonts";

type Props = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  text: string;
  cta: string;
  ctaHref: string;
  leader: { name: string; role: string; photo: string; quote: string };
};

/** Dark band: the leadership pitch with a gold button, beside the managing director's card (photo, title, quote, signature). */
export function Leadership({ eyebrow, title, titleAccent, text, cta, ctaHref, leader }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-14 text-white lg:py-16">
      <span aria-hidden className="absolute -left-40 top-1/2 -z-10 size-[420px] -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.45fr] lg:gap-12">
        <Reveal variant="left">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-gold">{eyebrow}</p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
            {title} <span className="text-gold">{titleAccent}</span>
          </h2>
          <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-white/75">{text}</p>
          <Link
            href={ctaHref}
            className="btn-gold group mt-7 inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-bold"
          >
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </Reveal>

        <Reveal variant="right" delay={150}>
          <article className="grid overflow-hidden rounded-2xl border border-white/15 bg-[#141414] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] sm:grid-cols-[1fr_1.05fr]">
            <div className="relative aspect-[5/4] sm:aspect-auto sm:min-h-[300px]">
              <Image src={leader.photo} alt={leader.name} fill sizes="(min-width: 1240px) 360px, (min-width: 640px) 45vw, 92vw" className="object-cover object-top" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-8">
              <div className="border-l-2 border-gold pl-5">
                <h3 className="text-[24px] font-extrabold leading-tight">{leader.name}</h3>
                <p className="mt-1 text-[15px] font-bold text-gold">{leader.role}</p>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-white/85">“{leader.quote}”</blockquote>
              </div>
              <p aria-hidden className={`${signature.className} mt-5 self-end text-[34px] leading-none text-white/90`}>
                {leader.name}
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
