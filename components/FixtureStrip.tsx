import Link from "next/link";
import {
  agendaBuildNow,
  displayCompetition,
  fixtureMatchLabel,
  formatFixtureDay,
  FIXTURES,
  fixtureDataAttrs,
  fixtureStartMs,
  getAgendaCandidates,
  getAgendaCandidatesWindow,
  getUpcomingFixtures,
  HOME_STRIP_PIN_IDS,
  isConfirmedFixture,
  isNotFinished,
  isOnNow,
  isScreeningTbc,
  madridTodayYmd,
  pruneNeverVisible,
  screenPolicyLine,
  type Fixture,
} from "@/lib/fixtures";
import { OnNowBadge } from "@/components/FixtureList";
import { CompetitionLines } from "@/components/PremierLeagueLines";
import {
  getHomeWeekendSportsFixtures,
  homeSportsSectionTitle,
  isWeekendSportsDay,
} from "@/lib/home-sports-highlight";
import { MAPS_URL } from "@/lib/venue";

const STRIP_LIMIT = 3;
const HOME_WEEKEND_STRIP_LIMIT = 12;

type Locale = "en" | "es";

function FixtureRow({
  f,
  locale,
  onNow,
  hideStatusLabel,
}: {
  f: Fixture;
  locale: Locale;
  onNow: boolean;
  hideStatusLabel?: boolean;
}) {
  const isEs = locale === "es";
  return (
    <article className="pl-0">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
        {displayCompetition(f.competition)}
        {f.kickoffMadrid && !hideStatusLabel ? (
          <span className="ml-2 tracking-[0.12em] text-cream-muted">
            · {isScreeningTbc(f) ? (isEs ? "Por confirmar" : "To be confirmed") : isEs ? "Confirmado" : "Confirmed"}
          </span>
        ) : null}
        <OnNowBadge locale={locale} onNow={onNow} />
      </p>
      <h3 className="mt-1 font-serif text-xl font-bold text-cream sm:text-2xl">
        {fixtureMatchLabel(f, locale)}
      </h3>
      <p className="mt-1 text-sm text-cream-muted">
        {formatFixtureDay(f.date, locale)}
        {f.kickoffMadrid
          ? ` · ${f.kickoffMadrid} ${isEs ? "hora Madrid" : "Madrid"}`
          : null}
      </p>
      {f.kickoffMadrid && !isScreeningTbc(f) && !f.pubEvent ? (
        <p className="mt-1 text-sm text-cream-muted">{screenPolicyLine(locale)}</p>
      ) : null}
    </article>
  );
}

/**
 * Home / Sports strip: next STRIP_LIMIT rows of Today + Next 7 days, same
 * source and rules as What's On. AgendaClock keeps it current in the browser.
 */
export function FixtureStrip({
  locale = "en",
  showHeading = true,
  showDirections = true,
  maxRows,
  windowOnly = false,
  homeHighlight = false,
}: {
  locale?: Locale;
  /** false: no own H2 (the page already has a heading above the strip). */
  showHeading?: boolean;
  /** false: no "Get directions →" link under the strip. */
  showDirections?: boolean;
  /**
   * Lighter HTML: ship only the first maxRows of Today + Next 7 days instead
   * of every future confirmed row. Omit (home / sports) to keep all rows.
   */
  maxRows?: number;
  /**
   * Home: ship only rows inside the 7-day window (+2 days buffer for the
   * daily rebuild), minus rows that can never reach the first STRIP_LIMIT
   * visible slots (pruneNeverVisible). Full list = What's On.
   */
  windowOnly?: boolean;
  /** Home: weekend block title + Sat/Sun rows from the agenda (see lib/home-sports-highlight.ts). */
  homeHighlight?: boolean;
}) {
  const isEs = locale === "es";
  const now = agendaBuildNow();
  const today = madridTodayYmd(now);
  const weekendHome = Boolean(homeHighlight && windowOnly && isWeekendSportsDay(now));
  const stripLimit = weekendHome ? HOME_WEEKEND_STRIP_LIMIT : STRIP_LIMIT;
  const weekendRows = weekendHome ? getHomeWeekendSportsFixtures(now) : [];
  let rows: Fixture[] =
    weekendHome
      ? weekendRows
      : maxRows && maxRows > 0
        ? getUpcomingFixtures(today, now).slice(0, maxRows)
        : windowOnly
          ? pruneNeverVisible(getAgendaCandidatesWindow(now), stripLimit, now)
          : getAgendaCandidates(now);
  const visibleSource = weekendHome
    ? weekendRows
    : getUpcomingFixtures(today, now);
  const visibleIds = new Set(
    visibleSource.slice(0, stripLimit).map((f) => f.id),
  );
  if (homeHighlight && windowOnly) {
    for (const id of HOME_STRIP_PIN_IDS) {
      const pin = FIXTURES.find((f) => f.id === id);
      if (pin && isConfirmedFixture(pin) && isNotFinished(pin, now)) {
        visibleIds.add(pin.id);
        if (!rows.some((r) => r.id === pin.id)) {
          rows = [...rows, pin];
        }
      }
    }
    rows = [...rows].sort(
      (a, b) =>
        (fixtureStartMs(a) ?? 0) - (fixtureStartMs(b) ?? 0) ||
        a.id.localeCompare(b.id),
    );
  }

  const title = homeHighlight && windowOnly
    ? homeSportsSectionTitle(locale, now)
    : isEs
      ? "Deportes en directo"
      : "Live sports";
  const empty = isEs
    ? weekendHome
      ? "Premier League, LaLiga, Ligue 1, Serie A, baloncesto y más cuando figuran en la Agenda. Los sábados y domingos abrimos a las 16:00 — en pantalla solo lo que cae después de esa hora."
      : "Retransmitimos grandes eventos deportivos durante la semana — fútbol, Premier League, LaLiga, Ligue 1, Serie A, NBA, rugby, Fórmula 1 y tenis cuando figuran en la Agenda."
    : weekendHome
      ? "Premier League, LaLiga, Ligue 1, Serie A, basketball and more when they are on the agenda. We open at 16:00 on Saturdays and Sundays — on-screen listings are for kickoffs from 16:00 onwards."
      : "We show major live sport throughout the week — football, Premier League, LaLiga, Ligue 1, Serie A, NBA, rugby, Formula 1 and tennis when they are on What’s On.";
  const moreHref = isEs ? "/es/whats-on" : "/whats-on";
  const more = isEs ? "Agenda" : "What's On";
  const cta = isEs ? "Cómo llegar" : "Get directions";

  return (
    <section className="mb-12">
      <div
        className={
          showHeading
            ? "mb-4 flex items-end justify-between gap-4"
            : "mb-4 flex items-end justify-end gap-4"
        }
      >
        {showHeading ? (
          <h2 className="font-serif text-2xl font-bold text-cream sm:text-3xl">
            {title}
          </h2>
        ) : null}
        <Link
          href={moreHref}
          className="shrink-0 text-xs uppercase tracking-[0.18em] text-gold hover:text-cream"
        >
          {more}
        </Link>
      </div>
      <div className="pub-rule mb-6" />
      <div data-fx-root="strip" data-fx-limit={stripLimit}>
        <ul className="flex flex-col gap-7">
          {rows.map((f) => (
            <li
              key={f.id}
              data-fx-key={`strip:strip:${f.id}`}
              data-fx-slot="strip"
              {...fixtureDataAttrs(f)}
              data-fx-off={!visibleIds.has(f.id) ? "" : undefined}
            >
              <FixtureRow
                f={f}
                locale={locale}
                onNow={isOnNow(f, now)}
                hideStatusLabel={weekendHome}
              />
            </li>
          ))}
        </ul>
        <p
          className="text-cream-muted"
          data-fx-empty="strip"
          data-fx-empty-id="strip:strip"
          data-fx-off={visibleIds.size > 0 ? "" : undefined}
        >
          {empty}
        </p>
      </div>
      {!weekendHome ? (
        <>
          <CompetitionLines locale={locale} competition="nfl" windowOnly={windowOnly} />
          <CompetitionLines locale={locale} competition="pl" windowOnly={windowOnly} />
          <CompetitionLines locale={locale} competition="ligue1" windowOnly={windowOnly} />
          <CompetitionLines locale={locale} competition="seriea" windowOnly={windowOnly} />
        </>
      ) : null}
      {showDirections ? (
        <p className="mt-7">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-sm text-gold hover:text-cream"
          >
            {cta} →
          </a>
        </p>
      ) : null}
    </section>
  );
}
