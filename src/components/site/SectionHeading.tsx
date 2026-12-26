/**
 * Section label: a small gold rule and dark text.
 * Brand rule: gold text never on the paper colour, and gold marks only small rules and key points.
 */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink/75 ${className}`}>
      <span aria-hidden className="h-[2px] w-6 shrink-0 bg-gold" />
      {children}
    </p>
  );
}

/** Section title: Manrope Bold, 44/50 on desktop (brand type scale), smaller on phones. */
export function SectionTitle({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={`text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[38px] lg:text-[44px] lg:leading-[50px] ${className}`}>
      {children}
    </Tag>
  );
}
