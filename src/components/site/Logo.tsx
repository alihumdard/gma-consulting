import Image from "next/image";

/**
 * The client's GMA Consulting logo (transparent PNG, from the supplied file).
 * Brand rules: never stretched or recoloured, at least 160 px wide with "CONSULTING".
 * `light` uses the white-on-black version for dark backgrounds (footer).
 */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/images/logo-gma-white.png" : "/images/logo-gma.png"}
      alt="GMA Consulting"
      width={640}
      height={272}
      priority={!light}
      className={`h-auto ${className || "w-[120px] sm:w-[160px]"}`}
    />
  );
}
