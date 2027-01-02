"use client";

import { useEffect, useRef } from "react";
import { homeSpotlightHeadlineAt } from "@/lib/home-spotlight-headline";

/** Build-time `initial` matches the timeless headline; client sync is a no-op. */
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
