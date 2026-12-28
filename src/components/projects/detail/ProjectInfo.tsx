import { Icon } from "@/components/site/icons";
import type { IconName } from "@/content/home";

/** "Project information" card: one row per fact (category, client, duration, place, stakeholders). */
export function ProjectInfo({ title, rows }: { title: string; rows: { icon: IconName; label: string; value: string }[] }) {
  return (
    <div className="rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-6 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)] sm:p-7">
      <h2 className="text-[22px] font-bold tracking-[-0.01em] sm:text-[24px]">{title}</h2>
      <dl className="mt-4 divide-y divide-black/[0.07]">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-0.5 py-3 sm:grid-cols-[auto_110px_minmax(0,1fr)]">
            <Icon name={r.icon} strokeWidth={1.7} className="row-span-2 size-6 text-gold-dark sm:row-span-1" />
            <dt className="text-[14px] font-bold">{r.label}</dt>
            <dd className="text-[14px] text-ink/75">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
