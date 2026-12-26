import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";

export function TrustLogos({ title, logos }: { title: string; logos: { name: string; logo: string }[] }) {
  const logo = (l: { name: string; logo: string }, key: string) => (
    <li key={key} className="flex h-16 w-[120px] shrink-0 items-center justify-center">
      <Image
        src={l.logo}
        alt={l.name}
        width={320}
        height={140}
        className="max-h-14 w-auto max-w-full object-contain opacity-80 grayscale transition-all duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0"
      />
    </li>
  );

  return (
    <section className="border-t border-black/5 py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 px-6 lg:flex-row lg:gap-10">
        <Reveal as="h2" className="shrink-0 font-serif text-[24px] font-bold">
          {title}
        </Reveal>
        {/* Desktop: a row. Mobile: a slow marquee. */}
        <ul className="hidden flex-1 items-center justify-between gap-6 lg:flex">{logos.map((l) => logo(l, l.name))}</ul>
        <div className="w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] lg:hidden">
          <ul className="animate-marquee flex w-max gap-6">
            {[...logos, ...logos].map((l, i) => logo(l, `${l.name}-${i}`))}
          </ul>
        </div>
      </div>
    </section>
  );
}
