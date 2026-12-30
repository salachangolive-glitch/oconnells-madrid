import Link from "next/link";
import {
  agendaBuildNow,
  displayCompetition,
  fixtureDataAttrs,
  fixtureMatchLabel,
  getAgendaCandidates,
  type Fixture,
} from "@/lib/fixtures";
import { MAPS_URL } from "@/lib/venue";

// Weekly agenda published 27 Dec 2026. The early hours of Monday 4 January
// belong to Sunday 3 January's night.
const WEEK_START = "2026-12-30";
const WEEK_END = "2027-01-03";
const OVERNIGHT_FINAL = "2027-01-04-broncos-patriots";
const EXCLUDED = new Set(["NHL", "NBA", "Darts"]);

function dayLabel(date: string, locale: "en" | "es") {
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Madrid",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function HomeWeeklySports({ locale }: { locale: "en" | "es" }) {
  const es = locale === "es";
  const rows = getAgendaCandidates(agendaBuildNow()).filter(
    (f) =>
      !EXCLUDED.has(f.competition) &&
      ((f.date >= WEEK_START && f.date <= WEEK_END) || f.id === OVERNIGHT_FINAL),
  );
  if (!rows.length) return null;

  const days = new Map<string, Fixture[]>();
  for (const f of rows) {
    const list = days.get(f.date) ?? [];
    list.push(f);
    days.set(f.date, list);
  }

  return (
    <section
      id="weekly-live-sports"
      data-fx-root="weekly"
      data-fx-wrap="fixed-week"
      aria-labelledby="weekly-live-sports-title"
      className="mb-12 min-w-0"
    >
      <h2 id="weekly-live-sports-title" className="font-serif text-2xl font-bold uppercase text-cream sm:text-3xl">
        {es ? "Deporte en directo esta semana" : "This week's live sports"}
      </h2>
      <div className="pub-rule my-3" />
      <p className="mb-5 max-w-2xl text-sm text-cream-muted sm:text-base">
        {es
          ? "Del miércoles 30 de diciembre de 2026 al domingo 3 de enero de 2027 (incluida la madrugada del lunes 4 de enero). Fútbol, NFL y baloncesto en directo. Todas las horas son de Madrid. O'Connell St, Calle de Espoz y Mina 7: tu punto de encuentro a menos de un minuto de Sol."
          : "Wednesday 30 December 2026 to Sunday 3 January 2027 (including the early hours of Monday 4 January). Live football, NFL and basketball. All times are Madrid time. O'Connell St, Calle de Espoz y Mina 7: your meeting point less than a minute from Sol."}
      </p>
      <div className="grid gap-4 md:grid-cols-2 md:items-start">
        {[...days.entries()].map(([date, list]) => (
          <div key={date} data-weekly-day={date} className="min-w-0 rounded border border-gold/30 p-4">
            <h3 className="mb-2 font-serif text-lg font-bold text-gold first-letter:uppercase">
              {dayLabel(date, locale)}
            </h3>
            <ul className="divide-y divide-gold/15">
              {list.map((f) => (
                <li
                  key={f.id}
                  data-fx-key={`weekly:fixed-week:${f.id}`}
                  data-fx-slot="fixed-week"
                  data-weekly-fixture={f.id}
                  {...fixtureDataAttrs(f)}
                  className="py-2 text-sm text-cream"
                >
                  <span className="mr-2 inline-block w-11 font-semibold text-gold">{f.kickoffMadrid}</span>
                  <span className="break-words">{fixtureMatchLabel(f, locale)}</span>
                  <span className="block pl-[3.25rem] text-xs text-cream-muted">
                    {es && f.competition === "EuroLeague" ? "Euroliga" : displayCompetition(f.competition)}
                    {" · "}
                    {es ? "En directo" : "Live"}
                    {(f.kickoffMadrid ?? "") < "06:00"
                      ? es ? " · madrugada" : " · early hours"
                      : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <Link href={es ? "/es/whats-on" : "/whats-on"} className="text-gold underline hover:text-cream">
          {es ? "Ver la agenda completa →" : "See the full agenda →"}
        </Link>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" data-event="directions" className="text-gold underline hover:text-cream">
          {es ? "Cómo llegar →" : "Get directions →"}
        </a>
      </div>
    </section>
  );
}
