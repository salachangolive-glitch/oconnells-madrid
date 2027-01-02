import { EVENT_PAST_CLOCK_SCRIPT } from "@/lib/event-past";

export function EventPastClock() {
  return <script id="oc-event-past-clock" dangerouslySetInnerHTML={{ __html: EVENT_PAST_CLOCK_SCRIPT }} />;
}