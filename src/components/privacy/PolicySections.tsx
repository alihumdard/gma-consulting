import { Cookie, FileText, RefreshCw, Settings, Share2, ShieldCheck, UserRound, Users } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import type { SectionIcon } from "@/content/privacy";

const ICONS = {
  users: Users,
  settings: Settings,
  shield: ShieldCheck,
  share: Share2,
  cookie: Cookie,
  refresh: RefreshCw,
  user: UserRound,
  file: FileText,
} satisfies Record<SectionIcon, unknown>;

/** Numbered policy sections: cream icon tile on the left, title and text on the right, thin rules between. */
export function PolicySections({ sections }: { sections: { icon: SectionIcon; title: string; text: string }[] }) {
  return (
    <ol className="divide-y divide-black/[0.08]">
      {sections.map((s, i) => {
        const Icon = ICONS[s.icon];
        return (
          <Reveal as="li" key={s.title} delay={(i % 3) * 80} className="group flex gap-5 py-5 first:pt-0 last:pb-0 sm:gap-6">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-[#fdf1d9] text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white sm:size-16">
              <Icon className="size-7 sm:size-8" strokeWidth={1.75} aria-hidden />
            </span>
            <div className="min-w-0">
              <h2 className="text-[18px] font-extrabold leading-snug sm:text-[20px]">
                {i + 1}. {s.title}
              </h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink/75">{s.text}</p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
