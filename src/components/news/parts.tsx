import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, Layers } from "lucide-react";

/** Card look shared by the cream sidebar boxes. */
export const SIDEBAR_CARD = "rounded-2xl border border-[#efe3cf] bg-[#fcf8f1] p-5 shadow-[0_14px_34px_-24px_rgb(194_141_44/0.45)]";

/** Wrapper classes for the dark newsletter card. */
export const NEWSLETTER_CARD = "relative isolate overflow-hidden rounded-2xl bg-ink p-7 text-center text-white";

export function Badge({ children, className = "absolute left-3 top-3" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${className} rounded-md bg-gold px-3 py-1 text-[12px] font-bold text-ink shadow-[0_6px_14px_-6px_rgb(0_0_0/0.5)]`}>
      {children}
    </span>
  );
}

export function DateLine({ date }: { date: string }) {
  return (
    <span className="flex items-center gap-2 text-[13px] font-medium text-ink/70">
      <CalendarDays className="size-4 text-gold-dark" aria-hidden />
      {date}
    </span>
  );
}

/** Small gold rule under section titles, as in the mockup. */
export const Rule = () => <span aria-hidden className="mt-3 block h-[3px] w-12 rounded-full bg-gold" />;

export function SidebarTitle({ icon, children }: { icon: "layers" | "clock"; children: React.ReactNode }) {
  const Icon = icon === "layers" ? Layers : Clock;
  return (
    <h2 className="flex items-center gap-2.5 text-[20px] font-extrabold">
      <Icon className="size-6 text-gold" aria-hidden />
      {children}
    </h2>
  );
}

/** Small photo + title + date rows used for "Latest Updates" and "Recent Posts". */
export function PostList({ items }: { items: { href: string; image: string; title: string; date: string }[] }) {
  return (
    <ul className="mt-4 divide-y divide-black/[0.06]">
      {items.map((n) => (
        <li key={n.href + n.title}>
          <Link href={n.href} className="group flex items-center gap-3.5 py-3">
            <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
              <Image src={n.image} alt="" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </span>
            <span>
              <span className="line-clamp-2 text-[14.5px] font-bold leading-snug transition-colors group-hover:text-gold-dark">{n.title}</span>
              <span className="mt-1 block">
                <DateLine date={n.date} />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
