import Link from "next/link";
import { Search } from "lucide-react";
import { NEWSLETTER_CARD, PostList, SIDEBAR_CARD, SidebarTitle } from "@/components/news/parts";
import { Newsletter } from "@/components/news/Newsletter";
import { Reveal } from "@/components/site/Reveal";

type Props = {
  /** The news page; search and categories open it filtered (?q= / ?category=). */
  newsHref: string;
  categories: { key: string; label: string; count: number }[];
  current: string;
  recent: { href: string; image: string; title: string; date: string }[];
  labels: {
    search: string;
    categories: string;
    all: string;
    recent: string;
    newsletterTitle: string;
    newsletterText: string;
    email: string;
    subscribe: string;
  };
};

/** Article page sidebar: search, categories, recent posts and newsletter, linking back to the news page. */
export function DetailSidebar({ newsHref, categories, current, recent, labels }: Props) {
  const total = categories.reduce((s, c) => s + c.count, 0);
  return (
    <aside className="flex flex-col gap-6">
      <Reveal variant="right">
        <form
          role="search"
          action={newsHref}
          className="flex rounded-xl border border-black/[0.08] bg-white p-1.5 shadow-[0_8px_26px_-18px_rgb(0_0_0/0.3)]"
        >
          <input
            type="search"
            name="q"
            required
            placeholder={labels.search}
            aria-label={labels.search}
            className="min-w-0 flex-1 bg-transparent px-3 text-[14.5px] outline-none placeholder:text-ink/45"
          />
          <button type="submit" aria-label={labels.search} className="grid size-11 cursor-pointer place-items-center rounded-lg bg-gold text-ink transition-colors hover:bg-gold-dark hover:text-white">
            <Search className="size-5" aria-hidden />
          </button>
        </form>
      </Reveal>

      <Reveal variant="right" delay={100} className={SIDEBAR_CARD}>
        <SidebarTitle icon="layers">{labels.categories}</SidebarTitle>
        <ul className="mt-3 divide-y divide-black/[0.06]">
          {[{ key: "all", label: labels.all, count: total }, ...categories].map((c) => {
            const on = c.key === current;
            return (
              <li key={c.key}>
                <Link
                  href={c.key === "all" ? newsHref : `${newsHref}?category=${c.key}`}
                  aria-current={on ? "true" : undefined}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-[14.5px] transition-colors ${
                    on ? "bg-[#fbebc8] font-bold text-ink" : "text-ink/80 hover:text-gold-dark"
                  }`}
                >
                  {c.label}
                  <span className={on ? "" : "text-ink/55"}>({c.count})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal variant="right" delay={150} className={SIDEBAR_CARD}>
        <SidebarTitle icon="clock">{labels.recent}</SidebarTitle>
        <PostList items={recent} />
      </Reveal>

      <Reveal variant="right" delay={200} className={`${NEWSLETTER_CARD} flex flex-1 flex-col justify-center`}>
        <Newsletter title={labels.newsletterTitle} text={labels.newsletterText} email={labels.email} subscribe={labels.subscribe} />
      </Reveal>
    </aside>
  );
}
