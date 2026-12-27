import Image from "next/image";
import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  text: string;
  image: string;
  breadcrumb?: { home: string; href: string; items: string[] };
};

/** Dark banner used at the top of inner pages: photo background, gold diagonal glow, eyebrow + title + text. */
export function PageHero({ eyebrow, title, titleAccent, text, image, breadcrumb }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgb(194_141_44/0.4)_50%,transparent_62%)]"
      />

      <div className="relative mx-auto max-w-[1240px] px-6">
        {breadcrumb && (
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[13px] font-medium text-white/60">
              <Link href={breadcrumb.href} className="flex items-center gap-1.5 transition-colors hover:text-gold">
                <House className="size-3.5" aria-hidden />
                {breadcrumb.home}
              </Link>
              {breadcrumb.items.map((item, i) => (
                <span key={item} className="flex items-center gap-2">
                  <ChevronRight className="size-3.5 text-white/30" aria-hidden />
                  <span className={i === breadcrumb.items.length - 1 ? "font-semibold text-white" : ""}>{item}</span>
                </span>
              ))}
            </nav>
          </Reveal>
        )}
        <Reveal>
          <p className="flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-gold">
            <span aria-hidden className="h-[2px] w-6 shrink-0 bg-gold" />
            {eyebrow}
          </p>
          <h1 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[44px] lg:text-[56px] lg:leading-[1.1]">
            {title} <span className="text-gold">{titleAccent}</span>
          </h1>
          <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-white/75">{text}</p>
        </Reveal>
      </div>
    </section>
  );
}
