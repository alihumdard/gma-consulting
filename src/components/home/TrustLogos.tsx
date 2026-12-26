import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";

type Logo = { name: string; logo: string };

/**
 * Partner logos as an endless, slow marquee on every screen size, so any number of logos fits.
 * The track holds the list twice and slides by half its width; each half is padded out to at
 * least 8 logos so the row is always full. Hovering pauses it.
 */
export function TrustLogos({ title, logos }: { title: string; logos: Logo[] }) {
  if (logos.length === 0) return null;
  const half: Logo[] = [];
  while (half.length < 8) half.push(...logos);
  const track = [...half, ...half];

  return (
    <section className="border-t border-black/5 bg-white py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1240px] items-center gap-6 px-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
        <Reveal className="text-center lg:text-left">
          <h2 className="text-[24px] font-bold leading-tight tracking-[-0.02em]">{title}</h2>
          <span aria-hidden className="mx-auto mt-3 block h-[3px] w-10 rounded-full bg-gold lg:mx-0" />
        </Reveal>

        <Reveal variant="fade" delay={150} className="group/marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <ul
            className="animate-marquee flex w-max py-2 group-hover/marquee:[animation-play-state:paused]"
            style={{ animationDuration: `${half.length * 4.5}s` }}
          >
            {track.map((l, i) => (
              <li key={`${l.name}-${i}`} aria-hidden={i >= logos.length || undefined} className="pr-4">
                <span className="flex h-[84px] w-[168px] items-center justify-center rounded-xl border border-black/[0.07] bg-white px-5 shadow-[0_6px_20px_-14px_rgb(0_0_0/0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_14px_28px_-16px_rgb(0_0_0/0.35)]">
                  <Image src={l.logo} alt={l.name} width={320} height={140} className="max-h-12 w-auto max-w-full object-contain" />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
