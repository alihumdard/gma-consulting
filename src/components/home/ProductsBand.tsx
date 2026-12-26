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
    <section className="bg-[linear-gradient(180deg,#232323,#1b1b1b)] py-10 text-white lg:py-12">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 lg:grid-cols-[300px_1fr] lg:gap-10">
        <Reveal variant="left">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-2 font-serif text-[28px] font-bold leading-tight sm:text-[32px]">{title}</h2>
          <p className="mt-3 max-w-xs text-[14.5px] leading-relaxed text-white/80">{text}</p>
          <Link href={href} className="btn-gold group mt-6 inline-flex items-center gap-2 rounded-md px-5 py-3 text-[14px] font-bold">
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </Reveal>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item, i) => (
            <Reveal as="li" key={item.image} variant="zoom" delay={i * 90}>
              <Link
                href={href}
                className="group relative block aspect-square overflow-hidden rounded-xl bg-[#ebe6de] shadow-lg transition-transform duration-300 hover:-translate-y-1.5"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 160px, (min-width: 640px) 30vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent px-3 pb-2.5 pt-6 text-[13px] font-semibold transition-transform duration-300 group-hover:translate-y-0">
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
