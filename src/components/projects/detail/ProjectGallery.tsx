"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  images: string[];
  title: string;
  labels: { previous: string; next: string; goTo: string };
  /** Card shown beside the large photo on desktop, exactly as tall as it; on phones it follows the thumbnails. */
  aside?: React.ReactNode;
};

/** Large photo with previous/next arrows (and swipe on phones), plus a row of thumbnails; photos cross-fade. */
export function ProjectGallery({ images, title, labels, aside }: Props) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const go = (i: number) => setActive(((i % count) + count) % count);

  return (
    <div className="grid gap-y-3 lg:grid-cols-[1.65fr_1fr] lg:gap-x-10">
      <div
        className="relative aspect-[16/10] touch-pan-y lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:h-full lg:min-h-[420px] select-none overflow-hidden rounded-2xl bg-ink shadow-[0_24px_50px_-30px_rgb(0_0_0/0.5)]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === active ? title : ""}
            fill
            priority={i === 0}
            sizes="(min-width: 1240px) 760px, (min-width: 1024px) 62vw, 92vw"
            className={`object-cover transition-opacity duration-700 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {count > 1 &&
          [
            { label: labels.previous, Icon: ChevronLeft, pos: "left-3 sm:left-4", step: -1 },
            { label: labels.next, Icon: ChevronRight, pos: "right-3 sm:right-4", step: 1 },
          ].map(({ label, Icon, pos, step }) => (
            <button
              key={label}
              type="button"
              onClick={() => go(active + step)}
              aria-label={label}
              className={`absolute top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/35 text-white transition-colors hover:border-gold hover:bg-gold sm:size-11 ${pos}`}
            >
              <Icon className="size-5" aria-hidden />
            </button>
          ))}
      </div>

      {count > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3 lg:col-start-1 lg:row-start-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${labels.goTo} ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
              className={`relative aspect-[3/2] cursor-pointer overflow-hidden rounded-lg ring-2 ring-offset-2 transition-all duration-300 ${
                i === active ? "ring-gold" : "opacity-70 ring-transparent hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="(min-width: 1024px) 180px, 23vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
      {aside && <div className="order-last mt-5 lg:order-none lg:col-start-2 lg:row-start-1 lg:mt-0">{aside}</div>}
    </div>
  );
}
