import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";

export function TrustLogos({ title, logos }: { title: string; logos: { name: string; logo: string }[] }) {
  const logoImage = (l: { name: string; logo: string }) => (
    <span className="flex h-16 w-[120px] shrink-0 items-center justify-center">
      <Image
        src={l.logo}
        alt={l.name}
        width={320}
        height={140}
        className="max-h-14 w-auto max-w-full object-contain transition-transform duration-300 hover:scale-105"
      />
    </span>
  );
  const logo = (l: { name: string; logo: string }, key: string) => <li key={key}>{logoImage(l)}</li>;

  return (
    <section className="border-t border-black/5 bg-white py-10">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-6 px-6 lg:flex-row lg:gap-10">
        <Reveal as="h2" className="shrink-0 text-[24px] font-bold tracking-[-0.02em]">
          {title}
        </Reveal>
        {/* Desktop: a row. Mobile: a slow marquee. */}
        <ul className="hidden flex-1 items-center justify-between gap-6 lg:flex">
          {logos.map((l, i) => (
            <Reveal as="li" key={l.name} variant="zoom" delay={i * 120}>
              {logoImage(l)}
            </Reveal>
          ))}
        </ul>
        <div className="w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] lg:hidden">
          <ul className="animate-marquee flex w-max gap-6">
            {[...logos, ...logos].map((l, i) => logo(l, `${l.name}-${i}`))}
          </ul>
        </div>
      </div>
    </section>
  );
}
