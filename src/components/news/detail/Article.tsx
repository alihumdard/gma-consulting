import Image from "next/image";
import { Check } from "lucide-react";
import { Badge, DateLine } from "@/components/news/parts";
import { Reveal } from "@/components/site/Reveal";
import { ShareBar } from "./ShareBar";

type Props = {
  title: string;
  lead: string;
  image: string;
  date: string;
  categoryLabel: string;
  intro: string;
  highlights: string[];
  outcome: string;
  quote: { text: string; name: string; role: string };
  gallery: string[];
  labels: { highlights: string; outcome: string; gallery: string; share: string; copyLink: string; copied: string };
};

/** Section title with the gold bar on its left, as in the mockup. */
function BarTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="border-l-4 border-gold pl-3 text-[22px] font-extrabold leading-tight sm:text-[24px]">{children}</h2>;
}

/** Article body: category and date, title, lead, main photo, text with the quote beside it, photos and sharing. */
export function Article({ title, lead, image, date, categoryLabel, intro, highlights, outcome, quote, gallery, labels }: Props) {
  return (
    <article className="min-w-0">
      <Reveal variant="left">
        <div className="flex flex-wrap items-center gap-4">
          <Badge className="relative">{categoryLabel}</Badge>
          <DateLine date={date} />
        </div>
        <h1 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[38px]">{title}</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink/75 sm:text-[17px]">{lead}</p>
      </Reveal>

      <Reveal variant="zoom" className="mt-7">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-[16/7] shadow-[0_24px_48px_-28px_rgb(0_0_0/0.55)]">
          <Image src={image} alt={title} fill priority sizes="(min-width: 1240px) 820px, (min-width: 1024px) 64vw, 92vw" className="object-cover object-[50%_35%]" />
        </div>
      </Reveal>

      <div className="mt-7 grid gap-7 md:grid-cols-[minmax(0,1fr)_230px]">
        <Reveal>
          <p className="text-[15px] leading-relaxed text-ink/80">{intro}</p>
          <div className="mt-6">
            <BarTitle>{labels.highlights}</BarTitle>
            <ul className="mt-3.5 space-y-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[14.5px] leading-snug text-ink/80">
                  <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-gold text-white">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal variant="right" delay={120} className="md:self-start">
          <figure className="rounded-2xl border border-[#f3e6cc] bg-[#fdf3e0] px-5 py-6 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.5)]">
            <span aria-hidden className="block font-serif text-[60px] font-bold leading-[0.55] text-gold">
              &ldquo;
            </span>
            <blockquote className="mt-3 text-[15px] font-medium italic leading-snug text-ink">&ldquo;{quote.text}&rdquo;</blockquote>
            <figcaption className="mt-5">
              <span aria-hidden className="block h-[2px] w-9 rounded-full bg-ink" />
              <span className="mt-3 block text-[15.5px] font-extrabold">{quote.name}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-ink/70">{quote.role}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <Reveal className="mt-7">
        <BarTitle>{labels.outcome}</BarTitle>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{outcome}</p>
      </Reveal>

      <ul aria-label={labels.gallery} className="mt-7 grid grid-cols-3 gap-3 sm:gap-4">
        {gallery.map((src, i) => (
          <Reveal as="li" key={src} delay={i * 110} className="group relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/10] shadow-[0_14px_30px_-20px_rgb(0_0_0/0.5)]">
            <Image src={src} alt="" fill sizes="(min-width: 1240px) 270px, 31vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-6">
        <ShareBar title={title} labels={labels} />
      </Reveal>
    </article>
  );
}
