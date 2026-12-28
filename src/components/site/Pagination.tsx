import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  pages: number;
  current: number;
  onChange: (page: number) => void;
  labels: { previous: string; next: string; page: string };
};

const box =
  "grid size-10 cursor-pointer place-items-center rounded-lg border text-[14px] font-bold transition-colors";
const idle = "border-black/10 bg-white text-ink hover:border-gold hover:text-gold-dark";
const arrow = `${box} ${idle} disabled:cursor-default disabled:opacity-40 disabled:hover:border-black/10 disabled:hover:text-ink`;

/** Page numbers between previous / next arrows; renders nothing while everything fits on one page. */
export function Pagination({ pages, current, onChange, labels }: Props) {
  if (pages <= 1) return null;
  return (
    <nav aria-label={labels.page} className="mt-10 flex items-center justify-center gap-2">
      <button type="button" onClick={() => onChange(current - 1)} disabled={current === 1} aria-label={labels.previous} className={arrow}>
        <ChevronLeft className="size-4" aria-hidden />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-current={n === current ? "page" : undefined}
          aria-label={`${labels.page} ${n}`}
          className={`${box} ${n === current ? "border-gold bg-gold text-white shadow-[0_10px_22px_-12px_rgb(194_141_44/0.8)]" : idle}`}
        >
          {n}
        </button>
      ))}
      <button type="button" onClick={() => onChange(current + 1)} disabled={current === pages} aria-label={labels.next} className={arrow}>
        <ChevronRight className="size-4" aria-hidden />
      </button>
    </nav>
  );
}
