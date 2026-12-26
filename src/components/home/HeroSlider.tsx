"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { WhatsappIcon } from "@/components/site/icons";

export type HeroSlide = { image: string; titleTop: string; titleAccent: string; text: string };

type Props = {
  slides: HeroSlide[];
  eyebrow: string;
  quoteLabel: string;
  quoteHref: string;
  whatsappLabel: string;
  whatsappHref: string;
  labels: { previous: string; next: string; goToSlide: string };
};

const INTERVAL = 6500;

export function HeroSlider({ slides, eyebrow, quoteLabel, quoteHref, whatsappLabel, whatsappHref, labels }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || count < 2) return;
    const t = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [active, paused, count, go]);

  return (
    <section
      aria-roledescription="carousel"
      className="relative h-[560px] overflow-hidden bg-black text-white sm:h-[540px] lg:h-[560px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {slides.map((slide, i) => {
        const isActive = i === active;
        return (
          <div
            key={slide.image + i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${isActive ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          >
            <div className={`absolute inset-0 ${isActive ? "animate-ken-burns" : ""}`}>
              <Image
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover object-[70%_center] sm:object-right"
              />
            </div>
            {/* Readability overlay: solid black on the text side, fading out to the image */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.78)_38%,rgb(0_0_0/0.15)_70%,transparent_100%)] max-sm:bg-black/65" />
            {i === 0 && (
              <div
                aria-hidden
                className="animate-glow pointer-events-none absolute right-[22%] top-[22%] hidden size-72 rounded-full bg-gold/25 blur-3xl sm:block"
              />
            )}

            {isActive && (
              <div className="relative mx-auto flex h-full max-w-[1200px] items-center px-6 sm:px-16 lg:px-6">
                <div className="max-w-[560px]">
                  <p className="animate-fade-up text-[13px] font-bold uppercase tracking-[0.1em] text-gold">{eyebrow}</p>
                  <h1 className="mt-3 font-serif">
                    <span className="animate-fade-up block text-[46px] font-normal leading-none sm:text-[60px] lg:text-[66px]" style={{ animationDelay: "120ms" }}>
                      {slide.titleTop}
                    </span>
                    <span
                      className="animate-fade-up mt-1 block text-[52px] font-bold leading-[1.05] text-gold sm:text-[68px] lg:text-[76px]"
                      style={{ animationDelay: "240ms" }}
                    >
                      {slide.titleAccent}
                    </span>
                  </h1>
                  <p className="animate-fade-up mt-5 max-w-[460px] text-[15.5px] leading-relaxed text-white/90 sm:text-[17px]" style={{ animationDelay: "380ms" }}>
                    {slide.text}
                  </p>
                  <div className="animate-fade-up mt-8 flex flex-wrap gap-4" style={{ animationDelay: "520ms" }}>
                    <Link href={quoteHref} className="btn-gold group inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[15px] font-bold">
                      {quoteLabel}
                      <ArrowRight className="arrow-nudge size-4" aria-hidden />
                    </Link>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp_click"
                      className="inline-flex items-center gap-2.5 rounded-md border border-white/80 px-6 py-3.5 text-[15px] font-bold transition-colors duration-300 hover:border-[#25D366] hover:bg-[#25D366]"
                    >
                      <WhatsappIcon className="size-5" />
                      {whatsappLabel}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {count > 1 && (
        <>
          {(
            [
              ["left-4 lg:left-7", -1, labels.previous, ChevronLeft],
              ["right-4 lg:right-7", 1, labels.next, ChevronRight],
            ] as const
          ).map(([pos, step, label, Chevron]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(active + step)}
              className={`absolute top-1/2 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-gold hover:bg-gold hover:text-ink sm:grid ${pos}`}
            >
              <Chevron className="size-5" />
            </button>
          ))}

          <div className="absolute inset-x-0 bottom-7 z-20 flex justify-center gap-2.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${labels.goToSlide} ${i + 1}`}
                aria-current={i === active}
                onClick={() => go(i)}
                className={`h-2.5 rounded-full transition-all duration-500 ${i === active ? "w-7 bg-gold" : "w-2.5 bg-white/80 hover:bg-white"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
