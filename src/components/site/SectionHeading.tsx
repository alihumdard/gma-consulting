export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[12px] font-bold uppercase tracking-[0.12em] text-gold ${className}`}>{children}</p>;
}

export function SectionTitle({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return <Tag className={`font-serif text-[28px] font-bold leading-tight tracking-[-0.01em] sm:text-[34px] ${className}`}>{children}</Tag>;
}
