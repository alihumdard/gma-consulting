import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { FacebookIcon, LinkedinIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  ctaHref: string;
  members: { name: string; role: string; photo: string }[];
};

const socials = [
  { label: "LinkedIn", Icon: LinkedinIcon },
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Email", Icon: Mail },
];

/** "A team of experts": intro with a join button on the left (dotted accent below), member cards on the right. */
export function TeamGrid({ eyebrow, title, text, cta, ctaHref, members }: Props) {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[280px_1fr] lg:gap-10">
        <Reveal variant="left" className="relative lg:pt-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle className="mt-2">{title}</SectionTitle>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{text}</p>
          <Link
            href={ctaHref}
            className="group mt-7 inline-flex items-center gap-2 rounded-lg border-2 border-gold px-6 py-3 text-[15px] font-bold text-ink transition-colors duration-300 hover:bg-gold hover:text-white"
          >
            {cta}
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
          <span
            aria-hidden
            className="mt-12 hidden h-44 w-40 bg-[radial-gradient(circle,rgb(194_141_44/0.28)_2.5px,transparent_3px)] [background-size:22px_22px] lg:block"
          />
        </Reveal>

        <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {members.map((m, i) => (
            <Reveal as="li" key={m.name} delay={(i % 4) * 110}>
              <article className="group h-full overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-[0_8px_26px_-16px_rgb(0_0_0/0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_22px_40px_-22px_rgb(0_0_0/0.3)]">
                <div className="relative aspect-[5/4] overflow-hidden bg-gradient-to-b from-[#f7f3ed] to-[#ebe4da]">
                  <Image
                    src={m.photo}
                    alt={m.name}
                    fill
                    sizes="(min-width: 1280px) 220px, (min-width: 768px) 28vw, 46vw"
                    className="object-contain object-bottom pt-3 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-3 pb-4 pt-3 text-center">
                  <h3 className="text-[15.5px] font-bold leading-snug">{m.name}</h3>
                  <p className="mt-0.5 text-[13px] text-ink/65">{m.role}</p>
                  <div className="mt-3 flex justify-center gap-3.5 text-ink/80">
                    {socials.map(({ label, Icon }) => (
                      <a key={label} href="#" aria-label={`${m.name} – ${label}`} className="transition-colors hover:text-gold-dark">
                        <Icon className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
