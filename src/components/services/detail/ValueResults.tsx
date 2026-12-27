import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import type { IconName } from "@/content/home";

type Props = {
  eyebrow: string;
  title: string;
  items: { icon: IconName; title: string }[];
};

/** "The value you get": a rounded light cream band (matching the "what we cover" card), heading on the left and the three outcomes with gold icons. */
export function ValueResults({ eyebrow, title, items }: Props) {
  return (
    <section className="bg-white px-6 pb-12 pt-4 lg:pb-14">
      <Reveal className="mx-auto grid max-w-[1240px] items-center gap-6 rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-7 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-8 md:grid-cols-[220px_1fr] md:gap-8">
        <div className="md:border-r md:border-gold/60 md:pr-8">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink/75">{eyebrow}</p>
          <h2 className="mt-1.5 text-[26px] font-bold leading-[1.15] tracking-[-0.02em]">{title}</h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-3 sm:gap-0">
          {items.map((it, i) => (
            <li key={it.title} className={`flex items-center gap-4 sm:justify-center sm:px-4 ${i > 0 ? "sm:border-l sm:border-black/10" : ""}`}>
              <Icon name={it.icon} strokeWidth={1.6} className="size-10 shrink-0 text-gold-dark" />
              <span className="text-[15px] font-bold leading-snug">{it.title}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
