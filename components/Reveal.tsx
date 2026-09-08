"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/**
 * Fades content in once it scrolls into view.
 *
 * Fail-safe by design: content must never stay invisible because an observer
 * did not fire. Three guards, in order —
 *   1. if the element is already in the viewport at mount, reveal immediately;
 *   2. otherwise observe, and disconnect on the first hit;
 *   3. and regardless, a timer reveals it after 1.2s.
 * Step 3 covers browsers and embedded contexts where IntersectionObserver
 * exists but never delivers a callback. CSS also reveals everything when
 * scripting is unavailable.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  ...rest
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => setSeen(true);

    // Already on screen — no reason to wait for a scroll event.
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) {
      show();
      return;
    }

    const safety = window.setTimeout(show, 1200);

    if (typeof IntersectionObserver === "undefined") {
      return () => window.clearTimeout(safety);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          show();
          io.disconnect();
          window.clearTimeout(safety);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`rv${seen ? " in" : ""}${className ? ` ${className}` : ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
