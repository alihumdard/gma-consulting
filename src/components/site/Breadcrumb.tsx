import Link from "next/link";
import { ChevronRight, House } from "lucide-react";

export function Breadcrumb({ home, href, items }: { home: string; href: string; items: string[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-black/5 bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center gap-2 px-6 py-3.5 text-[13.5px] font-medium text-ink/70">
        <Link href={href} className="flex items-center gap-1.5 transition-colors hover:text-gold-dark">
          <House className="size-3.5" aria-hidden />
          {home}
        </Link>
        {items.map((item, i) => (
          <span key={item} className="flex items-center gap-2">
            <ChevronRight className="size-3.5 text-ink/30" aria-hidden />
            <span className={i === items.length - 1 ? "font-semibold text-ink" : ""}>{item}</span>
          </span>
        ))}
      </div>
    </nav>
  );
}
