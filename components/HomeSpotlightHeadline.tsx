"use client";

import { useEffect, useRef } from "react";
import { homeSpotlightHeadlineAt } from "@/lib/home-spotlight-headline";

/**
 * First paint / hydration use `initial` (build-time Madrid date) so the
 * static HTML and the client tree match. After mount, recompute from the
 * visitor clock in Europe/Madrid — days 10–16 keep the same character
 * length (`NN–17`), so a stale export does not shift layout.
 */
export function HomeSpotlightHeadline({
  locale,
  initial,
  className,
}: {
  locale: "en" | "es";
  initial: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const next = homeSpotlightHeadlineAt(locale, new Date());
    if (ref.current && ref.current.textContent !== next) {
      ref.current.textContent = next;
    }
    ref.current?.closest("section")?.setAttribute("aria-label", next);
  }, [locale]);

  return (
    <h2 ref={ref} className={className} suppressHydrationWarning>
      {initial}
    </h2>
  );
}
