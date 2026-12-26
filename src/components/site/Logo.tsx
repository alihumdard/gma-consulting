/**
 * GMA Consulting wordmark, drawn in HTML/SVG until the client sends the logo files.
 * Replace with <Image src="/logo.svg" .../> when available.
 */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const ink = light ? "text-white" : "text-ink";
  return (
    <span className={`relative inline-flex flex-col leading-none select-none ${ink} ${className}`}>
      <span className="font-sans text-[30px] font-bold tracking-[-0.02em] sm:text-[34px]">GMA</span>
      <svg viewBox="0 0 120 12" className="-mt-0.5 h-[7px] w-[118%] -ml-[4%] text-gold" aria-hidden>
        <path d="M1 9.5C30 5 70 3 117 2.2c1 0 1.4.9.4 1.3C80 5.5 40 8.2 2 11c-1.4.1-1.6-1.3-1-1.5Z" fill="currentColor" />
      </svg>
      <span className="mt-0.5 text-[8.5px] font-semibold tracking-[0.42em] sm:text-[9px]">CONSULTING</span>
    </span>
  );
}
