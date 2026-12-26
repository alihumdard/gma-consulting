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
    <section className="bg-[#202123] py-9 text-white lg:py-10">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-6 lg:grid-cols-[280px_1fr] lg:gap-12">
        <Reveal variant="left">
          <Eyebrow className="!text-white/80">{eyebrow}</Eyebrow>
          <h2 className="mt-2 text-[28px] font-bold leading-[36px] tracking-[-0.02em]">{title}</h2>
          <p className="mt-2.5 max-w-[270px] text-[14px] leading-snug text-white/85">{text}</p>
          <Link href={href} className="btn-gold group mt-5 inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[14px] font-bold">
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
                className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-[radial-gradient(circle_at_50%_45%,#efe8de,#d8cec2)] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] ring-1 ring-white/10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-14px_rgb(0_0_0/0.75)] hover:ring-gold/50"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 45vw"
                  className="object-cover mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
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
