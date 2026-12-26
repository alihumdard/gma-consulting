"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "zoom" | "fade" | "mask";

/** Adds `is-visible` when the element scrolls into view, which plays the CSS reveal animation once. */
export function Reveal({
  children,
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      // Start once the element is well inside the screen (not at the very bottom edge), so the motion is seen.
      { threshold: 0.2, rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-reveal={variant} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
