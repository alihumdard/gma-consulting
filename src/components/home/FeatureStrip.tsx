import { Icon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import type { IconName } from "@/content/home";

export function FeatureStrip({ items }: { items: { icon: IconName; title: string; text: string }[] }) {
  return (
    <section className="border-b border-black/5 bg-[#f8f7f4]">
      <ul className="mx-auto grid max-w-[1240px] grid-cols-1 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 100}
            className="group flex items-center gap-4 py-5 lg:px-6 lg:first:pl-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-black/10"
          >
            <Icon
              name={item.icon}
              strokeWidth={1.6}
              className="size-9 shrink-0 text-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
            />
            <div>
              <h3 className="text-[15px] font-bold leading-tight">{item.title}</h3>
              <p className="mt-1 text-[13px] text-grey">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
