import Image from "next/image";
import Link from "next/link";
import { ChevronRight, House } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  text: string;
  image: string;
  /** Trail after "home": a plain string for the current page, or { label, href } for a parent page. */
  breadcrumb?: { home: string; href: string; items: (string | { label: string; href: string })[] };
  /** How the photo is framed: where its subject sits (phones show only a slice) and how dark the wash over it is. */
  focus?: keyof typeof FOCUS;
  /** Phones only: a tighter crop on the subject used as the background, so it fills the narrow screen. */
  mobileImage?: string;
  /** Put the gold accent on its own line from tablets up, so a short title keeps it clear of the banner's gold stripe. */
  accentBreak?: boolean;
  /**
   * Narrower intro text from tablets up, ending before a gold stripe close to the text:
   * true or "narrow" = 240px (Get a Quote), "medium" = 360px (Contact).
   */
  narrowText?: boolean | "narrow" | "medium";
};

const DARK = {
  side: "bg-black/55 sm:bg-transparent sm:bg-gradient-to-r sm:from-ink sm:via-ink/85 sm:to-ink/40",
  bottom: "from-ink/80 sm:from-ink",
  title: "",
  section: "sm:py-28",
};

const FOCUS = {
  right: { zoom: "origin-right sm:origin-center", img: "object-right sm:object-center", ...DARK },
  threeQuarters: { zoom: "origin-[70%_50%] sm:origin-center", img: "object-[70%_50%] sm:object-center", ...DARK },
  /**
   * Banner photo already dark on its left (products, 2170×459): from tablets up the hero takes the photo's own
   * proportions so it shows whole, with only a light wash behind the text.
   */
  wideRight: {
    zoom: "origin-[66%_50%] sm:origin-right",
    img: "object-[66%_50%] sm:object-right",
    side: "bg-black/50 sm:bg-transparent sm:bg-gradient-to-r sm:from-ink/60 sm:via-transparent sm:to-transparent",
    bottom: "from-ink/70 sm:from-transparent",
    title: "sm:max-w-[560px]",
    section: "sm:flex sm:min-h-[calc(100vw*459/2170)] sm:items-center sm:py-8",
  },
  /** Contact: whole photo on desktops (banner at the photo's ratio); where the text needs more height, the photo shifts right so its stripe clears the text. */
  wideShifted: {
    zoom: "origin-[66%_50%] sm:origin-[72%_50%]",
    img: "object-[66%_50%] sm:object-[72%_50%]",
    side: "bg-black/70 sm:bg-transparent sm:bg-gradient-to-r sm:from-ink/60 sm:via-transparent sm:to-transparent",
    bottom: "from-ink/70 sm:from-transparent",
    title: "sm:max-w-[560px]",
    // Banner height = the photo's own ratio (2170×388) with tight padding, so desktops show the whole photo uncropped.
    section: "sm:flex sm:min-h-[calc(100vw*388/2170)] sm:items-center sm:py-5",
  },
  /** wideRight with a darker wash on phones, for a busy mobile photo (Get a Quote's mug) behind the title. */
  wideRightDim: {
    zoom: "origin-[66%_50%] sm:origin-right",
    img: "object-[66%_50%] sm:object-right",
    side: "bg-black/70 sm:bg-transparent sm:bg-gradient-to-r sm:from-ink/60 sm:via-transparent sm:to-transparent",
    bottom: "from-ink/70 sm:from-transparent",
    title: "sm:max-w-[560px]",
    section: "sm:flex sm:min-h-[calc(100vw*459/2170)] sm:items-center sm:py-8",
  },
};

/**
 * Dark banner used at the top of inner pages: photo background, gold diagonal glow, eyebrow + title + text.
 * Plays once on load: slow photo zoom, the glow glides in, then breadcrumb, eyebrow, title and text rise one after another.
 */
export function PageHero({ eyebrow, title, titleAccent, text, image, breadcrumb, focus = "right", mobileImage, accentBreak = false, narrowText = false }: Props) {
  return (
    <section className={`relative isolate overflow-hidden bg-ink ${FOCUS[focus].section} py-16`}>
      {/* The photo sits behind the text. Hero photos are 3:1 with the subject on the right,
          so phones anchor that end: the building / chess piece stays whole behind the text. */}
      <div aria-hidden className={`animate-page-zoom absolute inset-0 ${FOCUS[focus].zoom} ${mobileImage ? "hidden sm:block" : ""}`}>
        <Image src={image} alt="" fill priority sizes="100vw" className={`object-cover ${FOCUS[focus].img}`} />
      </div>
      {mobileImage && (
        <div aria-hidden className="animate-page-zoom absolute inset-0 origin-center sm:hidden">
          <Image src={mobileImage} alt="" fill priority sizes="100vw" className="object-cover object-[40%_50%]" />
        </div>
      )}
      <div aria-hidden className={`absolute inset-0 ${FOCUS[focus].side}`} />
      <div aria-hidden className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${FOCUS[focus].bottom}`} />
      <div
        aria-hidden
        className="animate-glow-sweep absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgb(194_141_44/0.4)_50%,transparent_62%)]"
        style={{ animationDelay: "200ms" }}
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-6">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" style={{ animationDelay: "150ms" }} className="animate-fade-up mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-white/60">
            <Link href={breadcrumb.href} className="flex items-center whitespace-nowrap gap-1.5 transition-colors hover:text-gold">
              <House className="size-3.5" aria-hidden />
              {breadcrumb.home}
            </Link>
            {breadcrumb.items.map((item, i) => {
              const label = typeof item === "string" ? item : item.label;
              const last = i === breadcrumb.items.length - 1;
              return (
                <span key={label} className={`flex items-center gap-2 ${last ? "" : "whitespace-nowrap"}`}>
                  <ChevronRight className="size-3.5 text-white/30" aria-hidden />
                  {typeof item === "string" ? (
                    <span className={last ? "font-semibold text-white" : ""} aria-current={last ? "page" : undefined}>{label}</span>
                  ) : (
                    <Link href={item.href} className="transition-colors hover:text-gold">{label}</Link>
                  )}
                </span>
              );
            })}
          </nav>
        )}
        <p style={{ animationDelay: "350ms" }} className="animate-fade-up flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-gold">
          <span aria-hidden style={{ animationDelay: "650ms" }} className="animate-draw-x h-[2px] w-6 shrink-0 origin-left bg-gold" />
          {eyebrow}
        </p>
        <h1 style={{ animationDelay: "550ms" }} className={`animate-fade-up mt-3 ${FOCUS[focus].title} text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[44px] lg:text-[56px] lg:leading-[1.1]`}>
          {title} <span className={`text-gold ${accentBreak ? "sm:block" : ""}`}>{titleAccent}</span>
        </h1>
        <p style={{ animationDelay: "800ms" }} className={`animate-fade-up mt-4 max-w-[560px] ${narrowText === "medium" ? "sm:max-w-[360px]" : narrowText ? "sm:max-w-[240px]" : ""} text-[15px] leading-relaxed text-white/75`}>
          {text}
        </p>
      </div>
    </section>
  );
}
