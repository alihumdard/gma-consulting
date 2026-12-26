"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";

type Item = { quote: string; name: string; role: string; photo: string };

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  items: Item[];
  labels: { previous: string; next: string };
};

export function Testimonials({ eyebrow, title, text, items, labels }: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;
  const go = (step: number) => setI((v) => (v + step + n) % n);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), 7000);
    return () => window.clearTimeout(t);
  }, [i, paused, n]);

  const arrow =
    "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white shadow-sm transition-all duration-300 hover:border-gold hover:bg-gold hover:text-white";

  return (
    <section className="bg-[#fcf9f4] py-12 lg:py-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto max-w-[1240px] px-16">
        {n > 1 && (
          <>
            <button type="button" aria-label={labels.previous} onClick={() => go(-1)} className={`${arrow} left-3`}>
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label={labels.next} onClick={() => go(1)} className={`${arrow} right-3`}>
              <ChevronRight className="size-5" />
            </button>
          </>
        )}

        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.35fr]">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-1.5">{title}</SectionTitle>
            <p className="mt-2 text-[15px] text-grey">{text}</p>
          </Reveal>

          <div className="relative min-h-[190px]" aria-live="polite">
            {items.map((t, idx) => (
              <figure
                key={t.name}
                aria-hidden={idx !== i}
                className={`absolute inset-0 transition-all duration-700 ${idx === i ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-6 opacity-0"}`}
              >
                <blockquote className="flex gap-3">
                  <span aria-hidden className="-mt-3 font-serif text-[64px] font-bold leading-none text-gold">
                    “
                  </span>
                  <p className="text-[16px] italic leading-relaxed text-ink/90">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-4 pl-12">
                  <Image src={t.photo} alt="" width={56} height={56} className="size-14 rounded-full object-cover shadow-md ring-2 ring-white" />
                  <div>
                    <p className="text-[15px] font-bold">{t.name}</p>
                    <p className="text-[13px] text-grey">{t.role}</p>
                    <span aria-hidden className="mt-1.5 block h-[2px] w-14 bg-gold/60" />
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
