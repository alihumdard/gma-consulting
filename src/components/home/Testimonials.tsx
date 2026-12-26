"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  const touchX = useRef<number | null>(null);
  const n = items.length;
  const go = (step: number) => setI((v) => (v + step + n) % n);

  useEffect(() => {
    if (
      paused ||
      n < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), 9000);
    return () => window.clearTimeout(t);
  }, [i, paused, n]);

  const arrow =
    "absolute top-1/2 z-10 hidden size-10 sm:grid -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white shadow-sm transition-all duration-300 hover:border-gold hover:bg-gold hover:text-white";

  return (
    <section
      className="bg-[#f9f8f3] py-12 lg:py-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-[1240px] px-6 sm:px-16">
        {n > 1 && (
          <>
            <button
              type="button"
              aria-label={labels.previous}
              onClick={() => go(-1)}
              className={`${arrow} left-3`}
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label={labels.next}
              onClick={() => go(1)}
              className={`${arrow} right-3`}
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}

        <div className="grid items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-1.5 lg:whitespace-nowrap lg:!text-[36px] lg:!leading-[44px]">{title}</SectionTitle>
            <p className="mt-2 text-[15px] text-grey">{text}</p>
          </Reveal>

          {/* All quotes share one grid cell: the box is as tall as the longest quote, and stays
              vertically centred against the heading. */}
          <Reveal variant="right" delay={150}>
            <div
              className="grid touch-pan-y select-none"
              aria-live="polite"
              onTouchStart={(e) => {
                touchX.current = e.touches[0].clientX;
                setPaused(true);
              }}
              onTouchEnd={(e) => {
                const start = touchX.current;
                touchX.current = null;
                setPaused(false);
                if (start === null) return;
                const dx = e.changedTouches[0].clientX - start;
                if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              }}
            >
              {items.map((t, idx) => (
                <figure
                  key={t.name}
                  aria-hidden={idx !== i}
                  className={`[grid-area:1/1] self-center transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    idx === i
                      ? "translate-x-0 opacity-100"
                      : "pointer-events-none translate-x-6 opacity-0"
                  }`}
                >
                  <blockquote className="flex gap-3">
                    <span
                      aria-hidden
                      className="-mt-2 text-[52px] sm:text-[64px] font-extrabold leading-none text-gold"
                    >
                      “
                    </span>
                    <p className="text-[16px] italic leading-relaxed text-ink/90">
                      {t.quote}
                    </p>
                  </blockquote>
                  <figcaption className="mt-4 flex items-center gap-4 pl-12">
                    <Image
                      src={t.photo}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 rounded-full object-cover shadow-md ring-2 ring-white"
                    />
                    <div>
                      <p className="text-[15px] font-bold">{t.name}</p>
                      <p className="text-[13px] text-grey">{t.role}</p>
                      <span
                        aria-hidden
                        className="mt-1.5 block h-[2px] w-14 bg-gold/60"
                      />
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
            {n > 1 && (
              <div className="mt-6 flex justify-center gap-2 sm:justify-start sm:pl-12">
                {items.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    aria-label={`${idx + 1} / ${n}`}
                    aria-current={idx === i}
                    onClick={() => setI(idx)}
                    className={`h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${idx === i ? "w-7 bg-gold" : "w-2 bg-ink/20 hover:bg-ink/40"}`}
                  />
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
