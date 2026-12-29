"use client";

import { ArrowRight, Mail } from "lucide-react";

/** Dark newsletter sign-up card. The form is not wired to the API yet. */
export function Newsletter({ title, text, email, subscribe }: { title: string; text: string; email: string; subscribe: string }) {
  return (
    <>
      <span aria-hidden className="absolute -bottom-16 -right-16 -z-10 size-48 rounded-full border-[10px] border-gold/40 blur-[1px]" />
      <span aria-hidden className="absolute -right-24 top-1/2 -z-10 size-56 rounded-full bg-gold/15 blur-3xl" />
      <Mail className="mx-auto size-10 text-gold" strokeWidth={1.5} aria-hidden />
      <h2 className="mt-3 text-[22px] font-extrabold leading-tight">{title}</h2>
      <p className="mt-2 text-[14px] leading-relaxed text-white/75">{text}</p>
      <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex rounded-lg bg-white p-1">
        <input
          type="email"
          required
          placeholder={email}
          aria-label={email}
          className="min-w-0 flex-1 bg-transparent px-3 text-[14px] text-ink outline-none placeholder:text-ink/45"
        />
        <button type="submit" aria-label={subscribe} className="grid size-10 cursor-pointer place-items-center rounded-md bg-gold text-ink transition-colors hover:bg-gold-dark hover:text-white">
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </form>
    </>
  );
}
