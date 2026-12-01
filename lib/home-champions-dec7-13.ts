import {
  FIXTURES,
  formatFixtureDay,
  isWithinVenueHours,
  type Fixture,
} from "@/lib/fixtures";

/** Barça–Atlético (LaLiga) hero ends after the match; UCL hero starts same instant. */
export const BARCA_ATLETI_HIDE_MS = Date.parse("2026-12-02T23:30:00+01:00");
export const UCL_HOME_SHOW_FROM_MS = BARCA_ATLETI_HIDE_MS;
/** End of the Sun 7–Sat 13 Dec window (Madrid). */
export const UCL_HOME_HIDE_MS = Date.parse("2026-12-14T00:00:00+01:00");

/** Matchday 6, 8–9 Dec 2026 — UEFA league-phase times (21:00 CET unless noted). */
export const UCL_HOME_MATCH_IDS = [
  "2026-12-09-arsenal-realmadrid",
  "2026-12-09-psv-atleticomadrid",
  "2026-12-08-barcelona-mancity",
  "2026-12-09-liverpool-porto",
] as const;

const COPY = {
  en: {
    headline: "UEFA CHAMPIONS LEAGUE — LIVE NEAR PUERTA DEL SOL",
    sub: "Tuesday 8 and Wednesday 9 December · Matchday 6",
    intro:
      "European nights at O'Connell St, Espoz y Mina 7 — a short walk from Puerta del Sol. These kick-offs are while we're open. First come, first served — no bookings.",
    fcfs: "No reservations. First come, first served.",
    aria: "Champions League matchdays 8 and 9 December 2026 at O'Connell St",
  },
  es: {
    headline: "UEFA CHAMPIONS LEAGUE — EN DIRECTO JUNTO A SOL",
    sub: "Martes 8 y miércoles 9 de diciembre · Jornada 6",
    intro:
      "Noches europeas en O'Connell St, Espoz y Mina 7 — a un paso de Puerta del Sol. Estos partidos caen dentro de nuestro horario. Sin reservas, por orden de llegada.",
    fcfs: "Sin reservas, por orden de llegada.",
    aria: "Champions League 8 y 9 de diciembre de 2026 en O'Connell St",
  },
} as const;

export function homeChampionsLeagueActive(nowMs = Date.now()): boolean {
  return nowMs >= UCL_HOME_SHOW_FROM_MS && nowMs < UCL_HOME_HIDE_MS;
}

function fixtureById(id: string): Fixture | undefined {
  return FIXTURES.find((f) => f.id === id);
}

export function homeChampionsLeagueMatches(): Fixture[] {
  const rows: Fixture[] = [];
  for (const id of UCL_HOME_MATCH_IDS) {
    const f = fixtureById(id);
    if (f && isWithinVenueHours(f)) rows.push(f);
  }
  return rows;
}

export function homeChampionsCopy(locale: "en" | "es") {
  return COPY[locale];
}

export function formatHomeChampionsRow(f: Fixture, locale: "en" | "es"): string {
  const day = formatFixtureDay(f.date, locale);
  const vs = locale === "es" ? "–" : "v";
  return `${day} · ${f.kickoffMadrid} — ${f.homeTeam} ${vs} ${f.awayTeam}`;
}

export const UCL_HOME_GATE_SCRIPT = `(function(){var t=Date.now(),on=t>=${UCL_HOME_SHOW_FROM_MS}&&t<${UCL_HOME_HIDE_MS};var e=document.querySelectorAll("[data-home-ucl-dec7-13='2026-12-09']");for(var i=0;i<e.length;i++){if(on){e[i].style.display="";e[i].removeAttribute("hidden")}else{e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;