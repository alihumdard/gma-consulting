import Image from "next/image";
import Link from "next/link";
import { ChevronRight, House } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  text: string;
  image: string;
  breadcrumb?: { home: string; href: string; items: string[] };
};

/**
 * Dark banner used at the top of inner pages: photo background, gold diagonal glow, eyebrow + title + text.
 * Plays once on load: slow photo zoom, the glow glides in, then breadcrumb, eyebrow, title and text rise one after another.
 */
export function PageHero({ eyebrow, title, titleAccent, text, image, breadcrumb }: Props) {
  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-ink pt-12 sm:block sm:py-28">
      {/* Desktop: the photo fills the banner behind the text.
          Phones: text first, then the subject end of the 3:1 photo (building, chess piece) shown whole below it, fading up into the dark. */}
      <div aria-hidden className="relative order-last aspect-[3/2] w-full overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto">
        <div className="animate-page-zoom absolute inset-0">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-[92%_center] sm:object-center" />
        </div>
        <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-ink to-transparent sm:hidden" />
      </div>
      <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/85 to-ink/40 sm:block" />
      <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-t from-ink via-transparent to-transparent sm:block" />
      <div
        aria-hidden
        className="animate-glow-sweep absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgb(194_141_44/0.4)_50%,transparent_62%)]"
        style={{ animationDelay: "200ms" }}
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-6 pb-4 sm:pb-0">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" style={{ animationDelay: "150ms" }} className="animate-fade-up mb-5 flex items-center gap-2 text-[13px] font-medium text-white/60">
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
        )}
        <p style={{ animationDelay: "350ms" }} className="animate-fade-up flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-gold">
          <span aria-hidden style={{ animationDelay: "650ms" }} className="animate-draw-x h-[2px] w-6 shrink-0 origin-left bg-gold" />
          {eyebrow}
        </p>
        <h1 style={{ animationDelay: "550ms" }} className="animate-fade-up mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[44px] lg:text-[56px] lg:leading-[1.1]">
          {title} <span className="text-gold">{titleAccent}</span>
        </h1>
        <p style={{ animationDelay: "800ms" }} className="animate-fade-up mt-4 max-w-[560px] text-[15px] leading-relaxed text-white/75">
          {text}
        </p>
      </div>
    </section>
  );
}
