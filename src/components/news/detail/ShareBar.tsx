"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { FacebookIcon, LinkedinIcon, XIcon } from "@/components/site/icons";

const targets = [
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon, url: (u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon, url: (u: string) => `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  { key: "x", label: "X", Icon: XIcon, url: (u: string, t: string) => `https://x.com/intent/post?url=${u}&text=${t}` },
] as const;

const BTN =
  "grid size-9 cursor-pointer place-items-center rounded-lg text-ink transition-colors duration-300 hover:bg-gold hover:text-white";

/** "Share this article" row: opens the network's share page for the current URL, or copies the link. */
export function ShareBar({ title, labels }: { title: string; labels: { share: string; copyLink: string; copied: string } }) {
  const [copied, setCopied] = useState(false);

  const open = (make: (u: string, t: string) => string) => {
    const url = make(encodeURIComponent(window.location.href), encodeURIComponent(title));
    window.open(url, "_blank", "noopener,noreferrer,width=640,height=560");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard blocked: nothing to do. */
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-[#efe3cf] bg-[#fcf8f1] py-2 pl-4 pr-2 shadow-[0_10px_26px_-20px_rgb(194_141_44/0.5)]">
      <span className="text-[14px] font-bold">{labels.share}</span>
      <span className="flex items-center gap-1">
        {targets.map(({ key, label, Icon, url }) => (
          <button key={key} type="button" onClick={() => open(url)} aria-label={label} className={BTN}>
            <Icon className="size-[18px]" />
          </button>
        ))}
        <button type="button" onClick={copy} aria-label={copied ? labels.copied : labels.copyLink} title={copied ? labels.copied : labels.copyLink} className={BTN}>
          {copied ? <Check className="size-[18px] text-gold-dark" aria-hidden /> : <Link2 className="size-[18px]" aria-hidden />}
        </button>
      </span>
      <span role="status" className="sr-only">
        {copied ? labels.copied : ""}
      </span>
    </div>
  );
}
