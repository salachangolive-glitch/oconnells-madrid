/** Home spotlight H2 range: Madrid calendar day, Dec 10–17 2026. */

const PREFIX = {
  en: "LIVE SPORT NEAR PUERTA DEL SOL — ",
  es: "DEPORTE EN DIRECTO JUNTO A SOL — ",
} as const;

export function madridYmdFrom(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Clamp to 10–17 so a stale page never shows a past start day. */
export function homeSpotlightStartDay(todayYmd: string): number {
  const d = Number(todayYmd.slice(8, 10));
  if (!Number.isFinite(d)) return 10;
  return Math.min(17, Math.max(10, d));
}

export function homeSpotlightHeadlineFromYmd(
  locale: "en" | "es",
  todayYmd: string,
): string {
  const start = homeSpotlightStartDay(todayYmd);
  const range =
    start >= 17
      ? locale === "en"
        ? "17 DECEMBER"
        : "17 DE DICIEMBRE"
      : locale === "en"
        ? `${start}–17 DECEMBER`
        : `${start}–17 DE DICIEMBRE`;
  return `${PREFIX[locale]}${range}`;
}

export function homeSpotlightHeadlineAt(locale: "en" | "es", now: Date): string {
  return homeSpotlightHeadlineFromYmd(locale, madridYmdFrom(now));
}
