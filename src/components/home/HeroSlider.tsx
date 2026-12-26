"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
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

const INTERVAL = 8000;

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotion = () => window.matchMedia(REDUCED).matches;

export function HeroSlider({ slides, eyebrow, quoteLabel, quoteHref, whatsappLabel, whatsappHref, labels }: Props) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  // Autoplay is driven by the active dot's progress bar: when it fills, the next slide shows.
  const reduceMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const autoplay = count > 1 && !reduceMotion;

  return (
    <section
      aria-roledescription="carousel"
      className="relative h-[calc(100svh-108px)] max-h-[760px] min-h-[520px] overflow-hidden bg-black text-white sm:h-[calc(100svh-92px)] sm:max-h-[820px] sm:min-h-[440px] md:h-[calc(100svh-132px)]"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* Background images (crossfade) */}
      <div className="absolute inset-0">
        {slides.map((slide, i) => {
          const isActive = i === active;
          return (
            <div
              key={slide.image + i}
              aria-hidden
              data-demo="hero"
              className={`absolute inset-0 overflow-hidden transition-opacity duration-[1400ms] ease-in-out ${isActive ? "z-10 opacity-100" : "z-0 opacity-0"}`}
            >
              {/* Phones: the image is twice the screen width, anchored bottom-right, so its subject (right half) shows
                  whole below the text; the photos have black backgrounds, so the rest of the hero blends in.
                  Larger screens: full background. The zoom is anchored on the right so the subject never gets cut. */}
              <div
                className={`absolute bottom-0 right-0 aspect-[3/1] w-[200%] origin-bottom-right [mask-image:linear-gradient(180deg,transparent,#000_40%)] sm:inset-0 sm:aspect-auto sm:w-auto sm:origin-right sm:[mask-image:none] ${isActive ? "animate-ken-burns" : ""}`}
              >
                <Image src={slide.image} alt="" fill priority={i === 0} sizes="(min-width: 640px) 100vw, 200vw" className="object-cover object-right" />
              </div>
              {/* Readability overlay: larger screens darken the text side */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgb(0_0_0/0.35)_100%)] sm:bg-[linear-gradient(90deg,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.78)_38%,rgb(0_0_0/0.15)_70%,transparent_100%)]" />
              {i === 0 && (
                <div
                  aria-hidden
                  className="animate-glow pointer-events-none absolute right-[22%] top-[22%] hidden size-72 rounded-full bg-gold/25 blur-3xl sm:block"
                />
              )}
            </div>
          );
        })}
      </div>

      {slides.map((slide, i) =>
        i === active ? (
          <div
            key={slide.image + i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            className="absolute inset-0 z-10"
          >
            <div className="mx-auto flex h-full max-w-[1240px] items-start px-6 pt-10 sm:items-center sm:px-20 sm:pt-0 lg:px-6">
              <div className="max-w-[560px]">
                <p className="animate-fade-up flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.1em] text-gold">
                  <span aria-hidden className="animate-progress h-px w-8 origin-left bg-gold [animation-duration:1400ms]" />
                  {eyebrow}
                </p>
                {/* Each title line rises out of its own mask */}
                <h1 className="mt-4 font-bold tracking-[-0.025em]">
                  <span className="-mb-[0.3em] block overflow-hidden pb-[0.3em]">
                    <span className="animate-line-up block text-[34px] leading-[1.1] sm:text-[54px] lg:text-[64px] lg:leading-[68px]" style={{ animationDelay: "200ms" }}>
                      {slide.titleTop}
                    </span>
                  </span>
                  <span className="-mb-[0.3em] mt-1 block overflow-hidden pb-[0.3em]">
                    <span
                      className="animate-line-up block text-[34px] leading-[1.1] text-gold sm:text-[54px] lg:text-[64px] lg:leading-[68px]"
                      style={{ animationDelay: "420ms" }}
                    >
                      {slide.titleAccent}
                    </span>
                  </span>
                </h1>
                <p className="animate-fade-up mt-4 max-w-[460px] text-[16px] leading-relaxed text-white/90 sm:mt-5 sm:text-[18px] lg:text-[20px] lg:leading-[30px]" style={{ animationDelay: "750ms" }}>
                  {slide.text}
                </p>
                <div className="animate-fade-up mt-6 flex max-w-[300px] flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-4" style={{ animationDelay: "1000ms" }}>
                  <Link href={quoteHref} className="btn-gold group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-[15px] font-bold">
                    {quoteLabel}
                    <ArrowRight className="arrow-nudge size-4" aria-hidden />
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="whatsapp_click"
                    className="group/wa inline-flex items-center justify-center gap-2.5 rounded-md border border-white/80 px-6 py-3.5 text-[15px] font-bold transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
                  >
                    <WhatsappIcon className="size-5 transition-colors duration-300 group-hover/wa:text-[#25D366]" />
                    {whatsappLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : null,
      )}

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

          <div className="absolute inset-x-0 bottom-6 z-20 sm:bottom-7 flex justify-center gap-2.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${labels.goToSlide} ${i + 1}`}
                aria-current={i === active}
                onClick={() => go(i)}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  i === active ? "w-10 bg-white/25" : "w-2.5 bg-white/70 hover:bg-white"
                }`}
              >
                {i === active && (
                  <span
                    key={active}
                    aria-hidden
                    onAnimationEnd={autoplay ? () => go(active + 1) : undefined}
                    className={`absolute inset-0 origin-left rounded-full bg-gold ${autoplay ? "animate-progress" : ""}`}
                    style={autoplay ? { animationDuration: `${INTERVAL}ms` } : undefined}
                  />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
