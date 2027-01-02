import {
  agendaBuildNow,
  displayCompetition,
  fixtureDataAttrs,
  fixtureMatchLabel,
  formatFixtureDay,
  addMadridDays,
  getAgendaCandidatesWindow,
  isOnNow,
  isTodaySlot,
  isAgendaListSlot,
  AGENDA_LIST_BUFFER_DAYS,
  isWeekSlot,
  madridTodayYmd,
  isScreeningTbc,
  screenPolicyLine,
  type Fixture,
} from "@/lib/fixtures";
import { MAPS_URL } from "@/lib/venue";
import { Section } from "@/components/Prose";

type Locale = "en" | "es";

const EMPTY = {
  today: {
    en: "Nothing confirmed is still to come today. If you want a specific game, ask at the bar.",
    es: "Hoy no queda nada confirmado por empezar. Si buscas un partido concreto, pregunta en la barra.",
  },
  week: {
    en: "No other confirmed screenings in the next 7 days. Ask at the bar if you want a specific game.",
    es: "No hay más emisiones confirmadas en los próximos 7 días. Pregunta en la barra si buscas un partido concreto.",
  },
} as const;

type RowProps = { f: Fixture; locale: Locale; visible: boolean; onNow: boolean };

export function OnNowBadge({ locale, onNow }: { locale: Locale; onNow: boolean }) {
  const cls = "ml-2 rounded-sm bg-gold px-1.5 py-0.5 text-[10px] font-bold tracking-[0.12em] text-black";
  // components/AgendaClock.tsx shows at most one badge from the real Madrid
  // time (Today before kickoff, On now kickoff→+2h15). The label is CSS
  // generated content (app/globals.css, keyed on the locale value), not text
  // in the HTML: otherwise every pre-shipped row (tomorrow's included) carried
  // the words "On now / En juego" for curl, crawlers, reader mode and
  // no-CSS views, whatever the clock said (bug 4 Nov 2026, Getafe–Brighton).
  return (
    <>
      <span data-fx-soon={locale} data-fx-off="" className={cls} />
      <span data-fx-on={locale} data-fx-off={!onNow ? "" : undefined} className={cls} />
    </>
  );
}

function FixtureDetail({ f, locale, visible, onNow }: RowProps) {
  const isEs = locale === "es";
  const competition = displayCompetition(f.competition);
  return (
    <li
      data-fx-key={`list:today:${f.id}`}
      data-fx-slot="today"
      {...fixtureDataAttrs(f)}
      data-fx-off={!visible ? "" : undefined}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
        {competition}
        {f.kickoffMadrid ? (
          <span className="ml-2 tracking-[0.12em] text-cream-muted">
            · {isScreeningTbc(f) ? (isEs ? "Por confirmar" : "To be confirmed") : isEs ? "Confirmado" : "Confirmed"}
          </span>
        ) : null}
        <OnNowBadge locale={locale} onNow={onNow} />
      </p>
      <p className="mt-1 font-serif text-2xl font-bold text-cream">
        {fixtureMatchLabel(f, locale)}
      </p>
      <p className="mt-2 text-cream-muted">
        {formatFixtureDay(f.date, locale)}
        {f.kickoffMadrid
          ? ` · ${f.kickoffMadrid} ${isEs ? "hora Madrid" : "Madrid"}`
          : null}
      </p>
      {f.kickoffMadrid && !isScreeningTbc(f) && !f.pubEvent ? (
        <p className="mt-2 text-sm text-cream-muted">{screenPolicyLine(locale)}</p>
      ) : null}
      {f.line?.[locale] ? (
        <p className="mt-2 text-sm text-cream">{f.line[locale]}</p>
      ) : null}
      {f.fanLine ? (
        <p lang={f.fanLine.lang} className="mt-1 text-sm text-cream">
          {f.fanLine.text}
        </p>
      ) : null}
      <p className="mt-4">
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-event="directions"
          className="text-sm text-gold hover:text-cream"
        >
          {isEs ? "Cómo llegar →" : "Directions →"}
        </a>
      </p>
    </li>
  );
}

function ComingUpRow({ f, locale, visible }: RowProps) {
  const isEs = locale === "es";
  return (
    <li
      data-fx-key={`list:week:${f.id}`}
      data-fx-slot="week"
      {...(f.id === "2027-01-04-broncos-patriots" ? { "data-fx-publish-from": "2026-12-27" } : {})}
      {...fixtureDataAttrs(f)}
      data-fx-off={!visible ? "" : undefined}
    >
      <strong className="text-cream">{displayCompetition(f.competition)}</strong>
      {f.kickoffMadrid ? (
        <span className="ml-2 text-xs uppercase tracking-[0.14em] text-gold">
          {isScreeningTbc(f) ? (isEs ? "Por confirmar" : "To be confirmed") : isEs ? "Confirmado" : "Confirmed"}
        </span>
      ) : null}
      {" — "}
      {fixtureMatchLabel(f, locale)}
      {" · "}
      {formatFixtureDay(f.date, locale)}
      {f.kickoffMadrid ? ` · ${f.kickoffMadrid}` : null}
      {f.kickoffMadrid && !isScreeningTbc(f) && !f.pubEvent ? (
        <span className="mt-1 block text-sm text-cream-muted">
          {screenPolicyLine(locale)}
        </span>
      ) : null}
      {f.line?.[locale] ? (
        <span className="mt-1 block text-sm text-cream">{f.line[locale]}</span>
      ) : null}
      {f.fanLine ? (
        <span lang={f.fanLine.lang} className="mt-1 block text-sm text-cream">
          {f.fanLine.text}
        </span>
      ) : null}
    </li>
  );
}

/**
 * Today / Next 7 days, EN and ES from the same FIXTURES list and the same rules
 * (lib/fixtures.ts). Static HTML is cut with the build clock in Europe/Madrid;
 * every not-finished row is in the markup (hidden when out of its slot) and
 * AgendaClock re-applies the rules in the browser with the real Madrid time.
 */
export function FixtureList({ locale = "en" }: { locale?: Locale }) {
  const isEs = locale === "es";
  const now = agendaBuildNow();
  const today = madridTodayYmd(now);
  // Lighter HTML (24 Oct 2026): ship only rows the client clock can still
  // show before the next daily rebuild. Next 7 days = 7-day window + 2 days
  // buffer (same rule as the home strip); Today = rows dated up to today + 2.
  const rows = getAgendaCandidatesWindow(now, AGENDA_LIST_BUFFER_DAYS);
  const todayRows = rows.filter((f) => f.date <= addMadridDays(today, 2));
  const todayCount = rows.filter((f) => isTodaySlot(f, today, now)).length;
  const weekCount = rows.filter((f) => isAgendaListSlot(f, today, now)).length;

  const weekTitle = isEs ? "Próximos 7 días" : "Next 7 days";

  return (
    <div data-fx-root="list">
      <Section title={isEs ? "Hoy" : "Today"}>
        <ul className="flex flex-col gap-6">
          {todayRows.map((f) => (
            <FixtureDetail
              key={f.id}
              f={f}
              locale={locale}
              visible={isTodaySlot(f, today, now)}
              onNow={isOnNow(f, now)}
            />
          ))}
        </ul>
        <p
          className="text-cream-muted"
          data-fx-empty="today"
          data-fx-empty-id="list:today"
          data-fx-off={todayCount > 0 ? "" : undefined}
        >
          {EMPTY.today[locale]}
        </p>
      </Section>

      <Section title={weekTitle}>
        <ul className="flex flex-col gap-4">
          {rows.map((f) => (
            <ComingUpRow
              key={f.id}
              f={f}
              locale={locale}
              visible={isAgendaListSlot(f, today, now)}
              onNow={false}
            />
          ))}
        </ul>
        <p
          className="text-cream-muted"
          data-fx-empty="week"
          data-fx-empty-id="list:week"
          data-fx-off={weekCount > 0 ? "" : undefined}
        >
          {EMPTY.week[locale]}
        </p>
      </Section>
    </div>
  );
}
