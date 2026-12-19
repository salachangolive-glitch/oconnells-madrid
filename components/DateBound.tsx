import type { ReactNode } from "react";
import {
  DATE_BOUND_CLOCK_SCRIPT,
  isVisibleThroughMadridYmd,
} from "@/lib/date-bound";
import { agendaBuildNow } from "@/lib/fixtures";

/**
 * Build-time Madrid date gate plus `data-through-ymd` for the client clock.
 * Wrapper uses `display: contents` so layout of the child is unchanged.
 */
export function DateBound({
  throughYmd,
  fromYmd,
  children,
}: {
  throughYmd: string;
  fromYmd?: string;
  children: ReactNode;
}) {
  if (!isVisibleThroughMadridYmd({ throughYmd, fromYmd }, agendaBuildNow())) {
    return null;
  }
  return (
    <div
      data-date-bound=""
      data-through-ymd={throughYmd}
      {...(fromYmd ? { "data-from-ymd": fromYmd } : {})}
    >
      {children}
    </div>
  );
}

export function DateBoundClock() {
  return (
    <script
      id="oc-date-bound-clock"
      dangerouslySetInnerHTML={{ __html: DATE_BOUND_CLOCK_SCRIPT }}
    />
  );
}
