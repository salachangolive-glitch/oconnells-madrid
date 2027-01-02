import type { EventPastHeadline } from "@/lib/event-past";

/** Hero with live/past headline slots for EVENT_PAST_CLOCK_SCRIPT. */
export function EventPastHero({
  live,
  past,
  isPast,
}: {
  live: EventPastHeadline;
  past: EventPastHeadline;
  isPast: boolean;
}) {
  const show = isPast ? past : live;
  return (
    <header
      className="mb-8 max-w-3xl"
      data-oc-event-hero=""
      data-oc-eyebrow-live={live.eyebrow ?? ""}
      data-oc-eyebrow-past={past.eyebrow ?? ""}
      data-oc-h1-live={live.h1}
      data-oc-h1-past={past.h1}
      data-oc-lead-live={typeof live.lead === "string" ? live.lead : ""}
      data-oc-lead-past={typeof past.lead === "string" ? past.lead : ""}
    >
      {show.eyebrow ? (
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold" data-oc-eyebrow="">
          {show.eyebrow}
        </p>
      ) : null}
      <h1 className="font-serif text-2xl font-bold leading-snug text-cream sm:text-3xl lg:text-4xl" data-oc-h1="">
        {show.h1}
      </h1>
      {show.lead ? (
        <p
          className="mt-3 text-sm leading-relaxed text-cream-muted sm:mt-4 sm:text-base lg:text-lg"
          data-oc-lead=""
        >
          {show.lead}
        </p>
      ) : null}
    </header>
  );
}