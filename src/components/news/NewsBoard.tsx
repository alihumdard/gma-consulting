"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Badge, DateLine, NEWSLETTER_CARD, PostList, Rule, SIDEBAR_CARD, SidebarTitle } from "@/components/news/parts";
import { Newsletter } from "@/components/news/Newsletter";
import { Pagination } from "@/components/site/Pagination";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";

export type NewsItem = {
  href: string;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  categoryLabel: string;
};

type Props = {
  featured: NewsItem;
  items: NewsItem[];
  categories: { key: string; label: string; count: number }[];
  latest: NewsItem[];
  labels: {
    featuredEyebrow: string;
    featuredTitle: string;
    moreTitle: string;
    readMore: string;
    search: string;
    categories: string;
    all: string;
    latest: string;
    empty: string;
    newsletterTitle: string;
    newsletterText: string;
    email: string;
    subscribe: string;
    previous: string;
    next: string;
    page: string;
  };
};

/** Cards per page: two rows of two beside the sidebar. */
const PER_PAGE = 4;

/** The URL is only read, never watched. */
const noSubscribe = () => () => {};

/**
 * News listing: featured article, then the other articles as cards (four per page) filtered by the sidebar's
 * search box and categories; the sidebar also lists the latest updates and the newsletter sign-up.
 */
export function NewsBoard({ featured, items, categories, latest, labels }: Props) {
  // The article pages' sidebar links here with ?category= or ?q=; those apply until the visitor picks or types.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const params = new URLSearchParams(search);
  const urlCategory = params.get("category");
  const [picked, setCategory] = useState<string | null>(null);
  const [typed, setQuery] = useState<string | null>(null);
  const category = picked ?? (categories.some((c) => c.key === urlCategory) ? urlCategory! : "all");
  const query = typed ?? params.get("q") ?? "";
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const fromLink = Boolean(search);

  // Coming from such a link, bring the filtered cards into view once.
  useEffect(() => {
    if (fromLink) gridRef.current?.scrollIntoView({ block: "center" });
  }, [fromLink]);

  const q = query.trim().toLowerCase();
  // While filtering, the featured article joins the list so each category shows all of its articles.
  const pool = category === "all" && !q ? items : [featured, ...items];
  const filtered = pool.filter(
    (n) =>
      (category === "all" || n.category === category) &&
      (!q || n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q)),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const total = categories.reduce((s, c) => s + c.count, 0);

  const focusGrid = () => {
    const top = gridRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight) window.scrollBy({ top: top - 160, behavior: "smooth" });
  };
  const goTo = (n: number) => {
    setPage(Math.min(Math.max(1, n), pages));
    focusGrid();
  };
  const pick = (key: string) => {
    setCategory(key);
    setPage(1);
    focusGrid();
  };

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-10">
        <div className="min-w-0">
          <Reveal variant="left">
            <Eyebrow>{labels.featuredEyebrow}</Eyebrow>
            <SectionTitle className="mt-2">{labels.featuredTitle}</SectionTitle>
            <Rule />
          </Reveal>

          <Reveal className="mt-7">
            <article className="group grid items-center gap-6 sm:grid-cols-[1.15fr_1fr]">
              <Link href={featured.href} className="relative block aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_20px_44px_-26px_rgb(0_0_0/0.5)]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  priority
                  sizes="(min-width: 1240px) 470px, (min-width: 640px) 50vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <Badge>{featured.categoryLabel}</Badge>
              </Link>
              <div>
                <DateLine date={featured.date} />
                <h3 className="mt-3 text-[24px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[27px]">
                  <Link href={featured.href} className="transition-colors hover:text-gold-dark">
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{featured.excerpt}</p>
                <Link
                  href={featured.href}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-gold px-5 py-2.5 text-[14.5px] font-bold text-gold-dark transition-colors duration-300 hover:bg-gold hover:text-white"
                >
                  {labels.readMore}
                  <ArrowRight className="arrow-nudge size-4" aria-hidden />
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal className="mt-14">
            <h2 className="text-[26px] font-extrabold tracking-[-0.01em] sm:text-[30px]">{labels.moreTitle}</h2>
            <Rule />
          </Reveal>

          <div ref={gridRef} key={`${category}-${q}-${current}`} className="mt-7 grid gap-6 sm:grid-cols-2">
            {shown.length === 0 && <p className="animate-fade-up col-span-full py-10 text-center text-ink/60">{labels.empty}</p>}
            {shown.map((n, i) => (
              <Reveal key={n.href} delay={(i % 2) * 130} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-[0_8px_26px_-16px_rgb(0_0_0/0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_22px_40px_-22px_rgb(0_0_0/0.3)]">
                  <Link href={n.href} className="relative block aspect-[16/7] overflow-hidden">
                    <Image
                      src={n.image}
                      alt={n.title}
                      fill
                      sizes="(min-width: 1240px) 410px, (min-width: 640px) 45vw, 92vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <Badge>{n.categoryLabel}</Badge>
                  </Link>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <DateLine date={n.date} />
                    <h3 className="mt-2 line-clamp-2 min-h-[2lh] text-[18px] font-extrabold leading-snug">
                      <Link href={n.href} className="transition-colors hover:text-gold-dark">
                        {n.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 min-h-[2lh] flex-1 text-[14px] leading-relaxed text-ink/70">{n.excerpt}</p>
                    <Link href={n.href} className="mt-3 inline-flex w-fit items-center gap-2 text-[14.5px] font-bold text-gold-dark">
                      {labels.readMore}
                      <ArrowRight className="arrow-nudge size-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <aside className="order-last flex flex-col gap-6 lg:order-none lg:col-start-2 lg:row-start-1">
          <Reveal variant="right">
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                focusGrid();
              }}
              className="flex rounded-xl border border-black/[0.08] bg-white p-1.5 shadow-[0_8px_26px_-18px_rgb(0_0_0/0.3)]"
            >
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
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
                const on = category === c.key;
                return (
                  <li key={c.key}>
                    <button
                      type="button"
                      onClick={() => pick(c.key)}
                      aria-pressed={on}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-[14.5px] transition-colors ${
                        on ? "bg-[#fbebc8] font-bold text-ink" : "text-ink/80 hover:text-gold-dark"
                      }`}
                    >
                      {c.label}
                      <span className={on ? "" : "text-ink/55"}>({c.count})</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal variant="right" delay={150} className={SIDEBAR_CARD}>
            <SidebarTitle icon="clock">{labels.latest}</SidebarTitle>
            <PostList items={latest} />
          </Reveal>

          <Reveal variant="right" delay={200} className={`${NEWSLETTER_CARD} flex flex-1 flex-col justify-center`}>
            <Newsletter title={labels.newsletterTitle} text={labels.newsletterText} email={labels.email} subscribe={labels.subscribe} />
          </Reveal>
        </aside>

        {/* Below the cards only, so the sidebar ends level with the last row of cards. */}
        <div className="-mt-10 min-w-0 lg:col-start-1 lg:row-start-2">
          <Pagination pages={pages} current={current} onChange={goTo} labels={labels} />
        </div>
      </div>
    </section>
  );
}
