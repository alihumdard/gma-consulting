import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import type { IconName } from "@/content/home";

/** Cream band: the question on the left, four reasons with gold icons split by thin rules. */
export function WhyChoose({ title, items }: { title: string; items: { icon: IconName; title: string }[] }) {
  return (
    <section className="bg-white pb-12 lg:pb-16">
      <div className="mx-auto max-w-[1240px] px-6">
        <Reveal className="grid items-center gap-7 rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] px-6 py-8 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:px-9 lg:grid-cols-[300px_1fr] lg:gap-6 lg:py-9">
          <h2 className="text-center text-[24px] font-extrabold leading-tight tracking-[-0.01em] lg:text-left lg:text-[28px]">{title}</h2>
          <ul className="grid grid-cols-2 gap-y-7 sm:grid-cols-4">
            {items.map((r, i) => (
              <li
                key={r.title}
                className={`flex flex-col items-center px-3 text-center ${i % 2 ? "border-l border-black/10" : ""} sm:border-black/10 ${i > 0 ? "sm:border-l" : "lg:border-l"}`}
              >
                <Icon name={r.icon} strokeWidth={1.6} className="size-10 text-gold" />
                <span className="mt-3 text-[15px] font-bold leading-snug">{r.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
