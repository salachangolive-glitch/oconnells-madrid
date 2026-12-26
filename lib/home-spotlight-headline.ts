/** Home spotlight H2 — timeless (no calendar day); owner 19 Dec 2026 Search landing /es. */

const HEADLINE = {
  en: "LIVE SPORT NEAR PUERTA DEL SOL",
  es: "DEPORTE EN DIRECTO JUNTO A SOL",
} as const;

export function madridYmdFrom(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** @deprecated Date-range headlines removed 19 Dec 2026; kept for callers that pass ymd. */
export function homeSpotlightStartDay(_todayYmd: string): number {
  return 10;
}

export function homeSpotlightHeadlineFromYmd(locale: "en" | "es", _todayYmd: string): string {
  return HEADLINE[locale];
}

export function homeSpotlightHeadlineAt(locale: "en" | "es", _now: Date): string {
  return HEADLINE[locale];
}
