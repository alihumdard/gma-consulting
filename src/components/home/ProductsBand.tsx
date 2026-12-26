import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/SectionHeading";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  items: { image: string; name: string }[];
};

export function ProductsBand({ eyebrow, title, text, cta, href, items }: Props) {
  return (
    <section className="bg-[#202123] py-8 text-white lg:py-7">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 lg:grid-cols-[270px_1fr] lg:gap-9">
        <Reveal variant="left">
          <Eyebrow className="!text-white/80">{eyebrow}</Eyebrow>
          <h2 className="mt-1.5 text-[24px] font-bold leading-[29px] tracking-[-0.02em]">{title}</h2>
          <p className="mt-1.5 max-w-[270px] text-[13px] leading-snug text-white/80">{text}</p>
          <Link href={href} className="btn-gold group mt-3.5 inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[13.5px] font-bold">
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </Reveal>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3.5">
          {items.map((item, i) => (
            <Reveal as="li" key={item.image} variant="zoom" delay={i * 90}>
              <Link
                href={href}
                data-demo="short"
                className="group relative block aspect-square overflow-hidden after:transition-opacity after:duration-300 hover:after:opacity-0 rounded-lg bg-[#e6ddd7] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] ring-1 ring-white/10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-14px_rgb(0_0_0/0.75)] hover:ring-gold/50"
              >
                {/* The square product photo sits centred in the wider tile; its sides fade into the tile colour */}
                <div className="absolute inset-y-0 left-1/2 aspect-square -translate-x-1/2 [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 180px, (min-width: 640px) 26vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                  />
                </div>
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/90 via-black/70 to-transparent px-3 pb-3 pt-8 text-center text-[14px] font-bold text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
                  {item.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
