import {
  agendaBuildNow,
  getUpcomingFixtures,
  isConfirmedFixture,
  isNotFinished,
  madridTodayYmd,
  type Fixture,
} from "@/lib/fixtures";

type Locale = "en" | "es";

/** Madrid day-of-week: 0 = Sunday, 6 = Saturday. */
export function madridWeekday(now = new Date()): number {
  const ymd = madridTodayYmd(now);
  return new Date(`${ymd}T12:00:00Z`).getUTCDay();
}

export function isWeekendSportsDay(now = new Date()): boolean {
  const dow = madridWeekday(now);
  return dow === 0 || dow === 6;
}

const TITLE: Record<Locale, { week: string; weekend: string }> = {
  en: {
    week: "Sports this week",
    weekend: "Sports this weekend",
  },
  es: {
    week: "Deportes esta semana",
    weekend: "Deportes este fin de semana",
  },
};

export function homeSportsSectionTitle(locale: Locale, now = agendaBuildNow()): string {
  return isWeekendSportsDay(now) ? TITLE[locale].weekend : TITLE[locale].week;
}

/** Saturday and Sunday calendar dates (Madrid) for the weekend that contains `today`. */
export function weekendDatePair(today: string): { saturday: string; sunday: string } {
  const dow = new Date(`${today}T12:00:00Z`).getUTCDay();
  const satOffset = dow === 0 ? -1 : dow === 6 ? 0 : 6 - dow;
  const sat = new Date(`${today}T12:00:00Z`);
  sat.setUTCDate(sat.getUTCDate() + satOffset);
  const sun = new Date(sat.getTime());
  sun.setUTCDate(sun.getUTCDate() + 1);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { saturday: fmt(sat), sunday: fmt(sun) };
}

function kickoffSort(a: Fixture, b: Fixture): number {
  return (
    a.date.localeCompare(b.date) ||
    (a.kickoffMadrid ?? "").localeCompare(b.kickoffMadrid ?? "") ||
    a.id.localeCompare(b.id)
  );
}

/**
 * Home highlight: confirmed weekend rows from the agenda (Sat–Sun). On
 * Saturday, Saturday’s matches sort above Sunday’s; on Sunday, Sunday first.
 * Venue-hours rules already drop pre-16:00 Sat/Sun kickoffs from confirmation.
 */
export function getHomeWeekendSportsFixtures(now = agendaBuildNow()): Fixture[] {
  const today = madridTodayYmd(now);
  const { saturday, sunday } = weekendDatePair(today);
  const dow = madridWeekday(now);
  const rows = getUpcomingFixtures(today, now).filter(
    (f) =>
      isConfirmedFixture(f) &&
      isNotFinished(f, now) &&
      (f.date === saturday || f.date === sunday),
  );
  const satRows = rows.filter((f) => f.date === saturday).sort(kickoffSort);
  const sunRows = rows.filter((f) => f.date === sunday).sort(kickoffSort);
  if (dow === 0) return [...sunRows, ...satRows];
  return [...satRows, ...sunRows];
}