import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import type { IconName } from "@/content/home";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  learnMore: string;
  items: { href: string; image: string; icon: IconName; title: string; text: string }[];
};

/** "Our areas of expertise": heading with a side note, then one horizontal card per service (photo left, text right). */
export function ServiceCards({ eyebrow, title, text, learnMore, items }: Props) {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid gap-5 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-end lg:gap-12">
          <Reveal variant="left">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle className="mt-2">{title}</SectionTitle>
          </Reveal>
          <Reveal variant="right">
            <p className="border-l-2 border-gold pl-5 text-[15px] leading-relaxed text-ink/75">{text}</p>
          </Reveal>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {items.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 140} className="h-full">
              <Link
                href={s.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_8px_30px_-16px_rgb(0_0_0/0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_22px_44px_-22px_rgb(0_0_0/0.3)] sm:flex-row"
              >
                <div className="relative aspect-[3/2] shrink-0 overflow-hidden sm:aspect-auto sm:w-[46%]">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1240px) 280px, (min-width: 768px) 23vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="grid size-12 place-items-center rounded-full bg-paper text-gold-dark transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                    <Icon name={s.icon} strokeWidth={1.8} className="size-6" />
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold leading-tight">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-grey">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-gold-dark">
                    {learnMore}
                    <ArrowRight className="arrow-nudge size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
