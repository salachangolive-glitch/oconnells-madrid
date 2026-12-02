/**
 * Ops-editable event list for What's On (user-facing name — never "Fixtures" in UI).
 * Update this file when confirmed matches / events change.
 *
 * Gate (permanent): only list IMPORTANT, confirmed events with BOTH
 *   - date (YYYY-MM-DD, Madrid calendar day)
 *   - kickoffMadrid (HH:mm Europe/Madrid, verified)
 * Plus: emission confirmed for the pub + pub expected open. Empty FIXTURES[] is OK.
 *
 * Competitions when confirmed: football (PL / CL / LaLiga / others), NFL, NBA,
 * rugby, Formula 1, tennis, and other big events with a real Madrid time.
 *
 * Ops cadence (permanent):
 *   - Sunday: publish / refresh the week agenda
 *   - 2–3 days out: reconfirm kickoff + emission
 *   - Matchday: reminder check before doors
 * Do not invent kickoff times; do not leave stale past rows in the list.
 *
 * Single source of truth for EN + ES, Today/Hoy, Next 7 days/Próximos 7 días and
 * the Home/Sports strip. The static HTML is computed at build time (Europe/Madrid)
 * and every row carries data-start / data-end (ISO with Madrid offset); the
 * inline clock in components/AgendaClock.tsx recomputes the same rules in the
 * browser on load and every minute, so finished rows disappear and Today/Hoy
 * rolls over without waiting for the daily rebuild.
 * Finished = kickoff + SPORT_DURATION_MIN for the sport (see table below).
 */

import { HOURS, HOURS_EXCEPTIONS } from "./venue";

export type Fixture = {
  id: string;
  competition: string;
  homeTeam: string;
  awayTeam: string;
  /** ISO date YYYY-MM-DD in Madrid calendar day */
  date: string;
  /**
   * Madrid local time HH:mm — REQUIRED for public display.
   * Rows without kickoffMadrid are treated as unconfirmed and filtered out.
   */
  kickoffMadrid?: string;
  note?: string;
  /**
   * Optional public channel name (DAZN / Movistar LALIGA / ...), never a dial
   * number. Omit while the broadcaster is pending: nothing is shown.
   */
  channel?: string;
  /** Optional short public line under the row, per locale (omit a locale to show nothing there). */
  line?: { en?: string; es?: string };
  /**
   * Optional extra line in the visiting fans' language, shown in EN and ES
   * with its own lang attribute (e.g. { lang: "de", text: "…" }).
   */
  fanLine?: { lang: string; text: string };
  /**
   * Screening not yet confirmed by the owner: badge shows "To be confirmed" /
   * "Por confirmar" and the "On the screens" line is hidden.
   * Do not set this on football (any league) or rugby: owner order 20 Nov 2026
   * 14:42 announces those as broadcast. isScreeningTbc() ignores it for them
   * so a daily rebuild cannot revert the What's On label. NFL, basketball,
   * concerts and other sports stay TBC until confirmed.
   */
  tbc?: boolean;
  /** Optional localized title replacing "home vs away" (pub events). */
  title?: { en: string; es: string };
  /**
   * In-pub event, not a screening: no "On the screens" line, and it stays
   * listed until the venue closes that night (no invented end time shown).
   */
  pubEvent?: boolean;
  /**
   * When false, the kick-off stays on file but the row is not listed as a
   * live screening (What's On, home strip, Event JSON-LD). Use when kick-off
   * is at habitual opening and we must not promise "come at opening / live
   * on our screens" (P1 29 Nov 2026: door closed at Sunday 14:00).
   */
  listAsLiveScreening?: boolean;
};

/**
 * Confirmed screenings.
 * Delta 2026-10-06 ~12:15 Madrid. Radar ligera + verificación emisión ES.
 * Radar Tentative already removed. Non-Radar rows kept ONLY with published
 * Spanish broadcaster (Movistar Plus+ / DAZN / HBO Max Deportes) + source URL;
 * see /workspace/oconnell-agenda-radar-2026-10-06/VERIFICACION-EMISION.md.
 * Removed: URC (no ES channel 26/27), EFL Championship (no ES rights found),
 * NFL Saints–Falcons (past kickoff). Empty awayTeam = race name.
 * Delta 2026-10-07 ~10:20 Madrid: removed past Tue 6 rows; removed Rayo–Athletic
 * (Sat 14:00, doors open 16:00 on Saturdays); added UCL MD2 Wed 14 Oct (Radar
 * Confirmed + UEFA/club times, Movistar Liga de Campeones). LaLiga J8 Fri/Sat
 * reconfirmed on laliga.com. See /workspace/oconnell-agenda-delta-2026-10-07/.
 * Delta 2026-10-08 ~12:10 Madrid (DG order, Radar ligera 8 Oct, all venues have
 * DAZN + Movistar): added Radar-Confirmed Elche–Celta, R. Sociedad–Deportivo,
 * Betis–Osasuna, Racing–Valencia (Sun 11), Levante–Sevilla (Mon 12 holiday),
 * Craiova–Getafe (UECL Thu 15), Getafe–Rayo (Mon 19), Real Madrid–Leipzig
 * (UCL Wed 21), Getafe–Lugano (UECL Thu 22). Channel kept in `note` (not shown).
 * NOT added, venue closed at kickoff (Sat doors 16:00): Rayo–Athletic Sat 10
 * 14:00, Espanyol–Atlético Sat 17 14:00. Rows past the 7-day window stay here
 * and appear when the window reaches them. Radar Tentative not published.
 * See /workspace/oconnell-agenda-radar-2026-10-08/.
 * Delta 2026-10-08 ~12:10 Madrid (DG green light 12:09): owner confirms Premier
 * Sports (UK/IE subscription) in all venues; O'Reilly's checked Planet Rugby.
 * Added URC round 3: Glasgow Warriors–Connacht (Fri 9 20:45), Ulster–Munster
 * (Sat 10 18:30), Leinster–Cardiff (Sat 10 20:45). Venue open (Fri–Sat 16:00).
 * Weekly agenda 2026-10-11 (DG Sunday order, week Mon 12–Sun 18 Oct): channels
 * limited to DAZN / Movistar (M+) / Premier Sports. Added: LaLiga J9 (movistar.es
 * operator calendar dials 54/57 M+ LALIGA, 55/58 DAZN LALIGA + laliga.com), PL MW6
 * Mon + MW7 (premierleague.com times; DAZN all PL matches in Spain), UEL MD2
 * Real Sociedad + Celta (Movistar Plus+ fichas), EuroLeague Real Madrid x2 +
 * Barça (Movistar Plus+ fichas), NFL wk5 MNF + wk6 TNF/London/Sun/SNF (nfl.com /
 * ESPN times, DAZN NFL Game Pass = every game). Overnight NFL rows keep the
 * Madrid calendar day (venue open until 03:00/03:30 the night before).
 * NOT added: Espanyol–Atlético Sat 17 14:00 and Everton–Chelsea Sat 17 13:30
 * (doors 16:00 on Saturdays); no URC (next round 23–24 Oct); no F1 (next 25 Oct);
 * Premiership rugby (no Movistar ficha for 16–18 Oct); UFC (HBO Max, not one of
 * our channels). See /workspace/oconnell-agenda-semana-2026-10-12/.
 * Delta 2026-10-11 ~09:40 Madrid (DG order 09:26, venue-hours rule): a row is
 * published only if it kicks off with the bar open and at least 60 min before
 * closing (lib/venue.ts HOURS; kickoffs before 06:00 belong to the previous
 * night). Removed overnight NFL: Falcons–Ravens Mon 12 02:20, Rams–Bills Tue 13
 * 02:15, Broncos–Seahawks Fri 16 02:15, Packers–Cowboys Mon 19 02:20 (last
 * kickoff 02:00 Sun–Thu nights, 02:30 Fri–Sat nights). isWithinVenueHours()
 * now enforces the same rule at build time for every row.
 * See /workspace/oconnell-agenda-semana-2026-10-12/nfl-cierre/.
 * Delta 2026-10-13 ~10:40 Madrid (routine): window now reaches Tue 20. Reconfirmed
 * UCL MD2 Tue 13/Wed 14 (uefa.com), UEL/UECL Thu 15 (uefa.com), EuroLeague Thu 15
 * / Fri 16 (movistararena.es, movistarplus.es), LaLiga J9 (laliga.com), PL MW7
 * (premierleague.com): no time changes. Added (owner rule 2026-10-13, all sport
 * live): Lyon–Crystal Palace 18:45, Benfica–Celtic and Brighton–Kauno Žalgiris
 * 21:00 (Thu 15); Spurs–Coventry Mon 19 21:00; UCL MD3 Tue 20 21:00 PSG–Barcelona,
 * Stuttgart–Atlético, Liverpool–Villarreal, Man City–AEK. Overnight NFL still
 * excluded by venue-hours rule. See /workspace/oconnell-agenda-delta-2026-10-13/.
 * Delta 2026-10-17 ~08:45 Madrid (Localo request, owner rule: all matches except
 * outside opening hours): window now reaches Sat 24. Added PL MW8 Fri 23 / Sat 24
 * (premierleague.com amendments) and LaLiga J10 Fri 23 / Sat 24 (laliga.com).
 * NOT added, venue closed at kickoff (Sat doors 16:00): Aston Villa–Man City
 * 13:30, Rayo–Elche 14:00. See /workspace/oconnell-localo-req-2026-10-17/.
 * Delta 2026-10-17 ~09:00 Madrid (DG order, Radar /workspace/radar/2026-10-17-j10-copa.md,
 * owner rule: all matches except outside opening hours): added LaLiga J10 Sun 25 /
 * Mon 26 (Clásico Barcelona–Real Madrid Sun 25 21:00 CET, highlighted) and all 56
 * Copa del Rey 1st-round ties Tue 27 – Thu 29 (RFEF times). New `channel` field
 * shown publicly (DAZN / Movistar LALIGA, no dial); Thu 29 20:00/21:00 Copa ties
 * have channel PENDING → none shown. Offsets from Intl (CET +01:00 from 25 Oct).
 * NOT added: Rayo–Elche Sat 24 14:00 (doors 16:00). See
 * /workspace/oconnell-agenda-j10-copa-2026-10-17/.
 * Delta 2026-10-17 ~10:45 Madrid (DG order, owner rule: all broadcasts except
 * venue closed): NFL completed for Sun 18 (Week 6, ET+6) and Sun 25 (Week 7,
 * ET+5: Madrid CET from 03:00 on 25 Oct, US EDT until 1 Nov) from nfl.com +
 * ESPN. Added Sun 18: Bears–Falcons, Titans–Colts, Saints–Giants,
 * Steelers–Buccaneers 19:00; Cardinals–Rams 22:05; Bills–Raiders 22:25. Added
 * Sun 25: Steelers–Saints (Paris) 14:30; seven 18:00 games; Broncos–Cardinals
 * 21:05; Packers–Lions, Rams–Raiders 21:25; Chiefs–Seahawks Mon 26 01:20 (Sun
 * night). NOT added: Cowboys–Packers Mon 19 02:20 (after last kickoff 02:00).
 * No channel (NFL rows never used one), no RedZone row.
 * See /workspace/oconnell-nfl-agenda-2026-10-17/.
 * Delta 2026-10-17 ~10:40 Madrid (DG approval): keep Chiefs–Seahawks Mon 26
 * 01:20. Weekday NFL rule (TNF/MNF): include if kickoff >= 60 min before that
 * night's close. Added MNF Cowboys–Eagles Tue 27 01:15 (Mon night). Excluded:
 * MNF Commanders–49ers Tue 20 02:15 and TNF Patriots–Bears Fri 23 02:15 (45 min
 * before 03:00 close).
 * Delta 2026-10-18 ~09:00 Madrid (DG P1, Radar 2026-10-18-escocia-aficiones.md):
 * Celtic–Celta Thu 22 highlight line (row existed); added Leinster–Munster Sat 24
 * 19:00, Motherwell–Hearts Sun 25 15:00, Rangers–Aberdeen + Munster–Sharks Sat 31
 * 18:30, Hearts–Hibernian Sun 1 16:00, Liverpool–Arsenal Sun 1 17:30, NFL Week 8
 * Sun 1 Nov 19:00/22:05/22:25 (ESPN, ET+6). Not added: Sky-only / no-TV Scottish
 * games; SNF Mon 2 Nov 02:20. See /workspace/oconnell-agenda-escocia-2026-10-18/.
 * Delta 2026-10-18 b: gap fill through Sun 1 Nov from primary sources
 * (match.uefa.com, premierleague.com API, laliga.com J11 graphic, ESPN): +4 UCL,
 * +12 UEL, +12 PL, +8 LaLiga J11 (with channel), TNF Packers–Panthers Fri 30
 * 01:15. Not added (doors closed): Chelsea–Man Utd Sat 31 13:30, Levante–Atlético
 * Sat 31 14:00.
 * Delta 2026-10-21 ~10:35 Madrid (routine every 2 days, window Wed 21 – Wed 28):
 * Levante–Athletic Club Wed 21 REMOVED 2026-10-21 ~12:15 (DG: no Movistar
 * LALIGA at O'Connell tonight). Reconfirmed, no changes: UCL MD3 Wed 21, UEL/UECL Thu 22
 * (match.uefa.com), PL MW8 (premierleague.com API), LaLiga J10 (laliga.com/ESPN),
 * NFL week 7 + NBA rows (ESPN), F1 US GP (formula1.com 15:00 CDT = 21:00 CET),
 * URC, EuroLeague. See /workspace/oconnell-agenda-delta-2026-10-21/.
 * Weekly agenda 2026-10-26 (DG Sunday order 25 Oct, week Mon 26 Oct – Sun 1 Nov,
 * Radar /workspace/radar/agenda-semana-2026-10-26.md): only PARTIDOS VERIFICADOS
 * + own event (Halloween Sat 31 from 19:00, headline; that day's matches are
 * broadcast-only, no highlight lines). Added: EuroLeague Real Madrid–Fenerbahçe
 * Thu 29 20:45, F1 Mexico qualifying Sat 31 22:00 and race Sun 1 21:00;
 * Hortaleza–Sevilla gets Movistar Plus+ + highlight; Sunday 1 Nov highlights
 * (eve of the Monday 2 Nov holiday). REMOVED (Radar NO VERIFICADOS or absent
 * from the verified table): the other 55 Copa del Rey 1st-round ties 27–29 Oct,
 * Rangers–Aberdeen + Munster–Sharks Sat 31, Hearts–Hibernian Sun 1. Not added:
 * Chelsea–Man Utd Sat 13:30 + Levante–Atlético Sat 14:00 (doors 15:00), SNF
 * Mon 2 02:20 (gate), MLB/NHL (channel in Spain not verified, not on our
 * DAZN/Movistar lineup), F1 practice sessions.
 * See /workspace/oconnell-agenda-2026-10-26/.
 * Follow-up 2026-10-25 09:17 (DG, owner rule: all NFL games and every major
 * world event, only date/time need verifying): ADDED MLB World Series G3 Tue 27
 * 01:00 + G4 Wed 28 01:00 (previous night; statsapi.mlb.com) and 38 NHL games
 * of the week inside [open, close − 60] (api-web.nhle.com). No channel named.
 * Not added: World Series G5–G7 (if necessary), NHL starts after the gate.
 * See /workspace/oconnell-agenda-2026-10-26/mlb-nhl/.
 */
export const FIXTURES: Fixture[] = [
  { id: "2026-10-08-madrid-partizan", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "Partizan", date: "2026-10-08", kickoffMadrid: "20:45" },
  { id: "2026-10-09-cowboys-buccaneers", competition: "NFL", homeTeam: "Dallas Cowboys", awayTeam: "Tampa Bay Buccaneers", date: "2026-10-09", kickoffMadrid: "02:15" },
  { id: "2026-10-09-barca-zalgiris", competition: "EuroLeague", homeTeam: "Barcelona", awayTeam: "Žalgiris", date: "2026-10-09", kickoffMadrid: "20:30" },
  { id: "2026-10-09-dortmund-werder", competition: "Bundesliga", homeTeam: "Dortmund", awayTeam: "Werder Bremen", date: "2026-10-09", kickoffMadrid: "20:30" },
  { id: "2026-10-09-lens-lyon", competition: "Ligue 1", homeTeam: "Lens", awayTeam: "Lyon", date: "2026-10-09", kickoffMadrid: "20:45" },
  { id: "2026-10-09-glasgow-connacht", competition: "United Rugby Championship", homeTeam: "Glasgow Warriors", awayTeam: "Connacht", date: "2026-10-09", kickoffMadrid: "20:45", note: "Round 3, Premier Sports" },
  { id: "2026-10-09-malaga-espanyol", competition: "LaLiga", homeTeam: "Málaga", awayTeam: "Espanyol", date: "2026-10-09", kickoffMadrid: "21:00" },
  { id: "2026-10-10-chelsea-bournemouth", competition: "Premier League", homeTeam: "Chelsea", awayTeam: "Bournemouth", date: "2026-10-10", kickoffMadrid: "16:00" },
  { id: "2026-10-10-villa-brentford", competition: "Premier League", homeTeam: "Aston Villa", awayTeam: "Brentford", date: "2026-10-10", kickoffMadrid: "16:00" },
  { id: "2026-10-10-ipswich-fulham", competition: "Premier League", homeTeam: "Ipswich", awayTeam: "Fulham", date: "2026-10-10", kickoffMadrid: "16:00" },
  { id: "2026-10-10-sunderland-brighton", competition: "Premier League", homeTeam: "Sunderland", awayTeam: "Brighton", date: "2026-10-10", kickoffMadrid: "16:00" },
  { id: "2026-10-10-northampton-bath", competition: "Premiership", homeTeam: "Northampton", awayTeam: "Bath", date: "2026-10-10", kickoffMadrid: "16:05" },
  { id: "2026-10-10-alaves-atletico", competition: "LaLiga", homeTeam: "Alavés", awayTeam: "Atlético Madrid", date: "2026-10-10", kickoffMadrid: "16:15" },
  { id: "2026-10-10-inter-parma", competition: "Serie A", homeTeam: "Inter", awayTeam: "Parma", date: "2026-10-10", kickoffMadrid: "18:00" },
  { id: "2026-10-10-barcelona-getafe", competition: "LaLiga", homeTeam: "Barcelona", awayTeam: "Getafe", date: "2026-10-10", kickoffMadrid: "18:30" },
  { id: "2026-10-10-ulster-munster", competition: "United Rugby Championship", homeTeam: "Ulster", awayTeam: "Munster", date: "2026-10-10", kickoffMadrid: "18:30", note: "Round 3, Belfast, Premier Sports" },
  { id: "2026-10-10-psg-lemans", competition: "Ligue 1", homeTeam: "PSG", awayTeam: "Le Mans", date: "2026-10-10", kickoffMadrid: "20:45" },
  { id: "2026-10-10-leinster-cardiff", competition: "United Rugby Championship", homeTeam: "Leinster", awayTeam: "Cardiff", date: "2026-10-10", kickoffMadrid: "20:45", note: "Round 3, Dublin, Premier Sports" },
  { id: "2026-10-10-madrid-villarreal", competition: "LaLiga", homeTeam: "Real Madrid", awayTeam: "Villarreal", date: "2026-10-10", kickoffMadrid: "21:00" },
  { id: "2026-10-11-ufc-allen-duncan", competition: "UFC", homeTeam: "Allen", awayTeam: "Duncan", date: "2026-10-11", kickoffMadrid: "02:00" },
  { id: "2026-10-11-singapore-gp", competition: "Formula 1", homeTeam: "Singapore Grand Prix", awayTeam: "", date: "2026-10-11", kickoffMadrid: "14:00" },
  { id: "2026-10-11-elche-celta", competition: "LaLiga", homeTeam: "Elche", awayTeam: "Celta", date: "2026-10-11", kickoffMadrid: "14:00", note: "Movistar LALIGA" },
  { id: "2026-10-11-sociedad-deportivo", competition: "LaLiga", homeTeam: "Real Sociedad", awayTeam: "RC Deportivo", date: "2026-10-11", kickoffMadrid: "16:15", note: "DAZN" },
  { id: "2026-10-11-liverpool-mancity", competition: "Premier League", homeTeam: "Liverpool", awayTeam: "Manchester City", date: "2026-10-11", kickoffMadrid: "17:30" },
  { id: "2026-10-11-betis-osasuna", competition: "LaLiga", homeTeam: "Real Betis", awayTeam: "Osasuna", date: "2026-10-11", kickoffMadrid: "18:30", note: "Movistar LALIGA" },
  { id: "2026-10-11-packers-bears", competition: "NFL", homeTeam: "Green Bay Packers", awayTeam: "Chicago Bears", date: "2026-10-11", kickoffMadrid: "19:00" },
  { id: "2026-10-11-patriots-raiders", competition: "NFL", homeTeam: "New England Patriots", awayTeam: "Las Vegas Raiders", date: "2026-10-11", kickoffMadrid: "19:00" },
  { id: "2026-10-11-commanders-giants", competition: "NFL", homeTeam: "Washington Commanders", awayTeam: "New York Giants", date: "2026-10-11", kickoffMadrid: "19:00" },
  { id: "2026-10-11-troyes-marseille", competition: "Ligue 1", homeTeam: "Troyes", awayTeam: "Marseille", date: "2026-10-11", kickoffMadrid: "20:45" },
  { id: "2026-10-11-racing-valencia", competition: "LaLiga", homeTeam: "Racing Santander", awayTeam: "Valencia", date: "2026-10-11", kickoffMadrid: "21:00", note: "DAZN" },
  { id: "2026-10-11-seahawks-49ers", competition: "NFL", homeTeam: "Seattle Seahawks", awayTeam: "San Francisco 49ers", date: "2026-10-11", kickoffMadrid: "22:25" },
  { id: "2026-10-12-levante-sevilla", competition: "LaLiga", homeTeam: "Levante", awayTeam: "Sevilla", date: "2026-10-12", kickoffMadrid: "21:00", note: "Movistar LALIGA" },
  { id: "2026-10-12-coventry-newcastle", competition: "Premier League", homeTeam: "Coventry City", awayTeam: "Newcastle", date: "2026-10-12", kickoffMadrid: "21:00", note: "MW6, DAZN" },
  { id: "2026-10-13-milan-madrid", competition: "EuroLeague", homeTeam: "Olimpia Milano", awayTeam: "Real Madrid", date: "2026-10-13", kickoffMadrid: "20:30", note: "Round 5, Movistar Plus+" },
  { id: "2026-10-13-atletico-manutd", competition: "UEFA Champions League", homeTeam: "Atlético Madrid", awayTeam: "Manchester United", date: "2026-10-13", kickoffMadrid: "21:00", note: "League phase MD2, Riyadh Air Metropolitano", line: { en: "Atlético de Madrid v Manchester United – live on our screens.", es: "Atlético de Madrid–Manchester United, en directo en nuestras pantallas." } },
  { id: "2026-10-13-galatasaray-barcelona", competition: "UEFA Champions League", homeTeam: "Galatasaray", awayTeam: "Barcelona", date: "2026-10-13", kickoffMadrid: "21:00", note: "League phase MD2" },
  { id: "2026-10-13-villarreal-napoli", competition: "UEFA Champions League", homeTeam: "Villarreal", awayTeam: "Napoli", date: "2026-10-13", kickoffMadrid: "21:00", note: "League phase MD2" },
  { id: "2026-10-13-arsenal-lille", competition: "UEFA Champions League", homeTeam: "Arsenal", awayTeam: "Lille", date: "2026-10-13", kickoffMadrid: "21:00", note: "League phase MD2" },
  { id: "2026-10-13-inter-brugge", competition: "UEFA Champions League", homeTeam: "Inter", awayTeam: "Club Brugge", date: "2026-10-13", kickoffMadrid: "21:00", note: "League phase MD2" },
  { id: "2026-10-14-lask-liverpool", competition: "UEFA Champions League", homeTeam: "LASK", awayTeam: "Liverpool", date: "2026-10-14", kickoffMadrid: "18:45", note: "League phase MD2" },
  { id: "2026-10-14-roma-madrid", competition: "UEFA Champions League", homeTeam: "Roma", awayTeam: "Real Madrid", date: "2026-10-14", kickoffMadrid: "21:00", note: "League phase MD2, Stadio Olimpico" },
  { id: "2026-10-14-mancity-psg", competition: "UEFA Champions League", homeTeam: "Manchester City", awayTeam: "Paris Saint-Germain", date: "2026-10-14", kickoffMadrid: "21:00", note: "League phase MD2" },
  { id: "2026-10-14-betis-porto", competition: "UEFA Champions League", homeTeam: "Real Betis", awayTeam: "Porto", date: "2026-10-14", kickoffMadrid: "21:00", note: "League phase MD2" },
  { id: "2026-10-14-villa-fenerbahce", competition: "UEFA Champions League", homeTeam: "Aston Villa", awayTeam: "Fenerbahçe", date: "2026-10-14", kickoffMadrid: "21:00", note: "League phase MD2" },
  { id: "2026-10-15-craiova-getafe", competition: "UEFA Conference League", homeTeam: "Universitatea Craiova", awayTeam: "Getafe", date: "2026-10-15", kickoffMadrid: "18:45", note: "League phase MD1, M+ Liga de Campeones" },
  { id: "2026-10-15-usg-sociedad", competition: "UEFA Europa League", homeTeam: "Union Saint-Gilloise", awayTeam: "Real Sociedad", date: "2026-10-15", kickoffMadrid: "18:45", note: "League phase MD2, Movistar Plus+" },
  { id: "2026-10-15-lyon-palace", competition: "UEFA Europa League", homeTeam: "Lyon", awayTeam: "Crystal Palace", date: "2026-10-15", kickoffMadrid: "18:45", note: "League phase MD2; UEFA time (CET); owner rule 2026-10-13: all UEL live" },
  { id: "2026-10-15-celta-juventus", competition: "UEFA Europa League", homeTeam: "Celta", awayTeam: "Juventus", date: "2026-10-15", kickoffMadrid: "21:00", note: "League phase MD2, Balaídos, Movistar Plus+" },
  { id: "2026-10-15-madrid-asvel", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "ASVEL", date: "2026-10-15", kickoffMadrid: "21:00", note: "Round 6, Movistar Plus+" },
  { id: "2026-10-15-benfica-celtic", competition: "UEFA Europa League", homeTeam: "Benfica", awayTeam: "Celtic", date: "2026-10-15", kickoffMadrid: "21:00", note: "League phase MD2; UEFA time (CET); owner rule 2026-10-13: all UEL live" },
  { id: "2026-10-15-brighton-zalgiris", competition: "UEFA Conference League", homeTeam: "Brighton", awayTeam: "Kauno Žalgiris", date: "2026-10-15", kickoffMadrid: "21:00", note: "League phase MD1; UEFA time (CET); owner rule 2026-10-13: all UECL live" },
  { id: "2026-10-16-barcelona-olympiacos", competition: "EuroLeague", homeTeam: "Barcelona", awayTeam: "Olympiacos", date: "2026-10-16", kickoffMadrid: "20:30", note: "Round 6, Movistar Plus+" },
  { id: "2026-10-16-deportivo-levante", competition: "LaLiga", homeTeam: "RC Deportivo", awayTeam: "Levante", date: "2026-10-16", kickoffMadrid: "21:00", note: "J9, M+ LALIGA" },
  { id: "2026-10-17-brentford-liverpool", competition: "Premier League", homeTeam: "Brentford", awayTeam: "Liverpool", date: "2026-10-17", kickoffMadrid: "16:00", note: "MW7, DAZN" },
  { id: "2026-10-17-fulham-hull", competition: "Premier League", homeTeam: "Fulham", awayTeam: "Hull City", date: "2026-10-17", kickoffMadrid: "16:00", note: "MW7, DAZN" },
  { id: "2026-10-17-mancity-ipswich", competition: "Premier League", homeTeam: "Manchester City", awayTeam: "Ipswich", date: "2026-10-17", kickoffMadrid: "16:00", note: "MW7, DAZN" },
  { id: "2026-10-17-villarreal-elche", competition: "LaLiga", homeTeam: "Villarreal", awayTeam: "Elche", date: "2026-10-17", kickoffMadrid: "16:15", note: "J9, DAZN LALIGA" },
  { id: "2026-10-17-betis-barcelona", competition: "LaLiga", homeTeam: "Real Betis", awayTeam: "Barcelona", date: "2026-10-17", kickoffMadrid: "18:30", note: "J9, La Cartuja, DAZN LALIGA" },
  { id: "2026-10-17-newcastle-villa", competition: "Premier League", homeTeam: "Newcastle", awayTeam: "Aston Villa", date: "2026-10-17", kickoffMadrid: "18:30", note: "MW7, DAZN" },
  { id: "2026-10-17-valencia-athletic", competition: "LaLiga", homeTeam: "Valencia", awayTeam: "Athletic Club", date: "2026-10-17", kickoffMadrid: "21:00", note: "J9, Movistar Plus+ / M+ LALIGA" },
  { id: "2026-10-18-osasuna-racing", competition: "LaLiga", homeTeam: "Osasuna", awayTeam: "Racing Santander", date: "2026-10-18", kickoffMadrid: "14:00", note: "J9, M+ LALIGA (Sun doors 14:00)" },
  { id: "2026-10-18-bournemouth-sunderland", competition: "Premier League", homeTeam: "Bournemouth", awayTeam: "Sunderland", date: "2026-10-18", kickoffMadrid: "15:00", note: "MW7, DAZN" },
  { id: "2026-10-18-brighton-palace", competition: "Premier League", homeTeam: "Brighton", awayTeam: "Crystal Palace", date: "2026-10-18", kickoffMadrid: "15:00", note: "MW7, DAZN" },
  { id: "2026-10-18-leeds-manutd", competition: "Premier League", homeTeam: "Leeds", awayTeam: "Manchester United", date: "2026-10-18", kickoffMadrid: "15:00", note: "MW7, DAZN" },
  { id: "2026-10-18-texans-jaguars", competition: "NFL", homeTeam: "Jacksonville Jaguars", awayTeam: "Houston Texans", date: "2026-10-18", kickoffMadrid: "15:30", note: "Week 6, London (Wembley), DAZN NFL Game Pass", line: { en: "NFL in London: Wembley, early Sunday afternoon in Madrid.", es: "NFL en Londres: desde Wembley, a primera hora de la tarde del domingo." } },
  { id: "2026-10-18-celta-alaves", competition: "LaLiga", homeTeam: "Celta", awayTeam: "Alavés", date: "2026-10-18", kickoffMadrid: "16:15", note: "J9, DAZN LALIGA" },
  { id: "2026-10-18-forest-arsenal", competition: "Premier League", homeTeam: "Nottingham Forest", awayTeam: "Arsenal", date: "2026-10-18", kickoffMadrid: "17:30", note: "MW7, DAZN" },
  { id: "2026-10-18-malaga-sociedad", competition: "LaLiga", homeTeam: "Málaga", awayTeam: "Real Sociedad", date: "2026-10-18", kickoffMadrid: "18:30", note: "J9, M+ LALIGA" },
  { id: "2026-10-18-eagles-panthers", competition: "NFL", homeTeam: "Philadelphia Eagles", awayTeam: "Carolina Panthers", date: "2026-10-18", kickoffMadrid: "19:00", note: "Week 6, DAZN NFL Game Pass" },
  { id: "2026-10-18-patriots-jets", competition: "NFL", homeTeam: "New England Patriots", awayTeam: "New York Jets", date: "2026-10-18", kickoffMadrid: "19:00", note: "Week 6, DAZN NFL Game Pass" },
  { id: "2026-10-18-browns-ravens", competition: "NFL", homeTeam: "Cleveland Browns", awayTeam: "Baltimore Ravens", date: "2026-10-18", kickoffMadrid: "19:00", note: "Week 6, DAZN NFL Game Pass" },
  { id: "2026-10-18-falcons-bears", competition: "NFL", homeTeam: "Atlanta Falcons", awayTeam: "Chicago Bears", date: "2026-10-18", kickoffMadrid: "19:00", note: "Week 6, nfl.com + ESPN (ET+6 CEST), DAZN NFL Game Pass" },
  { id: "2026-10-18-colts-titans", competition: "NFL", homeTeam: "Indianapolis Colts", awayTeam: "Tennessee Titans", date: "2026-10-18", kickoffMadrid: "19:00", note: "Week 6, nfl.com + ESPN (ET+6 CEST), DAZN NFL Game Pass" },
  { id: "2026-10-18-giants-saints", competition: "NFL", homeTeam: "New York Giants", awayTeam: "New Orleans Saints", date: "2026-10-18", kickoffMadrid: "19:00", note: "Week 6, nfl.com + ESPN (ET+6 CEST), DAZN NFL Game Pass" },
  { id: "2026-10-18-buccaneers-steelers", competition: "NFL", homeTeam: "Tampa Bay Buccaneers", awayTeam: "Pittsburgh Steelers", date: "2026-10-18", kickoffMadrid: "19:00", note: "Week 6, nfl.com + ESPN (ET+6 CEST), DAZN NFL Game Pass" },
  { id: "2026-10-18-madrid-sevilla", competition: "LaLiga", homeTeam: "Real Madrid", awayTeam: "Sevilla", date: "2026-10-18", kickoffMadrid: "21:00", note: "J9, Bernabéu, Movistar Plus+ / M+ LALIGA" },
  { id: "2026-10-18-rams-cardinals", competition: "NFL", homeTeam: "Los Angeles Rams", awayTeam: "Arizona Cardinals", date: "2026-10-18", kickoffMadrid: "22:05", note: "Week 6, nfl.com + ESPN (ET+6 CEST), DAZN NFL Game Pass" },
  { id: "2026-10-18-chiefs-chargers", competition: "NFL", homeTeam: "Kansas City Chiefs", awayTeam: "Los Angeles Chargers", date: "2026-10-18", kickoffMadrid: "22:25", note: "Week 6, DAZN NFL Game Pass" },
  { id: "2026-10-18-raiders-bills", competition: "NFL", homeTeam: "Las Vegas Raiders", awayTeam: "Buffalo Bills", date: "2026-10-18", kickoffMadrid: "22:25", note: "Week 6, nfl.com + ESPN (ET+6 CEST), DAZN NFL Game Pass" },
  { id: "2026-10-19-getafe-rayo", competition: "LaLiga", homeTeam: "Getafe", awayTeam: "Rayo Vallecano", date: "2026-10-19", kickoffMadrid: "21:00", note: "J9; laliga.com API reconfirmed 2026-10-18; DAZN LALIGA", channel: "DAZN" },
  { id: "2026-10-19-spurs-coventry", competition: "Premier League", homeTeam: "Tottenham Hotspur", awayTeam: "Coventry City", date: "2026-10-19", kickoffMadrid: "21:00", note: "MW7 Mon; premierleague.com 20:00 UK = 21:00 Madrid; DAZN" },
  { id: "2026-10-20-psg-barcelona", competition: "UEFA Champions League", homeTeam: "Paris Saint-Germain", awayTeam: "Barcelona", date: "2026-10-20", kickoffMadrid: "21:00", note: "League phase MD3; UEFA time (CET); owner rule 2026-10-13: all UCL live" },
  { id: "2026-10-20-stuttgart-atletico", competition: "UEFA Champions League", homeTeam: "Stuttgart", awayTeam: "Atlético Madrid", date: "2026-10-20", kickoffMadrid: "21:00", note: "League phase MD3; UEFA time (CET); owner rule 2026-10-13: all UCL live" },
  { id: "2026-10-20-liverpool-villarreal", competition: "UEFA Champions League", homeTeam: "Liverpool", awayTeam: "Villarreal", date: "2026-10-20", kickoffMadrid: "21:00", note: "League phase MD3; UEFA time (CET); owner rule 2026-10-13: all UCL live" },
  { id: "2026-10-20-mancity-aek", competition: "UEFA Champions League", homeTeam: "Manchester City", awayTeam: "AEK Athens", date: "2026-10-20", kickoffMadrid: "21:00", note: "League phase MD3; UEFA time (CET); owner rule 2026-10-13: all UCL live" },
  { id: "2026-10-21-madrid-leipzig", competition: "UEFA Champions League", homeTeam: "Real Madrid", awayTeam: "RB Leipzig", date: "2026-10-21", kickoffMadrid: "21:00", note: "League phase MD3, Bernabéu; uefa.com league-phase fixtures 21:00 CET (reverified 2026-10-20 owner order)", line: { en: "Leipzig fans in Madrid: O'Connell St is an Irish pub near Sol to meet up before the game.", es: "Aficionados del Leipzig en Madrid: O'Connell St es un pub en Sol para quedar antes del partido." } },
  { id: "2026-10-22-getafe-lugano", competition: "UEFA Conference League", homeTeam: "Getafe", awayTeam: "Lugano", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2, M+ Liga de Campeones" },
  { id: "2026-10-23-alaves-malaga", competition: "LaLiga", homeTeam: "Alavés", awayTeam: "Málaga", date: "2026-10-23", kickoffMadrid: "21:00", note: "J10; laliga.com + mundodeportivo.com 21/09 horarios J10", channel: "DAZN" },
  { id: "2026-10-23-ipswich-forest", competition: "Premier League", homeTeam: "Ipswich", awayTeam: "Nottingham Forest", date: "2026-10-23", kickoffMadrid: "21:00", note: "MW8 Fri; premierleague.com amendments 20:00 BST = 21:00 Madrid; DAZN" },
  { id: "2026-10-24-arsenal-everton", competition: "Premier League", homeTeam: "Arsenal", awayTeam: "Everton", date: "2026-10-24", kickoffMadrid: "16:00", note: "MW8; premierleague.com 15:00 BST; DAZN" },
  { id: "2026-10-24-coventry-fulham", competition: "Premier League", homeTeam: "Coventry City", awayTeam: "Fulham", date: "2026-10-24", kickoffMadrid: "16:00", note: "MW8; premierleague.com 15:00 BST; DAZN" },
  { id: "2026-10-24-racing-espanyol", competition: "LaLiga", homeTeam: "Racing Santander", awayTeam: "Espanyol", date: "2026-10-24", kickoffMadrid: "16:15", note: "J10; laliga.com horarios J10", channel: "DAZN" },
  { id: "2026-10-24-valencia-villarreal", competition: "LaLiga", homeTeam: "Valencia", awayTeam: "Villarreal", date: "2026-10-24", kickoffMadrid: "18:30", note: "J10; laliga.com horarios J10", channel: "Movistar LALIGA" },
  { id: "2026-10-24-chelsea-spurs", competition: "Premier League", homeTeam: "Chelsea", awayTeam: "Tottenham Hotspur", date: "2026-10-24", kickoffMadrid: "18:30", note: "MW8; premierleague.com 17:30 BST; DAZN" },
  { id: "2026-10-24-atletico-deportivo", competition: "LaLiga", homeTeam: "Atlético Madrid", awayTeam: "RC Deportivo", date: "2026-10-24", kickoffMadrid: "21:00", note: "J10, Riyadh Air Metropolitano; laliga.com horarios J10", channel: "Movistar LALIGA", line: { en: "Atlético v Deportivo on Saturday night: an Irish pub near Sol to meet up before the game. Come early.", es: "Atlético–Deportivo el sábado noche: un pub en Sol para quedar antes del partido. Ven con tiempo." } },
  { id: "2026-10-25-athleticclub-getafe", competition: "LaLiga", homeTeam: "Athletic Club", awayTeam: "Getafe", date: "2026-10-25", kickoffMadrid: "14:00", note: "J10; laliga.com horarios J10 (Radar 2026-10-17); Sun doors 14:00; CET", channel: "DAZN" },
  { id: "2026-10-25-saints-steelers", competition: "NFL", homeTeam: "New Orleans Saints", awayTeam: "Pittsburgh Steelers", date: "2026-10-25", kickoffMadrid: "14:30", note: "Week 7, Paris (Stade de France), nfl.com + ESPN 9:30 ET = 14:30 CET, DAZN NFL Game Pass", line: { en: "NFL in Paris: Stade de France, early Sunday afternoon in Madrid.", es: "NFL en París: desde el Stade de France, a primera hora de la tarde del domingo." } },
  { id: "2026-10-25-celta-realbetis", competition: "LaLiga", homeTeam: "Celta", awayTeam: "Real Betis", date: "2026-10-25", kickoffMadrid: "16:15", note: "J10; laliga.com horarios J10 (Radar 2026-10-17); CET", channel: "DAZN" },
  { id: "2026-10-25-falcons-49ers", competition: "NFL", homeTeam: "Atlanta Falcons", awayTeam: "San Francisco 49ers", date: "2026-10-25", kickoffMadrid: "18:00", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-ravens-bengals", competition: "NFL", homeTeam: "Baltimore Ravens", awayTeam: "Cincinnati Bengals", date: "2026-10-25", kickoffMadrid: "18:00", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-panthers-buccaneers", competition: "NFL", homeTeam: "Carolina Panthers", awayTeam: "Tampa Bay Buccaneers", date: "2026-10-25", kickoffMadrid: "18:00", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-texans-giants", competition: "NFL", homeTeam: "Houston Texans", awayTeam: "New York Giants", date: "2026-10-25", kickoffMadrid: "18:00", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-vikings-colts", competition: "NFL", homeTeam: "Minnesota Vikings", awayTeam: "Indianapolis Colts", date: "2026-10-25", kickoffMadrid: "18:00", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-jets-dolphins", competition: "NFL", homeTeam: "New York Jets", awayTeam: "Miami Dolphins", date: "2026-10-25", kickoffMadrid: "18:00", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-titans-browns", competition: "NFL", homeTeam: "Tennessee Titans", awayTeam: "Cleveland Browns", date: "2026-10-25", kickoffMadrid: "18:00", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-realsociedad-levante", competition: "LaLiga", homeTeam: "Real Sociedad", awayTeam: "Levante", date: "2026-10-25", kickoffMadrid: "18:30", note: "J10; laliga.com horarios J10 (Radar 2026-10-17); CET", channel: "Movistar LALIGA" },
  { id: "2026-10-25-barcelona-realmadrid", competition: "LaLiga", homeTeam: "Barcelona", awayTeam: "Real Madrid", date: "2026-10-25", kickoffMadrid: "21:00", note: "J10; laliga.com horarios J10 (Radar 2026-10-17); El Clásico; CET (clocks go back 25 Oct 03:00)", channel: "DAZN", line: { en: "El Clásico on the big screens: an Irish pub near Sol to meet up before the game. It fills up: come early.", es: "El Clásico en las pantallas grandes: un pub en Sol para quedar antes del partido. Se llena: ven con tiempo." } },
  { id: "2026-10-25-cardinals-broncos", competition: "NFL", homeTeam: "Arizona Cardinals", awayTeam: "Denver Broncos", date: "2026-10-25", kickoffMadrid: "21:05", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-lions-packers", competition: "NFL", homeTeam: "Detroit Lions", awayTeam: "Green Bay Packers", date: "2026-10-25", kickoffMadrid: "21:25", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-25-raiders-rams", competition: "NFL", homeTeam: "Las Vegas Raiders", awayTeam: "Los Angeles Rams", date: "2026-10-25", kickoffMadrid: "21:25", note: "Week 7, nfl.com + ESPN (ET+5: Madrid on CET from 25 Oct, US on EDT), DAZN NFL Game Pass" },
  { id: "2026-10-26-seahawks-chiefs", competition: "NFL", homeTeam: "Seattle Seahawks", awayTeam: "Kansas City Chiefs", date: "2026-10-26", kickoffMadrid: "01:20", note: "Week 7 SNF, Sun 25 night (8:20 PM ET = 01:20 CET Mon); within venue hours (Sun close 03:00, last kickoff 02:00); nfl.com + ESPN, DAZN NFL Game Pass" },
  { id: "2026-10-26-sevilla-osasuna", competition: "LaLiga", homeTeam: "Sevilla", awayTeam: "Osasuna", date: "2026-10-26", kickoffMadrid: "21:00", note: "J10; laliga.com horarios J10 (Radar 2026-10-17); CET", channel: "Movistar LALIGA" },
  { id: "2026-10-27-eagles-cowboys", competition: "NFL", homeTeam: "Philadelphia Eagles", awayTeam: "Dallas Cowboys", date: "2026-10-27", kickoffMadrid: "01:15", note: "Week 7 MNF, Mon 26 night (8:15 PM ET = 01:15 CET Tue); weekday NFL rule: kickoff >= 60 min before close (Mon close 03:00); nfl.com + ESPN, DAZN NFL Game Pass" },
  { id: "2026-10-29-sportinghortaleza-sevilla", competition: "Copa del Rey", homeTeam: "Sporting Hortaleza", awayTeam: "Sevilla", date: "2026-10-29", kickoffMadrid: "21:00", note: "1st round, El Val (Alcalá de Henares); Radar 2026-10-26 VERIFICADO #16, movistarplus.es ficha id 4414084", channel: "Movistar Plus+", line: { en: "Copa del Rey in the Madrid region: Sporting Hortaleza v Sevilla, live near Sol.", es: "Copa del Rey con equipo madrileño: Sporting Hortaleza–Sevilla, en directo cerca de Sol." } },
  { id: "2026-11-08-falcons-bengals", competition: "NFL", homeTeam: "Atlanta Falcons", awayTeam: "Cincinnati Bengals", date: "2026-11-08", kickoffMadrid: "15:30", note: "NFL Madrid Game, Bernabéu (REG 9, nfl.com bengals-at-falcons-2026-reg-9). Away@Home: Bengals at Falcons. Channel ES verified: DAZN and Cuatro only (do not name other operators). Live at O'Connell confirmed by owner 2026-10-13 07:12.", channel: "DAZN · Cuatro", title: { en: "Bengals at Falcons", es: "Bengals–Falcons" }, line: { en: "The NFL Madrid Game, live near Sol. An Irish pub near Sol to meet up before the game.", es: "El partido de la NFL en Madrid, en directo junto a Sol. Un pub en Sol para quedar antes del partido." } },
  { id: "2026-11-08-panthers-broncos", competition: "NFL", homeTeam: "Carolina Panthers", awayTeam: "Denver Broncos", date: "2026-11-08", kickoffMadrid: "19:00", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-colts-cowboys", competition: "NFL", homeTeam: "Indianapolis Colts", awayTeam: "Dallas Cowboys", date: "2026-11-08", kickoffMadrid: "19:00", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-chiefs-jets", competition: "NFL", homeTeam: "Kansas City Chiefs", awayTeam: "New York Jets", date: "2026-11-08", kickoffMadrid: "19:00", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-dolphins-lions", competition: "NFL", homeTeam: "Miami Dolphins", awayTeam: "Detroit Lions", date: "2026-11-08", kickoffMadrid: "19:00", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-saints-browns", competition: "NFL", homeTeam: "New Orleans Saints", awayTeam: "Cleveland Browns", date: "2026-11-08", kickoffMadrid: "19:00", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-eagles-giants", competition: "NFL", homeTeam: "Philadelphia Eagles", awayTeam: "New York Giants", date: "2026-11-08", kickoffMadrid: "19:00", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-commanders-rams", competition: "NFL", homeTeam: "Washington Commanders", awayTeam: "Los Angeles Rams", date: "2026-11-08", kickoffMadrid: "19:00", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-chargers-texans", competition: "NFL", homeTeam: "Los Angeles Chargers", awayTeam: "Houston Texans", date: "2026-11-08", kickoffMadrid: "22:05", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-49ers-raiders", competition: "NFL", homeTeam: "San Francisco 49ers", awayTeam: "Las Vegas Raiders", date: "2026-11-08", kickoffMadrid: "22:25", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-patriots-packers", competition: "NFL", homeTeam: "New England Patriots", awayTeam: "Green Bay Packers", date: "2026-11-08", kickoffMadrid: "22:25", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-08-seahawks-cardinals", competition: "NFL", homeTeam: "Seattle Seahawks", awayTeam: "Arizona Cardinals", date: "2026-11-08", kickoffMadrid: "22:25", note: "REG 9; nfl.com schedules (Radar 2026-11-06). Matchup verified; ES channel pending — do not invent." },
  { id: "2026-11-03-atletico-bayern", competition: "UEFA Champions League", homeTeam: "Atlético Madrid", awayTeam: "Bayern Munich", date: "2026-11-03", kickoffMadrid: "21:00", note: "League phase MD4, Riyadh Air Metropolitano; time per atleticodemadrid.com + match.uefa.com/v5 comp 1 id 2049608 (2026-11-03T20:00Z = 21:00 CET, reverified 2026-10-20); owner rule 2026-10-13: all UCL live", line: { en: "Bayern fans in Madrid: an Irish pub near Sol to meet up before the match at the Metropolitano.", es: "Aficionados del Bayern en Madrid: un pub en Sol para quedar antes del partido en el Metropolitano." }, fanLine: { lang: "de", text: "Bayern-Fans in Madrid: O'Connell St ist ein Irish Pub nahe Sol, um sich vor dem Spiel im Metropolitano zu treffen." } },
  { id: "2026-11-05-getafe-brighton", competition: "UEFA Conference League", homeTeam: "Getafe", awayTeam: "Brighton", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD3, Coliseum; time per getafecf.com; owner rule 2026-10-13: all sport live", line: { en: "Brighton in Madrid: Conference League night, live near Sol.", es: "El Brighton visita al Getafe: noche de Conference, en directo junto a Sol." } },
  { id: "2026-11-12-madrid-crvenazvezda", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "Crvena Zvezda", date: "2026-11-12", kickoffMadrid: "21:00", note: "R11, Movistar Arena; api-live.euroleague.net E2026 20:00Z = 21:00 CET + Radar file verified EuroLeague; Movistar Plus+", channel: "Movistar Plus+", line: { en: "EuroLeague basketball: Crvena Zvezda in Madrid, live near Sol.", es: "Baloncesto, Euroliga: el Crvena Zvezda visita al Real Madrid, en directo junto a Sol." } },
  { id: "2026-11-13-panathinaikos-barcelona", competition: "EuroLeague", homeTeam: "Panathinaikos", awayTeam: "FC Barcelona", date: "2026-11-13", kickoffMadrid: "20:15", note: "Radar file, verified EuroLeague; 20:15 CET; Fri doors 16:00; channel not named", line: { en: "EuroLeague basketball: Panathinaikos v FC Barcelona, live near Sol.", es: "Baloncesto, Euroliga: Panathinaikos–FC Barcelona, en directo junto a Sol." } },
  { id: "2026-10-14-feyenoord-como", competition: "UEFA Champions League", homeTeam: "Feyenoord", awayTeam: "Como", date: "2026-10-14", kickoffMadrid: "18:45", note: "League phase MD2, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-15-torreense-sunderland", competition: "UEFA Europa League", homeTeam: "Torreense", awayTeam: "Sunderland", date: "2026-10-15", kickoffMadrid: "18:45", note: "League phase MD2, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-15-bournemouth-sturm", competition: "UEFA Europa League", homeTeam: "Bournemouth", awayTeam: "Sturm Graz", date: "2026-10-15", kickoffMadrid: "21:00", note: "League phase MD2, Movistar Liga de Campeones; time corrected 2026-10-15 per sksturm.at (21:00 CEST) + BBC (20:00 UK)" },
  { id: "2026-10-15-marseille-olympiacos", competition: "UEFA Europa League", homeTeam: "Marseille", awayTeam: "Olympiacos", date: "2026-10-15", kickoffMadrid: "21:00", note: "League phase MD2, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-20-fenerbahce-slavia", competition: "UEFA Champions League", homeTeam: "Fenerbahçe", awayTeam: "Slavia Prague", date: "2026-10-20", kickoffMadrid: "18:45", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-20-sabah-dortmund", competition: "UEFA Champions League", homeTeam: "Sabah", awayTeam: "Borussia Dortmund", date: "2026-10-20", kickoffMadrid: "18:45", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-20-napoli-bodo", competition: "UEFA Champions League", homeTeam: "Napoli", awayTeam: "Bodø/Glimt", date: "2026-10-20", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-21-como-manutd", competition: "UEFA Champions League", homeTeam: "Como", awayTeam: "Manchester United", date: "2026-10-21", kickoffMadrid: "18:45", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-21-lille-galatasaray", competition: "UEFA Champions League", homeTeam: "Lille", awayTeam: "Galatasaray", date: "2026-10-21", kickoffMadrid: "18:45", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-21-bayern-arsenal", competition: "UEFA Champions League", homeTeam: "Bayern Munich", awayTeam: "Arsenal", date: "2026-10-21", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-21-villa-viking", competition: "UEFA Champions League", homeTeam: "Aston Villa", awayTeam: "Viking", date: "2026-10-21", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-21-betis-feyenoord", competition: "UEFA Champions League", homeTeam: "Real Betis", awayTeam: "Feyenoord", date: "2026-10-21", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-21-inter-shakhtar", competition: "UEFA Champions League", homeTeam: "Inter", awayTeam: "Shakhtar Donetsk", date: "2026-10-21", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-22-lech-sunderland", competition: "UEFA Europa League", homeTeam: "Lech Poznań", awayTeam: "Sunderland", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-22-juventus-rennes", competition: "UEFA Europa League", homeTeam: "Juventus", awayTeam: "Rennes", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-22-celtic-celta", competition: "UEFA Europa League", homeTeam: "Celtic", awayTeam: "Celta", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3, Celtic Park; match.uefa.com 19:00Z = 21:00 CEST (reverified 2026-10-18); Movistar Liga de Campeones; DG P1 highlight (Radar 2026-10-18 Escocia)", line: { en: "Celtic v Celta: Celtic and Celta fans, an Irish pub near Sol to meet up before the match. Come early.", es: "Celtic–Celta: aficionados del Celtic y del Celta, un pub en Sol para quedar antes del partido. Ven con tiempo." } },
  { id: "2026-10-22-lillestrom-sociedad", competition: "UEFA Europa League", homeTeam: "Lillestrøm", awayTeam: "Real Sociedad", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-22-bournemouth-milan", competition: "UEFA Europa League", homeTeam: "Bournemouth", awayTeam: "Milan", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  { id: "2026-10-22-besiktas-palace", competition: "UEFA Europa League", homeTeam: "Beşiktaş", awayTeam: "Crystal Palace", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3, Movistar Liga de Campeones (Radar 2026-10-13, movistar.es guide)" },
  // Delta 2026-10-18 (DG P1, Radar /workspace/radar/2026-10-18-escocia-aficiones.md): Scottish football with UK broadcaster
  // Premier Sports, URC, PL MW9 Sun, NFL Week 8 Sun 1 Nov (US back on EST: ET+6). No channel shown.
  { id: "2026-10-24-leinster-munster", competition: "United Rugby Championship", homeTeam: "Leinster", awayTeam: "Munster", date: "2026-10-24", kickoffMadrid: "19:00", note: "Round 4, Aviva Stadium; avivastadium.ie + RTÉ 18:00 IST = 19:00 CEST; Premier Sports" },
  { id: "2026-10-25-motherwell-hearts", competition: "Scottish Premiership", homeTeam: "Motherwell", awayTeam: "Hearts", date: "2026-10-25", kickoffMadrid: "15:00", note: "Fir Park; spfl.co.uk fixtures + SPFL TV selections + heartsfc.co.uk: 14:00 GMT = 15:00 CET; UK TV Premier Sports" },
  { id: "2026-10-31-halloween-party", competition: "Halloween", homeTeam: "Halloween party", awayTeam: "", date: "2026-10-31", kickoffMadrid: "19:00", pubEvent: true, title: { en: "Halloween party", es: "Fiesta de Halloween" }, note: "Owner order via DG 2026-10-23 09:42: Halloween party at O'Connell St from 19:00, costumes, decorations and music. Only these data.", line: { en: "From 19:00: costumes, decorations and music.", es: "Desde las 19:00: disfraces, decoración y música." } },
  { id: "2026-11-01-liverpool-arsenal", competition: "Premier League", homeTeam: "Liverpool", awayTeam: "Arsenal", date: "2026-11-01", kickoffMadrid: "17:30", note: "MW9; premierleague.com API 16:30 GMT = 17:30 CET; DAZN; Radar 2026-10-26 VERIFICADO #34", line: { en: "Liverpool v Arsenal on Sunday, with Monday a holiday in Madrid.", es: "Liverpool–Arsenal en domingo, con el lunes festivo en Madrid." } },
  { id: "2026-11-01-bills-ravens", competition: "NFL", homeTeam: "Buffalo Bills", awayTeam: "Baltimore Ravens", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-bengals-titans", competition: "NFL", homeTeam: "Cincinnati Bengals", awayTeam: "Tennessee Titans", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-cowboys-cardinals", competition: "NFL", homeTeam: "Dallas Cowboys", awayTeam: "Arizona Cardinals", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-lions-vikings", competition: "NFL", homeTeam: "Detroit Lions", awayTeam: "Minnesota Vikings", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-jets-raiders", competition: "NFL", homeTeam: "New York Jets", awayTeam: "Las Vegas Raiders", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-steelers-browns", competition: "NFL", homeTeam: "Pittsburgh Steelers", awayTeam: "Cleveland Browns", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-buccaneers-falcons", competition: "NFL", homeTeam: "Tampa Bay Buccaneers", awayTeam: "Atlanta Falcons", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-jaguars-colts", competition: "NFL", homeTeam: "Jacksonville Jaguars", awayTeam: "Indianapolis Colts", date: "2026-11-01", kickoffMadrid: "19:00", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 1:00 PM EST = 19:00 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-rams-chargers", competition: "NFL", homeTeam: "Los Angeles Rams", awayTeam: "Los Angeles Chargers", date: "2026-11-01", kickoffMadrid: "22:05", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 4:05 PM EST = 22:05 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-broncos-chiefs", competition: "NFL", homeTeam: "Denver Broncos", awayTeam: "Kansas City Chiefs", date: "2026-11-01", kickoffMadrid: "22:25", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 4:25 PM EST = 22:25 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  { id: "2026-11-01-dolphins-patriots", competition: "NFL", homeTeam: "Miami Dolphins", awayTeam: "New England Patriots", date: "2026-11-01", kickoffMadrid: "22:25", note: "Week 8; Confirmed for O'Connell 2026-10-21 (DG); ESPN schedule API 4:25 PM EST = 22:25 CET (ET+6, US on EST from 1 Nov); DAZN NFL Game Pass" },
  // NOT added: SNF Commanders–Eagles Mon 2 Nov 02:20 (after last kickoff 02:00, Sun close 03:00).
  // Delta 2026-10-18 b (gap fill): missing UCL/UEL MD3, PL MW8 Sun 25 + MW9 Sat 31, LaLiga J11, TNF Week 8.
  // NOT added (doors closed): PL Chelsea–Man Utd Sat 31 13:30; LaLiga Levante–Atlético Sat 31 14:00.
  { id: "2026-10-20-roma-slovan", competition: "UEFA Champions League", homeTeam: "Roma", awayTeam: "Slovan Bratislava", date: "2026-10-20", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Liga de Campeones; owner rule: all UCL live" },
  { id: "2026-10-20-porto-psv", competition: "UEFA Champions League", homeTeam: "Porto", awayTeam: "PSV", date: "2026-10-20", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Liga de Campeones; owner rule: all UCL live" },
  { id: "2026-10-21-sporting-lask", competition: "UEFA Champions League", homeTeam: "Sporting CP", awayTeam: "LASK", date: "2026-10-21", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Liga de Campeones; owner rule: all UCL live" },
  { id: "2026-10-21-brugge-lens", competition: "UEFA Champions League", homeTeam: "Club Brugge", awayTeam: "Lens", date: "2026-10-21", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Liga de Campeones; owner rule: all UCL live" },
  { id: "2026-10-22-ferencvaros-torreense", competition: "UEFA Europa League", homeTeam: "Ferencváros", awayTeam: "Torreense", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-usg-beersheva", competition: "UEFA Europa League", homeTeam: "Union Saint-Gilloise", awayTeam: "Hapoel Beer-Sheva", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-dinamo-nec", competition: "UEFA Europa League", homeTeam: "Dinamo Zagreb", awayTeam: "NEC Nijmegen", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-sturm-marseille", competition: "UEFA Europa League", homeTeam: "Sturm Graz", awayTeam: "Marseille", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-ofi-leverkusen", competition: "UEFA Europa League", homeTeam: "OFI Crete", awayTeam: "Bayer Leverkusen", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-ararat-az", competition: "UEFA Europa League", homeTeam: "Ararat-Armenia", awayTeam: "AZ Alkmaar", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-olympiacos-sparta", competition: "UEFA Europa League", homeTeam: "Olympiacos", awayTeam: "Sparta Prague", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-plzen-levski", competition: "UEFA Europa League", homeTeam: "Viktoria Plzeň", awayTeam: "Levski Sofia", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-celje-salzburg", competition: "UEFA Europa League", homeTeam: "Celje", awayTeam: "Salzburg", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-jagiellonia-anderlecht", competition: "UEFA Europa League", homeTeam: "Jagiellonia", awayTeam: "Anderlecht", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-omonia-benfica", competition: "UEFA Europa League", homeTeam: "Omonia", awayTeam: "Benfica", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-22-hoffenheim-lyon", competition: "UEFA Europa League", homeTeam: "Hoffenheim", awayTeam: "Lyon", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD3; match.uefa.com (CEST); Movistar Plus+; owner rule: all UEL live" },
  { id: "2026-10-25-palace-newcastle", competition: "Premier League", homeTeam: "Crystal Palace", awayTeam: "Newcastle", date: "2026-10-25", kickoffMadrid: "15:00", note: "MW8; premierleague.com API 14:00 GMT = 15:00 CET; DAZN" },
  { id: "2026-10-25-hull-brentford", competition: "Premier League", homeTeam: "Hull City", awayTeam: "Brentford", date: "2026-10-25", kickoffMadrid: "15:00", note: "MW8; premierleague.com API 14:00 GMT = 15:00 CET; DAZN" },
  { id: "2026-10-25-liverpool-brighton", competition: "Premier League", homeTeam: "Liverpool", awayTeam: "Brighton", date: "2026-10-25", kickoffMadrid: "15:00", note: "MW8; premierleague.com API 14:00 GMT = 15:00 CET; DAZN" },
  { id: "2026-10-25-manutd-bournemouth", competition: "Premier League", homeTeam: "Manchester United", awayTeam: "Bournemouth", date: "2026-10-25", kickoffMadrid: "15:00", note: "MW8; premierleague.com API 14:00 GMT = 15:00 CET; DAZN" },
  { id: "2026-10-25-sunderland-leeds", competition: "Premier League", homeTeam: "Sunderland", awayTeam: "Leeds", date: "2026-10-25", kickoffMadrid: "17:30", note: "MW8; premierleague.com API 16:30 GMT = 17:30 CET; DAZN" },
  { id: "2026-10-31-bournemouth-leeds", competition: "Premier League", homeTeam: "Bournemouth", awayTeam: "Leeds", date: "2026-10-31", kickoffMadrid: "16:00", note: "MW9; premierleague.com API 15:00 GMT = 16:00 CET; DAZN" },
  { id: "2026-10-31-brentford-forest", competition: "Premier League", homeTeam: "Brentford", awayTeam: "Nottingham Forest", date: "2026-10-31", kickoffMadrid: "16:00", note: "MW9; premierleague.com API 15:00 GMT = 16:00 CET; DAZN" },
  { id: "2026-10-31-coventry-sunderland", competition: "Premier League", homeTeam: "Coventry City", awayTeam: "Sunderland", date: "2026-10-31", kickoffMadrid: "16:00", note: "MW9; premierleague.com API 15:00 GMT = 16:00 CET; DAZN" },
  { id: "2026-10-31-hull-ipswich", competition: "Premier League", homeTeam: "Hull City", awayTeam: "Ipswich", date: "2026-10-31", kickoffMadrid: "16:00", note: "MW9; premierleague.com API 15:00 GMT = 16:00 CET; DAZN" },
  { id: "2026-10-31-mancity-brighton", competition: "Premier League", homeTeam: "Manchester City", awayTeam: "Brighton", date: "2026-10-31", kickoffMadrid: "16:00", note: "MW9; premierleague.com API 15:00 GMT = 16:00 CET; DAZN" },
  { id: "2026-10-31-spurs-palace", competition: "Premier League", homeTeam: "Tottenham Hotspur", awayTeam: "Crystal Palace", date: "2026-10-31", kickoffMadrid: "18:30", note: "MW9; premierleague.com API 17:30 GMT = 18:30 CET; DAZN" },
  { id: "2026-10-31-villa-fulham", competition: "Premier League", homeTeam: "Aston Villa", awayTeam: "Fulham", date: "2026-10-31", kickoffMadrid: "21:00", note: "MW9; premierleague.com API 20:00 GMT = 21:00 CET; DAZN" },
  { id: "2026-10-30-villarreal-espanyol", competition: "LaLiga", homeTeam: "Villarreal", awayTeam: "Espanyol", date: "2026-10-30", kickoffMadrid: "21:00", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET", channel: "Movistar LALIGA" },
  { id: "2026-10-31-rayo-celta", competition: "LaLiga", homeTeam: "Rayo Vallecano", awayTeam: "Celta", date: "2026-10-31", kickoffMadrid: "16:15", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET", channel: "DAZN" },
  { id: "2026-10-31-betis-malaga", competition: "LaLiga", homeTeam: "Real Betis", awayTeam: "Málaga", date: "2026-10-31", kickoffMadrid: "18:30", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET", channel: "DAZN" },
  { id: "2026-10-31-barcelona-alaves", competition: "LaLiga", homeTeam: "Barcelona", awayTeam: "Alavés", date: "2026-10-31", kickoffMadrid: "21:00", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET", channel: "Movistar LALIGA" },
  { id: "2026-11-01-getafe-sevilla", competition: "LaLiga", homeTeam: "Getafe", awayTeam: "Sevilla", date: "2026-11-01", kickoffMadrid: "14:00", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET; Sun doors 14:00", channel: "DAZN" },
  { id: "2026-11-01-racing-realmadrid", competition: "LaLiga", homeTeam: "Racing Santander", awayTeam: "Real Madrid", date: "2026-11-01", kickoffMadrid: "16:15", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET; Radar 2026-10-26 VERIFICADO #8", channel: "DAZN", line: { en: "Real Madrid away on Sunday afternoon: watch it near Sol, the night before the Monday holiday.", es: "El Real Madrid juega fuera el domingo por la tarde: míralo cerca de Sol, en la víspera del festivo." } },
  { id: "2026-11-01-elche-valencia", competition: "LaLiga", homeTeam: "Elche", awayTeam: "Valencia", date: "2026-11-01", kickoffMadrid: "18:30", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET", channel: "Movistar LALIGA" },
  { id: "2026-11-01-athletic-realsociedad", competition: "LaLiga", homeTeam: "Athletic Club", awayTeam: "Real Sociedad", date: "2026-11-01", kickoffMadrid: "21:00", note: "J11; laliga.com horarios J11 (official graphic 03.10.2026); CET", channel: "DAZN", line: { en: "Basque derby on Sunday night, before the Monday holiday in Madrid.", es: "Derbi vasco el domingo por la noche, víspera del festivo en Madrid." } },
  { id: "2026-10-30-packers-panthers", competition: "NFL", homeTeam: "Green Bay Packers", awayTeam: "Carolina Panthers", date: "2026-10-30", kickoffMadrid: "01:15", note: "Week 8 TNF, Thu 29 night (8:15 PM EDT = 01:15 CET Fri); weekday NFL rule: kickoff >= 60 min before close (Thu close 03:00); ESPN schedule API, DAZN NFL Game Pass" },
  { id: "2026-11-08-nfl-redzone", competition: "NFL", homeTeam: "NFL RedZone LIVE", awayTeam: "", date: "2026-11-08", kickoffMadrid: "19:00", note: "Week 9 Sunday afternoon/late windows (19:00, 22:05/22:25 Madrid); owner confirmed RedZone at O'Connell 2026-10-13", line: { en: "After the Madrid game: NFL RedZone LIVE and every NFL game of the day.", es: "Después del partido de Madrid: NFL RedZone en directo y todos los partidos NFL del día." } },
  { id: "2026-11-15-spain-england", competition: "UEFA Nations League", homeTeam: "Spain", awayTeam: "England", date: "2026-11-15", kickoffMadrid: "20:45", note: "League A Group 3, MD6, Riyadh Air Metropolitano; Radar file verified UEFA; 20:45 CET; on La 1", channel: "La 1", line: { en: "England fans in Madrid: a meeting point near Sol after Spain v England. On La 1.", es: "Aficionados ingleses en Madrid: punto de encuentro junto a Sol después del España–Inglaterra. En La 1." } },
  { id: "2026-11-12-czechia-spain", competition: "UEFA Nations League", homeTeam: "Czechia", awayTeam: "Spain", date: "2026-11-12", kickoffMadrid: "20:45", note: "League A Group 3 MD5, Stadion Letná (Prague); Radar file verified UEFA; 20:45 CET; La 1", channel: "La 1", line: { en: "Spain away in Prague: follow La Roja from Sol, three days before Spain v England.", es: "España juega en Praga: síguelo desde Sol, tres días antes del España–Inglaterra." } },
  { id: "2026-11-13-serbia-germany", competition: "UEFA Nations League", homeTeam: "Serbia", awayTeam: "Germany", date: "2026-11-13", kickoffMadrid: "20:45", note: "League A Group 2 MD5, Stadion Rajko Mitić (Belgrade); match.uefa.com/v5 id 2047887 kickOffTime 2026-11-13T19:45:00Z utcOffsetInHours 1 = 20:45 CET (read 2026-11-12) + DFB datencenter 20:45:00 +0100 + dfb.de spiele-und-termine; owner order 12 Nov 14:58 all important events live; Fri doors 16:00; channel not named", line: { en: "Serbia v Germany in Belgrade: German and Serbian supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Serbia–Alemania en Belgrado: aficionados alemanes y serbios, míralo en un pub irlandés junto a Sol." }, fanLine: { lang: "de", text: "Serbien – Deutschland, Freitag, 13. November, 20:45 Uhr: live im O'Connell St, Irish Pub nahe der Puerta del Sol." } },

  { id: "2026-11-12-england-croatia", competition: "UEFA Nations League", homeTeam: "England", awayTeam: "Croatia", date: "2026-11-12", kickoffMadrid: "20:45", note: "League A Group 3 MD5, Wembley Stadium; match.uefa.com/v5 id 2047879 kickOffTime 2026-11-12T19:45:00Z utcOffsetInHours 1 = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08 all sports live, 7-day agenda; channel not named", line: { en: "England v Croatia at Wembley: England and Croatia supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Inglaterra–Croacia en Wembley: aficionados ingleses y croatas, míralo en un pub irlandés junto a Sol." }, fanLine: { lang: "hr", text: "Dobro došli, navijači Hrvatske! O'Connell St je irski pub uz Puerta del Sol gdje se možete naći prije utakmice." } },
  { id: "2026-11-12-italy-france", competition: "UEFA Nations League", homeTeam: "Italy", awayTeam: "France", date: "2026-11-12", kickoffMadrid: "20:45", note: "League A Group 1 MD5, Stadio San Siro, Milan; match.uefa.com/v5 id 2047878 kickOffTime 2026-11-12T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "Italy v France in Milan: Italian and French supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Italia–Francia en Milán: aficionados italianos y franceses, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-12-barcelona-arsenal-uwcl", competition: "UEFA Women's Champions League", homeTeam: "Barcelona", awayTeam: "Arsenal", date: "2026-11-12", kickoffMadrid: "18:45", note: "League phase MD4, Camp Nou; match.uefa.com/v5 comp 28 id 2050561 kickOffTime 2026-11-12T17:45:00Z = 18:45 CET (read 2026-11-12); Thu doors 18:00; channel not named", line: { en: "Arsenal in Barcelona: Women's Champions League, Thursday 12 November, 18:45. Arsenal fans in Madrid, watch it at an Irish pub near Sol.", es: "El Arsenal visita al Barcelona: Champions femenina, jueves 12 de noviembre, 18:45. Aficionados del Arsenal, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-13-netherlands-greece", competition: "UEFA Nations League", homeTeam: "Netherlands", awayTeam: "Greece", date: "2026-11-13", kickoffMadrid: "20:45", note: "League A Group 2 MD5, Johan Cruijff ArenA, Amsterdam; match.uefa.com/v5 id 2047886 kickOffTime 2026-11-13T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "Netherlands v Greece in Amsterdam: Dutch and Greek supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Países Bajos–Grecia en Ámsterdam: aficionados neerlandeses y griegos, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-13-scotland-north-macedonia", competition: "UEFA Nations League", homeTeam: "Scotland", awayTeam: "North Macedonia", date: "2026-11-13", kickoffMadrid: "20:45", note: "League B Group 1 MD5, Hampden Park, Glasgow; match.uefa.com/v5 id 2047888 kickOffTime 2026-11-13T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "Scotland at Hampden on a Friday night: Scots in Madrid, watch it at an Irish pub near Sol.", es: "Escocia en Hampden, viernes por la noche: aficionados escoceses, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-13-france-southafrica-rugby", competition: "Nations Championship", homeTeam: "France", awayTeam: "South Africa", date: "2026-11-13", kickoffMadrid: "21:10", note: "Nations Championship, Stade de France, Saint-Denis; presse.ffr.fr 13 nov 21h10 + springboks.rugby schema startDate 2026-11-13T20:10:00Z = 21:10 CET (read 2026-11-12); Fri doors 16:00; channel not named", line: { en: "France v South Africa rugby at the Stade de France, Friday 13 November, 21:10. French and South African fans: an Irish pub near Sol.", es: "Rugby: Francia–Sudáfrica en el Stade de France, viernes 13 de noviembre, 21:10. Aficionados franceses y sudafricanos: un pub irlandés junto a Sol." } },
  { id: "2026-11-14-norway-wales", competition: "UEFA Nations League", homeTeam: "Norway", awayTeam: "Wales", date: "2026-11-14", kickoffMadrid: "18:00", note: "UEFA Nations League; kickOffTime verified UEFA 2026-11-14 18:00 Europe/Madrid (owner order 14 Nov 17:25); Sat doors 15:00; channel not named", line: { en: "Norway v Wales, Saturday 14 November, 18:00 Madrid time: Norwegian and Welsh supporters, watch it at an Irish pub near Sol.", es: "Noruega–Gales, sábado 14 de noviembre, 18:00 hora de Madrid: aficionados noruegos y galeses, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-14-portugal-denmark", competition: "UEFA Nations League", homeTeam: "Portugal", awayTeam: "Denmark", date: "2026-11-14", kickoffMadrid: "20:45", note: "UEFA Nations League; kickOffTime verified UEFA 2026-11-14 20:45 Europe/Madrid (owner order 14 Nov 17:25); channel not named", line: { en: "Portugal v Denmark, Saturday 14 November, 20:45 Madrid time: Portuguese and Danish supporters, watch it at an Irish pub near Sol.", es: "Portugal–Dinamarca, sábado 14 de noviembre, 20:45 hora de Madrid: aficionados portugueses y daneses, míralo en un pub irlandés junto a Sol." }, fanLine: { lang: "pt", text: "Adeptos de Portugal, a O'Connell St é um pub irlandês junto à Puerta del Sol para se encontrarem antes do jogo." } },
  { id: "2026-11-14-northernireland-ukraine", competition: "UEFA Nations League", homeTeam: "Northern Ireland", awayTeam: "Ukraine", date: "2026-11-14", kickoffMadrid: "20:45", note: "UEFA Nations League; kickOffTime verified UEFA 2026-11-14 20:45 Europe/Madrid (owner order 14 Nov 17:25); channel not named", line: { en: "Northern Ireland v Ukraine, Saturday 14 November, 20:45 Madrid time: watch it at an Irish pub near Sol.", es: "Irlanda del Norte–Ucrania, sábado 14 de noviembre, 20:45 hora de Madrid: míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-14-austria-ireland", competition: "UEFA Nations League", homeTeam: "Austria", awayTeam: "Republic of Ireland", date: "2026-11-14", kickoffMadrid: "20:45", note: "League B Group 3 MD5, Raiffeisen Arena, Linz; match.uefa.com/v5 id 2047894 kickOffTime 2026-11-14T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "Austria v Ireland in Linz: Irish and Austrian supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Austria–Irlanda en Linz: aficionados irlandeses y austriacos, míralo en un pub irlandés junto a Sol." }, fanLine: { lang: "de", text: "Servus, Österreich-Fans! O'Connell St ist ein Irish Pub nahe Sol, um sich vor dem Spiel in Linz zu treffen." } },
  { id: "2026-11-14-realmadrid-badalona-ligaf", competition: "Liga F", homeTeam: "Real Madrid Femenino", awayTeam: "FC Badalona", date: "2026-11-14", kickoffMadrid: "20:30", note: "Liga F, Estadio Alfredo Di Stéfano; laliga.com JSON-LD startDate 2026-11-14T19:30:00+00:00 = 20:30 CET + /clubes/real-madrid-femenino/proximos-partidos (read 2026-11-12); channel not named", line: { en: "Liga F: Real Madrid Femenino v FC Badalona, Saturday 14 November, 20:30, live near Sol.", es: "Liga F: Real Madrid Femenino–FC Badalona, sábado 14 de noviembre, 20:30, en directo junto a Sol." } },
  { id: "2026-11-14-england-japan-rugby", competition: "Nations Championship", homeTeam: "England", awayTeam: "Japan", date: "2026-11-14", kickoffMadrid: "17:40", note: "Nations Championship, Allianz Stadium, Twickenham; help.englandrugby.com 16:40 kick off GMT = 17:40 CET (read 2026-11-12); Sat doors 15:00; channel not named", line: { en: "England v Japan rugby at Twickenham, Saturday 14 November, 17:40. England fans: an Irish pub near Sol.", es: "Rugby: Inglaterra–Japón en Twickenham, sábado 14 de noviembre, 17:40. Aficionados ingleses: un pub irlandés junto a Sol." } },
  { id: "2026-11-15-sevilla-atletico-ligaf", competition: "Liga F", homeTeam: "Sevilla Femenino", awayTeam: "Atlético de Madrid Femenino", date: "2026-11-15", kickoffMadrid: "16:00", note: "Liga F; laliga.com JSON-LD startDate 2026-11-15T15:00:00+00:00 = 16:00 CET + /clubes/at-madrid-femenino/proximos-partidos Sevilla FC vs Atlético de Madrid (read 2026-11-12); Sun doors 14:00; channel not named", line: { en: "Liga F: Sevilla v Atlético de Madrid Femenino, Sunday 15 November, 16:00, live near Sol.", es: "Liga F: Sevilla–Atlético de Madrid Femenino, domingo 15 de noviembre, 16:00, en directo junto a Sol." } },
  { id: "2026-11-15-scotland-australia-rugby", competition: "Nations Championship", homeTeam: "Scotland", awayTeam: "Australia", date: "2026-11-15", kickoffMadrid: "16:10", note: "Nations Championship, Scottish Gas Murrayfield; scottishrugby.org/nations-championship-2026 15 Nov 2026 at 3:10pm local = 15:10 GMT = 16:10 CET (read 2026-11-12); Sun doors 14:00; channel not named", line: { en: "Scotland v Australia rugby at Murrayfield, Sunday 15 November, 16:10. Scots in Madrid: an Irish pub near Sol.", es: "Rugby: Escocia–Australia en Murrayfield, domingo 15 de noviembre, 16:10. Aficionados escoceses: un pub irlandés junto a Sol." } },
  { id: "2026-11-15-france-turkiye", competition: "UEFA Nations League", homeTeam: "France", awayTeam: "Türkiye", date: "2026-11-15", kickoffMadrid: "20:45", note: "League A Group 1 MD6, Matmut Atlantique, Bordeaux; match.uefa.com/v5 id 2047898 kickOffTime 2026-11-15T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "France v Türkiye in Bordeaux: French supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Francia–Turquía en Burdeos: aficionados franceses, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-15-belgium-italy", competition: "UEFA Nations League", homeTeam: "Belgium", awayTeam: "Italy", date: "2026-11-15", kickoffMadrid: "20:45", note: "League A Group 1 MD6, King Baudouin Stadium, Brussels; match.uefa.com/v5 id 2047900 kickOffTime 2026-11-15T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "Belgium v Italy in Brussels: Italian and Belgian supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Bélgica–Italia en Bruselas: aficionados italianos y belgas, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-15-croatia-czechia", competition: "UEFA Nations League", homeTeam: "Croatia", awayTeam: "Czechia", date: "2026-11-15", kickoffMadrid: "20:45", note: "UEFA Nations League; kickOffTime verified UEFA 2026-11-15 20:45 Europe/Madrid (owner order 14 Nov 17:25); Sun doors 14:00; channel not named", line: { en: "Croatia v Czechia, Sunday 15 November, 20:45 Madrid time: Croatian and Czech supporters, watch it at an Irish pub near Sol.", es: "Croacia–Chequia, domingo 15 de noviembre, 20:45 hora de Madrid: aficionados croatas y checos, míralo en un pub irlandés junto a Sol." }, fanLine: { lang: "hr", text: "Dobro došli, navijači Hrvatske! O'Connell St je irski pub uz Puerta del Sol." } },
  { id: "2026-11-16-greece-serbia", competition: "UEFA Nations League", homeTeam: "Greece", awayTeam: "Serbia", date: "2026-11-16", kickoffMadrid: "20:45", note: "League A Group 2 MD6, Panthessaliko, Volos; match.uefa.com/v5 id 2047912 kickOffTime 2026-11-16T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "Greece v Serbia in Volos: Greek and Serbian supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Grecia–Serbia en Volos: aficionados griegos y serbios, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-17-denmark-norway", competition: "UEFA Nations League", homeTeam: "Denmark", awayTeam: "Norway", date: "2026-11-17", kickoffMadrid: "20:45", note: "League A Group 4 MD6, Parken, Copenhagen; match.uefa.com/v5 id 2047919 kickOffTime 2026-11-17T19:45:00Z = 20:45 CET (read 2026-11-12); owner order 12 Nov 15:08; channel not named", line: { en: "Denmark v Norway in Copenhagen: Danish and Norwegian supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Dinamarca–Noruega en Copenhague: aficionados daneses y noruegos, míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-18-rmfemenino-inter", competition: "UEFA Women's Champions League", homeTeam: "Real Madrid Femenino", awayTeam: "Inter", date: "2026-11-18", kickoffMadrid: "18:45", note: "League phase MD5, Estadio Alfredo Di Stéfano; match.uefa.com/v5 comp 28 id 2050566 kickOffTime 2026-11-18T17:45:00Z = 18:45 CET (read 2026-11-18) + inter.it calendar; Wed doors 18:00; channel not named", line: { en: "Real Madrid Femenino v Inter, 18:45 — live on our screens at O'Connell St by Sol. Inter fans: meeting point before or after the Di Stéfano.", es: "Real Madrid Femenino–Inter, 18:45 — en directo en nuestras pantallas en O'Connell St junto a Sol. Afición del Inter: punto de encuentro antes o después del Di Stéfano." } },
  { id: "2026-11-18-chelsea-psg-uwcl", competition: "UEFA Women's Champions League", homeTeam: "Chelsea", awayTeam: "Paris Saint-Germain", date: "2026-11-18", kickoffMadrid: "21:00", note: "League phase MD5, AFC Wimbledon Stadium, London; match.uefa.com/v5 comp 28 id 2050565 kickOffTime 2026-11-18T20:00:00Z = 21:00 CET (read 2026-11-12); channel not named", line: { en: "Chelsea v Paris Saint-Germain, Women's Champions League, Wednesday 18 November, 21:00. Watch it at an Irish pub near Sol.", es: "Chelsea–Paris Saint-Germain, Champions femenina, miércoles 18 de noviembre, 21:00. Míralo en un pub irlandés junto a Sol." } },
  { id: "2026-11-19-arsenal-lyon-uwcl", competition: "UEFA Women's Champions League", homeTeam: "Arsenal", awayTeam: "OL Lyonnes", date: "2026-11-19", kickoffMadrid: "21:00", note: "League phase MD5, Meadow Park, Borehamwood; match.uefa.com/v5 comp 28 id 2050570 kickOffTime 2026-11-19T20:00:00Z = 21:00 CET (read 2026-11-19); in-pub screens TBC; channel not named", tbc: true, line: { en: "Arsenal v OL Lyonnes, Women's Champions League, Thursday 19 November, 21:00. Ask at the bar if you are looking for a screen near Sol.", es: "Arsenal–OL Lyonnes, Champions femenina, jueves 19 de noviembre, 21:00. Pregunta en barra si buscas señal junto a Sol." } },
  { id: "2026-11-19-barcelona-servette-uwcl", competition: "UEFA Women's Champions League", homeTeam: "Barcelona", awayTeam: "Servette", date: "2026-11-19", kickoffMadrid: "21:00", note: "League phase MD5, Estadi Johan Cruyff, Sant Joan Despí; match.uefa.com/v5 comp 28 id 2050569 kickOffTime 2026-11-19T20:00:00Z = 21:00 CET (read 2026-11-19); in-pub screens TBC; channel not named", tbc: true, line: { en: "Barcelona v Servette, Women's Champions League, Thursday 19 November, 21:00. Barça supporters in Madrid: ask at the bar near Sol.", es: "Barcelona–Servette, Champions femenina, jueves 19 de noviembre, 21:00. Afición del Barça: pregunta en barra junto a Sol." } },
  { id: "2026-11-18-besiktas-madrid-euroleague", competition: "EuroLeague", homeTeam: "Beşiktaş", awayTeam: "Real Madrid", date: "2026-11-18", kickoffMadrid: "18:00", note: "R12; realmadrid.com calendario Euroliga 2026-27 (29 Jul 2026) 18:00 Madrid; daily rebuild 13 Nov 2026; channel not named", line: { en: "EuroLeague basketball: Beşiktaş v Real Madrid, Wednesday 18 November, 18:00, live near Sol.", es: "Baloncesto, Euroliga: Beşiktaş–Real Madrid, miércoles 18 de noviembre, 18:00, en directo junto a Sol." } },
  { id: "2026-11-20-olympiacos-madrid-euroleague", competition: "EuroLeague", homeTeam: "Olympiacos", awayTeam: "Real Madrid", date: "2026-11-20", kickoffMadrid: "20:15", note: "R13; realmadrid.com calendario Euroliga 2026-27 20:15 Madrid (Olympiacos 21:15 Athens); read 2026-11-19; in-pub screens TBC; channel not named", tbc: true, line: { en: "EuroLeague: Olympiacos v Real Madrid, Friday 20 November, 20:15 (Athens). Ask at the bar near Sol if you are following the game.", es: "Euroliga: Olympiacos–Real Madrid, viernes 20 de noviembre, 20:15 (Atenas). Pregunta en barra junto a Sol si sigues el partido." } },
  { id: "2026-11-16-germany-netherlands", competition: "UEFA Nations League", homeTeam: "Germany", awayTeam: "Netherlands", date: "2026-11-16", kickoffMadrid: "20:45", note: "League A, Berlin; match.uefa.com/v5 comp 2014 id 2047909 (2026-11-16T19:45Z = 20:45 CET, read 2026-11-03 ~10:00); Radar OC11; routine eventos importantes 3 Nov; channel not named", line: { en: "Germany v Netherlands in Berlin: German and Dutch supporters living in Madrid, watch it at an Irish pub near Sol.", es: "Alemania–Países Bajos en Berlín: aficionados alemanes y neerlandeses, míralo en un pub irlandés junto a Sol." }, fanLine: { lang: "de", text: "Deutschland – Niederlande, Montag, 16. November, 20:45 Uhr: live im O'Connell St, Irish Pub nahe der Puerta del Sol." } },
  { id: "2026-11-16-switzerland-scotland", competition: "UEFA Nations League", homeTeam: "Switzerland", awayTeam: "Scotland", date: "2026-11-16", kickoffMadrid: "20:45", note: "League B Group 1 MD6, St. Gallen; uefa.com (match.uefa.com/v5 comp 2014, read 2026-10-20 10:15); DG order 2026-10-20", line: { en: "Scotland in Switzerland on a Monday night: Scots in Madrid, an Irish pub near Sol to meet up before the match.", es: "Suiza–Escocia, lunes por la noche: aficionados escoceses, un pub en Sol para quedar antes del partido." } },
  { id: "2026-11-17-wales-portugal", competition: "UEFA Nations League", homeTeam: "Wales", awayTeam: "Portugal", date: "2026-11-17", kickoffMadrid: "20:45", note: "League A Group 4 MD6, Cardiff City Stadium; uefa.com (match.uefa.com/v5 comp 2014, read 2026-10-20 10:15); DG order 2026-10-20", line: { en: "Wales v Portugal in Cardiff: Welsh and Portuguese fans, an Irish pub near Sol to meet up before the match.", es: "Gales–Portugal en Cardiff: aficionados galeses y portugueses, un pub en Sol para quedar antes del partido." }, fanLine: { lang: "pt", text: "Adeptos de Portugal, a O'Connell St é um pub irlandês junto à Puerta del Sol para se encontrarem antes do jogo." } },
  { id: "2026-11-17-hungary-northern-ireland", competition: "UEFA Nations League", homeTeam: "Hungary", awayTeam: "Northern Ireland", date: "2026-11-17", kickoffMadrid: "20:45", note: "League B Group 2 MD6, Puskás Aréna (Budapest); uefa.com (match.uefa.com/v5 comp 2014, read 2026-10-20 10:15); DG order 2026-10-20", line: { en: "Northern Ireland close the group in Budapest: an Irish pub near Sol to meet up before the match.", es: "Hungría–Irlanda del Norte en Budapest: un pub en Sol para quedar antes del partido." } },
  { id: "2026-11-17-ireland-kosovo", competition: "UEFA Nations League", homeTeam: "Republic of Ireland", awayTeam: "Kosovo", date: "2026-11-17", kickoffMadrid: "20:45", note: "League B Group 3 MD6, Aviva Stadium; uefa.com (match.uefa.com/v5 comp 2014, read 2026-10-20 10:15); avivastadium.ie / RTÉ 19:45 Irish time; DG order 2026-10-20", line: { en: "Ireland v Kosovo at the Aviva: Irish fans in Madrid, an Irish pub near Sol to meet up before the match.", es: "Irlanda–Kosovo en el Aviva: aficionados irlandeses y kosovares, un pub en Sol para quedar antes del partido." }, fanLine: { lang: "sq", text: "Mirë se vini, tifozë të Kosovës! O'Connell St është një pub irlandez pranë Puerta del Sol për t'u takuar para ndeshjes." } },
  { id: "2026-11-21-england-newzealand", competition: "Nations Championship", homeTeam: "England", awayTeam: "New Zealand", date: "2026-11-21", kickoffMadrid: "15:10", note: "Nations Championship; Twickenham; owner 17 Nov 13:54 live on screens at O'Connell St; channel not named", line: { en: "England v New Zealand rugby, Saturday 21 November, 15:10 — live on our screens at O'Connell St near Sol.", es: "Rugby: Inglaterra–Nueva Zelanda, sábado 21 de noviembre, 15:10 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-21-scotland-japan", competition: "Nations Championship", homeTeam: "Scotland", awayTeam: "Japan", date: "2026-11-21", kickoffMadrid: "15:10", note: "Nations Championship; Murrayfield; owner 17 Nov 13:54 live on screens at O'Connell St; channel not named", line: { en: "Scotland v Japan rugby, Saturday 21 November, 15:10 — live on our screens at O'Connell St.", es: "Rugby: Escocia–Japón, sábado 21 de noviembre, 15:10 — en directo en nuestras pantallas en O'Connell St." } },
  { id: "2026-11-21-ireland-southafrica", competition: "Nations Championship", homeTeam: "Ireland", awayTeam: "South Africa", date: "2026-11-21", kickoffMadrid: "17:40", note: "Aviva Stadium, Dublin; owner 17 Nov 13:54 live on screens at O'Connell St; channel not named", line: { en: "Ireland v South Africa rugby, Saturday 21 November, 17:40 — live on our screens at O'Connell St near Sol.", es: "Rugby: Irlanda–Sudáfrica, sábado 21 de noviembre, 17:40 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-21-italy-fiji", competition: "Nations Championship", homeTeam: "Italy", awayTeam: "Fiji", date: "2026-11-21", kickoffMadrid: "17:40", note: "Nations Championship; Rome; owner 17 Nov 13:54 live on screens at O'Connell St; channel not named", line: { en: "Italy v Fiji rugby, Saturday 21 November, 17:40 — live on our screens at O'Connell St.", es: "Rugby: Italia–Fiyi, sábado 21 de noviembre, 17:40 — en directo en nuestras pantallas en O'Connell St." } },
  { id: "2026-11-21-france-argentina", competition: "Nations Championship", homeTeam: "France", awayTeam: "Argentina", date: "2026-11-21", kickoffMadrid: "21:10", note: "Nations Championship; Stade de France; owner 17 Nov 13:54 live on screens at O'Connell St; channel not named", line: { en: "France v Argentina rugby, Saturday 21 November, 21:10 — live on our screens at O'Connell St.", es: "Rugby: Francia–Argentina, sábado 21 de noviembre, 21:10 — en directo en nuestras pantallas en O'Connell St." } },
  { id: "2026-11-21-wales-australia", competition: "Nations Championship", homeTeam: "Wales", awayTeam: "Australia", date: "2026-11-21", kickoffMadrid: "21:10", note: "Nations Championship; Cardiff; owner 17 Nov 13:54 live on screens at O'Connell St; channel not named", line: { en: "Wales v Australia rugby, Saturday 21 November, 21:10 — live on our screens at O'Connell St.", es: "Rugby: Gales–Australia, sábado 21 de noviembre, 21:10 — en directo en nuestras pantallas en O'Connell St." } },
  { id: "2026-11-21-newcastle-arsenal", competition: "Premier League", homeTeam: "Newcastle", awayTeam: "Arsenal", date: "2026-11-21", kickoffMadrid: "18:30", note: "MW11; premierleague.com + Radar 9 Nov; DAZN", channel: "DAZN", line: { en: "Newcastle v Arsenal on Saturday evening: Premier League at an Irish pub near Sol.", es: "Newcastle–Arsenal el sábado por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-21-madrid-celta", competition: "LaLiga", homeTeam: "Real Madrid", awayTeam: "Celta", date: "2026-11-21", kickoffMadrid: "21:00", note: "J13, Bernabéu; realmadrid.com 21/10/2026 21:00 + Orange TV / Movistar Plus+; Radar OC9; routine eventos importantes 7 Nov 2026", channel: "Orange TV / Movistar Plus+", line: { en: "Real Madrid v Celta on Saturday night at the Bernabéu: watch LaLiga live at an Irish pub near Sol.", es: "Real Madrid–Celta el sábado noche en el Bernabéu: mira LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-22-liverpool-manchesterunited", competition: "Premier League", homeTeam: "Liverpool", awayTeam: "Manchester United", date: "2026-11-22", kickoffMadrid: "17:30", note: "MW11; premierleague.com + Radar 9 Nov; DAZN; solo news touch Sun 22 Nov (secondary)", channel: "DAZN", line: { en: "Liverpool v Manchester United, Sunday 17:30: Premier League on DAZN at an Irish pub near Sol.", es: "Liverpool–Manchester United, domingo 17:30: Premier League en DAZN en un pub irlandés junto a Sol." } },
  { id: "2026-11-20-athletic-espanyol", competition: "LaLiga", homeTeam: "Athletic Club", awayTeam: "Espanyol", date: "2026-11-20", kickoffMadrid: "21:00", note: "J13; laliga.com via Radar 15 Nov; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues)", line: { en: "Athletic v Espanyol on Friday night: LaLiga live at an Irish pub near Sol.", es: "Athletic–Espanyol el viernes por la noche: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-21-chelsea-leeds", competition: "Premier League", homeTeam: "Chelsea", awayTeam: "Leeds", date: "2026-11-21", kickoffMadrid: "16:00", note: "MW11; Premier League API via Radar 15 Nov; DG order 15 Nov (agenda 16-22); channel not named", line: { en: "Chelsea v Leeds on Saturday afternoon: Premier League at an Irish pub near Sol.", es: "Chelsea–Leeds el sábado por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-21-tottenham-ipswich", competition: "Premier League", homeTeam: "Tottenham", awayTeam: "Ipswich", date: "2026-11-21", kickoffMadrid: "16:00", note: "MW11; Premier League API via Radar 15 Nov; DG order 15 Nov (agenda 16-22); channel not named", line: { en: "Tottenham v Ipswich on Saturday afternoon: Premier League at an Irish pub near Sol.", es: "Tottenham–Ipswich el sábado por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-21-villa-sunderland", competition: "Premier League", homeTeam: "Aston Villa", awayTeam: "Sunderland", date: "2026-11-21", kickoffMadrid: "16:00", note: "MW11; Premier League API via Radar 15 Nov; DG order 15 Nov (agenda 16-22); channel not named", line: { en: "Aston Villa v Sunderland on Saturday afternoon: Premier League at an Irish pub near Sol.", es: "Aston Villa–Sunderland el sábado por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-21-rayo-valencia", competition: "LaLiga", homeTeam: "Rayo Vallecano", awayTeam: "Valencia", date: "2026-11-21", kickoffMadrid: "16:15", note: "J13; laliga.com via Radar 15 Nov; DG order 15 Nov (agenda 16-22); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); DG 21 Nov 14:58", line: { en: "Rayo v Valencia on Saturday afternoon: LaLiga live at an Irish pub near Sol.", es: "Rayo–Valencia el sábado por la tarde: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-21-sevilla-betis", competition: "LaLiga", homeTeam: "Sevilla", awayTeam: "Betis", date: "2026-11-21", kickoffMadrid: "18:30", note: "J13; laliga.com via Radar 15 Nov; DG order 15 Nov (agenda 16-22); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); DG 21 Nov 14:58", line: { en: "The Seville derby, Sevilla v Betis, on Saturday evening: LaLiga live near Sol. Sevilla and Betis fans in Madrid, an Irish pub to meet up.", es: "El derbi sevillano, Sevilla–Betis, el sábado por la tarde: LaLiga en directo junto a Sol. Aficionados de Sevilla y Betis en Madrid, un pub irlandés para quedar." } },
  { id: "2026-11-22-barcelona-villarreal", competition: "LaLiga", homeTeam: "Barcelona", awayTeam: "Villarreal", date: "2026-11-22", kickoffMadrid: "14:00", note: "J13; laliga.com via Radar 15 Nov; DG refresh Sun 22 Nov; in-pub feed TBC", tbc: true, line: { en: "Barcelona v Villarreal on Sunday at 14:00: LaLiga at an Irish pub near Sol.", es: "Barcelona–Villarreal el domingo a las 14:00: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-11-22-hull-brighton", competition: "Premier League", homeTeam: "Hull", awayTeam: "Brighton", date: "2026-11-22", kickoffMadrid: "15:00", note: "MW11; Premier League API via Radar 15 Nov; DG order 15 Nov (agenda 16-22); channel not named", line: { en: "Hull v Brighton on Sunday afternoon: Premier League at an Irish pub near Sol.", es: "Hull–Brighton el domingo por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-22-racing-realsociedad", competition: "LaLiga", homeTeam: "Racing", awayTeam: "Real Sociedad", date: "2026-11-22", kickoffMadrid: "16:15", note: "J13; laliga.com via Radar 15 Nov; DG refresh Sun 22 Nov; in-pub feed TBC", tbc: true, line: { en: "Racing v Real Sociedad on Sunday at 16:15: LaLiga at an Irish pub near Sol.", es: "Racing–Real Sociedad el domingo a las 16:15: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-11-22-osasuna-malaga", competition: "LaLiga", homeTeam: "Osasuna", awayTeam: "Málaga", date: "2026-11-22", kickoffMadrid: "18:30", note: "J13; laliga.com via Radar 15 Nov; DG refresh Sun 22 Nov; in-pub feed TBC", tbc: true, line: { en: "Osasuna v Málaga on Sunday at 18:30: LaLiga at an Irish pub near Sol.", es: "Osasuna–Málaga el domingo a las 18:30: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-11-22-getafe-atletico", competition: "LaLiga", homeTeam: "Getafe", awayTeam: "Atlético de Madrid", date: "2026-11-22", kickoffMadrid: "21:00", note: "J13; laliga.com via Radar 15 Nov; DG refresh Sun 22 Nov; in-pub feed TBC", tbc: true, line: { en: "Getafe v Atlético on Sunday at 21:00: LaLiga at an Irish pub near Sol.", es: "Getafe–Atlético el domingo a las 21:00: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-madrid-psv", competition: "UEFA Champions League", homeTeam: "Real Madrid", awayTeam: "PSV", date: "2026-11-24", kickoffMadrid: "21:00", note: "League phase MD5, Bernabéu; uefa.com match 2049625 21:00 CET; match day in-situ 24 Nov 08:00; CRTM L10 Nuevos Ministerios", line: { en: "Real Madrid v PSV tonight, Tuesday 24 November, 21:00 — meeting point at O'Connell St, less than a minute from Sol.", es: "Real Madrid–PSV esta noche, martes 24 de noviembre, 21:00 — punto de encuentro en O'Connell St, a menos de un minuto de Sol." }, fanLine: { lang: "nl", text: "Welkom in Madrid, PSV-fans! O'Connell St is een Irish pub vlak bij de Puerta del Sol om af te spreken vóór de wedstrijd." } },
  { id: "2026-11-25-atletico-viking", competition: "UEFA Champions League", homeTeam: "Atlético de Madrid", awayTeam: "Viking FK", date: "2026-11-25", kickoffMadrid: "21:00", note: "League phase MD5, Metropolitano; uefa.com match 2049636; owner 25 Nov 08:00 match day in-situ", line: { en: "Champions tonight: Atlético v Viking FK, 21:00 Metropolitano — meeting point at O'Connell St by Sol.", es: "Champions esta noche: Atlético–Viking FK, 21:00 Metropolitano — punto de encuentro en O'Connell St junto a Sol." }, fanLine: { lang: "no", text: "Velkommen til Madrid! O'Connell St ved Puerta del Sol er et møtested før Atlético–Viking FK i kveld." } },
  { id: "2026-12-15-madrid-bayern-basket", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "Bayern Munich", date: "2026-12-15", kickoffMadrid: "20:45", note: "R17, Movistar Arena; EuroLeague E2026_166 2026-12-15T19:45Z (verified 2026-11-24); owner 24 Nov: live on screens at all four bars; no channel on site", line: { en: "Real Madrid v Bayern, EuroLeague, Tuesday 15 December, 20:45 (Movistar Arena): meeting point and live near Sol.", es: "Real Madrid–Bayern, Euroliga, martes 15 de diciembre, 20:45 (Movistar Arena): punto de encuentro y en directo junto a Sol." }, fanLine: { lang: "de", text: "Bayern-Fans in Madrid: Treffpunkt im O'Connell St, Montag 14. und Dienstag 15. Dezember." } },
  { id: "2026-11-25-madrid-zalgiris", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "Žalgiris Kaunas", date: "2026-11-25", kickoffMadrid: "20:45", note: "R14, Movistar Arena; E2026 game 139; owner 25 Nov 08:00 match day in-situ; in-pub screens TBC until owner confirms (18 Nov)", tbc: true, line: { en: "EuroLeague tonight: Real Madrid v Žalgiris, 20:45 Movistar Arena — meeting point at O'Connell St by Sol.", es: "Euroliga esta noche: Real Madrid–Žalgiris, 20:45 Movistar Arena — punto de encuentro en O'Connell St junto a Sol." } },
  { id: "2026-11-24-mancity-napoli", competition: "UEFA Champions League", homeTeam: "Manchester City", awayTeam: "Napoli", date: "2026-11-24", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 comp 1 2026-11-24T20:00Z = 21:00 CET (read 2026-11-18); daily rebuild step 0", line: { en: "Manchester City v Napoli: Champions League at an Irish pub near Sol.", es: "Manchester City–Napoli: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-arsenal-dortmund", competition: "UEFA Champions League", homeTeam: "Arsenal", awayTeam: "Borussia Dortmund", date: "2026-11-24", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 comp 1 2026-11-24T20:00Z = 21:00 CET (read 2026-11-18); daily rebuild step 0", line: { en: "Arsenal v Dortmund: Champions League at an Irish pub near Sol.", es: "Arsenal–Dortmund: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-brugge-liverpool", competition: "UEFA Champions League", homeTeam: "Club Brugge", awayTeam: "Liverpool", date: "2026-11-25", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 comp 1 2026-11-25T20:00Z = 21:00 CET (read 2026-11-18); daily rebuild step 0", line: { en: "Club Brugge v Liverpool: Champions League at an Irish pub near Sol.", es: "Club Brugge–Liverpool: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-sporting-manutd", competition: "UEFA Champions League", homeTeam: "Sporting CP", awayTeam: "Manchester United", date: "2026-11-25", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 comp 1 2026-11-25T20:00Z = 21:00 CET (read 2026-11-18); daily rebuild step 0", line: { en: "Sporting CP v Manchester United: Champions League at an Irish pub near Sol.", es: "Sporting CP–Manchester United: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-lille-bayern", competition: "UEFA Champions League", homeTeam: "Lille", awayTeam: "Bayern Munich", date: "2026-11-25", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 comp 1 2026-11-25T20:00Z = 21:00 CET (read 2026-11-18); daily rebuild step 0", line: { en: "Lille v Bayern Munich: Champions League at an Irish pub near Sol.", es: "Lille–Bayern de Múnich: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-celta-bournemouth", competition: "UEFA Europa League", homeTeam: "Celta", awayTeam: "Bournemouth", date: "2026-11-26", kickoffMadrid: "18:45", note: "match.uefa.com/v5 comp 14 2026-11-26T17:45Z = 18:45 CET (read 2026-11-19); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues)", line: { en: "Celta v Bournemouth on Thursday evening: Europa League at an Irish pub near Sol.", es: "Celta–Bournemouth el jueves por la tarde: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-olympiacos-milan", competition: "UEFA Europa League", homeTeam: "Olympiacos", awayTeam: "Milan", date: "2026-11-26", kickoffMadrid: "18:45", note: "match.uefa.com/v5 comp 14 2026-11-26T17:45Z = 18:45 CET (read 2026-11-19); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues)", line: { en: "Olympiacos v Milan on Thursday evening: Europa League at an Irish pub near Sol.", es: "Olympiacos–Milan el jueves por la tarde: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-crystalpalace-realsociedad", competition: "UEFA Europa League", homeTeam: "Crystal Palace", awayTeam: "Real Sociedad", date: "2026-11-26", kickoffMadrid: "21:00", note: "match.uefa.com/v5 comp 14 2026-11-26T20:00Z = 21:00 CET (read 2026-11-19); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues)", line: { en: "Crystal Palace v Real Sociedad on Thursday night: Europa League at an Irish pub near Sol.", es: "Crystal Palace–Real Sociedad el jueves por la noche: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-bears-lions", competition: "NFL", homeTeam: "Detroit Lions", awayTeam: "Chicago Bears", date: "2026-11-26", kickoffMadrid: "19:00", note: "Thanksgiving, Ford Field; nfl.com/schedules + ESPN 2026-11-26T18:00Z = 19:00 CET (re-checked 2026-11-26); channel not named; LIVE: owner order 26 Nov 2026 11:13", line: { en: "Bears at Lions, NFL Thanksgiving at Ford Field, Thursday 26 November, 19:00: live on our screens near Sol.", es: "Bears–Lions, NFL Acción de Gracias en el Ford Field, jueves 26 de noviembre, 19:00: en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-11-26-eagles-cowboys", competition: "NFL", homeTeam: "Dallas Cowboys", awayTeam: "Philadelphia Eagles", date: "2026-11-26", kickoffMadrid: "22:30", note: "Thanksgiving, AT&T Stadium; nfl.com/schedules + ESPN 2026-11-26T21:30Z = 22:30 CET (re-checked 2026-11-26); channel not named; LIVE: owner order 26 Nov 2026 11:13", line: { en: "Eagles at Cowboys, NFL Thanksgiving at AT&T Stadium, Thursday 26 November, 22:30: live on our screens near Sol.", es: "Eagles–Cowboys, NFL Acción de Gracias en el AT&T Stadium, jueves 26 de noviembre, 22:30: en directo en nuestras pantallas junto a Sol." } },
  // Kick-off 02:20 is 40 min before Thursday-night close (03:00), so isWithinVenueHours hides it (last kick-off 02:00).
  { id: "2026-11-27-chiefs-bills", competition: "NFL", homeTeam: "Buffalo Bills", awayTeam: "Kansas City Chiefs", date: "2026-11-27", kickoffMadrid: "02:20", note: "Thanksgiving night (Thu 26 night), Highmark Stadium; nfl.com/schedules + ESPN 2026-11-27T01:20Z = 02:20 CET (read 2026-11-26); channel not named; DG order 26 Nov 2026 11:13", line: { en: "Chiefs at Bills, NFL Thanksgiving night at Highmark Stadium, kick-off 02:20 Madrid time.", es: "Chiefs–Bills, noche de Acción de Gracias en el Highmark Stadium, saque a las 02:20 hora de Madrid." } },
  { id: "2026-12-03-madrid-barcelona-basket", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "FC Barcelona", date: "2026-12-03", kickoffMadrid: "20:45", note: "Round 15, Movistar Arena; api-live.euroleague.net/v2/competitions/E/seasons/E2026/games gameCode 145 2026-12-03T20:45 local = 19:45Z (read 2026-11-26); channel not named; LIVE: owner order 26 Nov 2026 11:13", line: { en: "Real Madrid v FC Barcelona, EuroLeague, Thursday 3 December, 20:45: live on our screens near Sol.", es: "Real Madrid–FC Barcelona, Euroliga, jueves 3 de diciembre, 20:45: en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-10-getafe-interescaldes", competition: "UEFA Conference League", homeTeam: "Getafe", awayTeam: "Inter Club d'Escaldes", date: "2026-12-10", kickoffMadrid: "18:45", note: "League phase MD5, Coliseum; uefa.com MD5 fixtures 10 Dec 2026 Getafe v Inter Escaldes 18:45 CET + getafecf.com schedule (read 2026-12-02); kickOffTime 2026-12-10T17:45:00Z = 18:45 CET; https://www.uefa.com/uefaconferenceleague/news/02a8-2174cb200f25-b94693ddff4e-1000--; channel not named; DG radar 2 Dec 2026", line: { en: "Getafe v Inter Club d'Escaldes, Conference League, Thursday 10 December, 18:45: live on our screens near Sol.", es: "Getafe–Inter Club d'Escaldes, Conference League, jueves 10 de diciembre, 18:45: en directo en nuestras pantallas junto a Sol." }, fanLine: { lang: "ca", text: "Getafe–Inter Club d'Escaldes: punt de trobada a Sol abans del Coliseum." } },
  { id: "2026-12-12-bristol-munster", competition: "Investec Champions Cup", homeTeam: "Bristol Bears", awayTeam: "Munster", date: "2026-12-12", kickoffMadrid: "21:00", note: "Round 2, Ashton Gate; epcrugby.com 2026-12-12 20:00 UK = 21:00 CET (read 2026-12-02) https://www.epcrugby.com/champions-cup/matches/293335; munsterrugby.ie kick-off 20:00; channel not named; DG radar 2 Dec 2026", line: { en: "Bristol Bears v Munster, Champions Cup, Saturday 12 December, 21:00 (Madrid time): live on our screens near Sol.", es: "Bristol Bears–Munster, Champions Cup, sábado 12 de diciembre, 21:00 (hora de Madrid): en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-17-realmadrid-valencia-basket", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "Valencia Basket", date: "2026-12-17", kickoffMadrid: "20:45", note: "Round 16, Movistar Arena; Movistar Arena + realmadrid.com entradas «20:45 h» (kick-off Europe/Madrid; read 2026-12-02 correction); https://www.realmadrid.com/es-ES/baloncesto/partidos/euroliga/real-madrid-valencia-basket/17-12-2026; channel not named; DG radar 2 Dec 2026 T−14 from 3 Dec", line: { en: "Real Madrid v Valencia Basket, EuroLeague, Thursday 17 December, 20:45 (Movistar Arena): meeting point and live on our screens near Sol.", es: "Real Madrid–Valencia Basket, Euroliga, jueves 17 de diciembre, 20:45 (Movistar Arena): punto de encuentro y en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-08-barcelona-mancity", competition: "UEFA Champions League", homeTeam: "Barcelona", awayTeam: "Manchester City", date: "2026-12-08", kickoffMadrid: "21:00", note: "League phase, Camp Nou; match.uefa.com/v5 id 2049644 kickOffTime 2026-12-08T20:00:00Z = 21:00 CET (read 2026-11-26); https://www.uefa.com/uefachampionsleague/match/2049644/; channel not named; DG order 26 Nov 2026 11:13", line: { en: "Barcelona v Manchester City on Tuesday night: Champions League live on our screens near Sol.", es: "Barcelona–Manchester City el martes por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-09-arsenal-realmadrid", competition: "UEFA Champions League", homeTeam: "Arsenal", awayTeam: "Real Madrid", date: "2026-12-09", kickoffMadrid: "21:00", note: "League phase MD6, Arsenal Stadium; match.uefa.com/v5 id 2049653 kickOffTime 2026-12-09T20:00:00Z = 21:00 CET (read 2026-12-01 UEFA); channel not named; DG order 26 Nov 2026 11:13", line: { en: "Arsenal v Real Madrid on Wednesday night: Champions League live on our screens near Sol.", es: "Arsenal–Real Madrid el miércoles por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-09-psv-atleticomadrid", competition: "UEFA Champions League", homeTeam: "PSV", awayTeam: "Atlético de Madrid", date: "2026-12-09", kickoffMadrid: "21:00", note: "League phase MD6, Philips Stadion; UEFA matchday 6 fixtures 9 Dec 2026 21:00 CET (read 2026-12-01); channel not named", line: { en: "PSV v Atlético de Madrid on Wednesday night: Champions League live on our screens near Sol.", es: "PSV–Atlético de Madrid el miércoles por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-09-liverpool-porto", competition: "UEFA Champions League", homeTeam: "Liverpool", awayTeam: "Porto", date: "2026-12-09", kickoffMadrid: "21:00", note: "League phase MD6, Anfield; UEFA matchday 6 fixtures 9 Dec 2026 21:00 CET (read 2026-12-01); channel not named", line: { en: "Liverpool v Porto on Wednesday night: Champions League live on our screens near Sol.", es: "Liverpool–Porto el miércoles por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-11-28-madrid-alaves", competition: "LaLiga", homeTeam: "Real Madrid", awayTeam: "Alavés", date: "2026-11-28", kickoffMadrid: "21:00", note: "J14, Bernabéu; laliga.com gameweek-14 2026-11-28T20:00Z = 21:00 CET (read 2026-11-19); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues)", line: { en: "Real Madrid v Alavés on Saturday night at the Bernabéu: watch LaLiga live at an Irish pub near Sol.", es: "Real Madrid–Alavés el sábado por la noche en el Bernabéu: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-28-palmeiras-estudiantes", competition: "Copa Libertadores", homeTeam: "Palmeiras", awayTeam: "Estudiantes de La Plata", date: "2026-11-28", kickoffMadrid: "21:00", note: "Final, Estadio Centenario (Montevideo); conmebol.com 25 Nov 2026 «17:00h (hora local)» = 21:00 CET, afa.com.ar agenda 17.00; channel not named; DG order 27 Nov 2026 12:06 (LIVE alongside Real Madrid–Alavés)", line: { en: "Copa Libertadores final on Saturday night: Palmeiras v Estudiantes live on our screens near Sol. Both sets of fans welcome, before and after.", es: "Final de la Copa Libertadores el sábado por la noche: Palmeiras–Estudiantes en directo en nuestras pantallas junto a Sol. Las dos aficiones, bienvenidas antes y después." }, fanLine: { lang: "pt", text: "Final da Libertadores ao vivo nas nossas telas, perto da Puerta del Sol." } },
  { id: "2026-11-28-ucla-usc", competition: "NCAA Football", homeTeam: "UCLA", awayTeam: "USC", date: "2026-11-28", kickoffMadrid: "21:30", note: "College football, Rose Bowl (Pasadena); uclabruins.com + usctrojans.com 2026 schedules Sat Nov 28 12:30 PM PST = 21:30 CET (read 2026-11-28); channel not named; owner confirms LIVE 28 Nov 2026", line: { en: "UCLA v USC, college football from the Rose Bowl, Saturday 28 November, 21:30: live on our screens near Sol.", es: "UCLA–USC, fútbol americano universitario desde el Rose Bowl, sábado 28 de noviembre, 21:30: en directo en nuestras pantallas junto a Sol." } },
  // MotoGP Valencia (season finale), Circuit Ricardo Tormo: https://www.motogp.com/en/news/2026/11/25/time-schedule-motul-grand-prix-of-valencia/1268060
  // (local time UTC+1 = Madrid; read 2026-11-27). Sat 28 doors 14:00 (exception), Sun doors 14:00 = race start.
  { id: "2026-11-28-valencia-gp-sprint", competition: "MotoGP", homeTeam: "Valencia Grand Prix", awayTeam: "", title: { en: "Valencia Grand Prix – Tissot Sprint", es: "Gran Premio de la Comunitat Valenciana – Tissot Sprint" }, date: "2026-11-28", kickoffMadrid: "15:00", note: "Season finale, Ricardo Tormo; motogp.com time schedule Sat 28 Nov 15:00 UTC+1 = 15:00 CET (read 2026-11-27); channel not named; LIVE: owner order 26 Nov 2026 11:13; DG 27 Nov", line: { en: "MotoGP Tissot Sprint from Valencia on Saturday at 15:00: live on our screens near Sol.", es: "Tissot Sprint de MotoGP en Valencia el sábado a las 15:00: en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-11-29-valencia-gp-race", competition: "MotoGP", homeTeam: "Valencia Grand Prix", awayTeam: "", title: { en: "Valencia Grand Prix – MotoGP race", es: "Gran Premio de la Comunitat Valenciana – carrera de MotoGP" }, date: "2026-11-29", kickoffMadrid: "14:00", listAsLiveScreening: false, note: "Season finale, Ricardo Tormo; motogp.com time schedule Sun 29 Nov 14:00 UTC+1 = 14:00 CET (read 2026-11-27); channel not named. P1 30 Nov 2026: not listed as a live screening — a customer found the door closed at 14:00 on Sun 29 Nov (habitual Sunday open). Kick-off kept on file.", line: { en: "MotoGP season finale in Valencia was on Sunday at 14:00, at Sunday opening. We do not list a live screening at the door at that hour.", es: "La última carrera de MotoGP en Valencia fue el domingo a las 14:00, a la hora de apertura dominical. No la anunciamos como emisión en directo en la puerta a esa hora." } },
  { id: "2026-11-29-qatar-gp", competition: "Formula 1", homeTeam: "Qatar Grand Prix", awayTeam: "", title: { en: "Qatar Grand Prix", es: "Gran Premio de Catar" }, date: "2026-11-29", kickoffMadrid: "17:00", note: "Lusail; formula1.com/en/racing/2026/qatar schema 'Race - Qatar Grand Prix' startDate 2026-11-29T16:00:00Z = 17:00 CET (read 2026-11-27); channel not named; LIVE: owner order 26 Nov 2026 11:13; DG order 27 Nov 09:45", line: { en: "Formula 1 Qatar Grand Prix on Sunday at 17:00: live on our screens near Sol.", es: "Gran Premio de Catar de Fórmula 1 el domingo a las 17:00: en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-11-29-arsenal-mancity", competition: "Premier League", homeTeam: "Arsenal", awayTeam: "Manchester City", date: "2026-11-29", kickoffMadrid: "17:30", note: "MW12; premierleague.com API fixture 129033 (read 2026-11-17) 16:30 GMT; DAZN", channel: "DAZN", line: { en: "Arsenal v Manchester City on Sunday afternoon: Premier League at an Irish pub near Sol.", es: "Arsenal–Manchester City el domingo por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-27-forest-chelsea", competition: "Premier League", homeTeam: "Nottingham Forest", awayTeam: "Chelsea", date: "2026-11-27", kickoffMadrid: "21:00", note: "MW12; premierleague.com API match 2645313 2026-11-27 20:00 GMT = 21:00 CET (read 2026-11-20); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Nottingham Forest v Chelsea on Friday night: Premier League at an Irish pub near Sol.", es: "Nottingham Forest–Chelsea el viernes por la noche: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-27-steelers-broncos", competition: "NFL", homeTeam: "Pittsburgh Steelers", awayTeam: "Denver Broncos", date: "2026-11-27", kickoffMadrid: "21:00", note: "Acrisure Stadium; ESPN NFL scoreboard 2026-11-27T20:00Z = 21:00 CET (re-checked 2026-11-26); channel not named; daily rebuild step 0; LIVE: owner order 26 Nov 2026 11:13", line: { en: "Broncos at Steelers, NFL, Friday 27 November, 21:00: live on our screens near Sol.", es: "Broncos–Steelers, NFL, viernes 27 de noviembre, 21:00: en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-11-27-italy-fiji", competition: "Nations Championship", homeTeam: "Italy", awayTeam: "Fiji", date: "2026-11-27", kickoffMadrid: "17:40", note: "Nations Championship Finals Weekend, Twickenham; allianzstadiumtwickenham.com Fri 27 16:40 GMT = 17:40 CET (read 2026-11-22); owner 22 Nov 19:42 all six live on screens; channel not named", line: { en: "Italy v Fiji, Nations Championship Finals, Friday 27 November, 17:40 — live on our screens at O'Connell St near Sol.", es: "Italia–Fiyi, finales Nations Championship, viernes 27 de noviembre, 17:40 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-27-ireland-australia", competition: "Nations Championship", homeTeam: "Ireland", awayTeam: "Australia", date: "2026-11-27", kickoffMadrid: "21:10", note: "Nations Championship Finals Weekend, Twickenham; allianzstadiumtwickenham.com Fri 27 20:10 GMT = 21:10 CET (read 2026-11-22); owner 22 Nov 19:42 all six live on screens; channel not named", line: { en: "Ireland v Australia, Nations Championship Finals, Friday 27 November, 21:10 — live on our screens at O'Connell St near Sol.", es: "Irlanda–Australia, finales Nations Championship, viernes 27 de noviembre, 21:10 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-28-manutd-brentford", competition: "Premier League", homeTeam: "Manchester United", awayTeam: "Brentford", date: "2026-11-28", kickoffMadrid: "16:00", note: "MW12; premierleague.com API match 2645312 2026-11-28 15:00 GMT = 16:00 CET (read 2026-11-20); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Manchester United v Brentford on Saturday afternoon: Premier League at an Irish pub near Sol.", es: "Manchester United–Brentford el sábado por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-22-steelers-eagles", competition: "NFL", homeTeam: "Philadelphia Eagles", awayTeam: "Pittsburgh Steelers", date: "2026-11-22", kickoffMadrid: "19:00", note: "Week 12; ESPN NFL scoreboard 2026-11-22T18:00Z = 19:00 CET (read 2026-11-21); in-pub screens TBC; channel not named; daily rebuild step 0", tbc: true, line: { en: "Steelers at Eagles, NFL, Sunday 22 November, 19:00. Ask at the bar near Sol.", es: "Steelers–Eagles, NFL, domingo 22 de noviembre, 19:00. Pregunta en barra junto a Sol." } },
  { id: "2026-11-22-raiders-broncos", competition: "NFL", homeTeam: "Denver Broncos", awayTeam: "Las Vegas Raiders", date: "2026-11-22", kickoffMadrid: "22:25", note: "Week 12; ESPN NFL scoreboard 2026-11-22T21:25Z = 22:25 CET (read 2026-11-21); in-pub screens TBC; channel not named; daily rebuild step 0", tbc: true, line: { en: "Raiders at Broncos, NFL, Sunday 22 November, 22:25. Ask at the bar near Sol.", es: "Raiders–Broncos, NFL, domingo 22 de noviembre, 22:25. Pregunta en barra junto a Sol." } },
  { id: "2026-11-28-atletico-elche", competition: "LaLiga", homeTeam: "Elche", awayTeam: "Atlético de Madrid", date: "2026-11-28", kickoffMadrid: "18:30", note: "J14; ESPN esp.1 scoreboard 2026-11-28T17:30Z = 18:30 CET (read 2026-11-21); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); daily rebuild step 0", line: { en: "Elche v Atlético on Saturday evening: LaLiga live at an Irish pub near Sol.", es: "Elche–Atlético el sábado por la tarde: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-28-ipswich-villa", competition: "Premier League", homeTeam: "Ipswich", awayTeam: "Aston Villa", date: "2026-11-28", kickoffMadrid: "18:30", note: "MW12; premierleague.com API 2026-11-28 17:30 GMT = 18:30 CET (read 2026-11-21); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Ipswich v Aston Villa on Saturday evening: Premier League at an Irish pub near Sol.", es: "Ipswich–Aston Villa el sábado por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-11-28-wales-japan", competition: "Nations Championship", homeTeam: "Wales", awayTeam: "Japan", date: "2026-11-28", kickoffMadrid: "14:10", note: "Nations Championship Finals Weekend, Twickenham; allianzstadiumtwickenham.com Sat 28 13:10 GMT = 14:10 CET (read 2026-11-22); owner 22 Nov 19:42 all six live on screens; channel not named", line: { en: "Wales v Japan, Nations Championship Finals, Saturday 28 November, 14:10 — live on our screens at O'Connell St near Sol.", es: "Gales–Japón, finales Nations Championship, sábado 28 de noviembre, 14:10 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-28-england-newzealand", competition: "Nations Championship", homeTeam: "England", awayTeam: "New Zealand", date: "2026-11-28", kickoffMadrid: "17:40", note: "Nations Championship Finals Weekend, Twickenham; allianzstadiumtwickenham.com Sat 28 16:40 GMT = 17:40 CET (read 2026-11-22); owner 22 Nov 19:42 all six live on screens; channel not named", line: { en: "England v New Zealand, Nations Championship Finals, Saturday 28 November, 17:40 — live on our screens at O'Connell St near Sol.", es: "Inglaterra–Nueva Zelanda, finales Nations Championship, sábado 28 de noviembre, 17:40 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-29-deportivo-barcelona", competition: "LaLiga", homeTeam: "Deportivo", awayTeam: "Barcelona", date: "2026-11-29", kickoffMadrid: "16:15", note: "J14; ESPN esp.1 scoreboard 2026-11-29T15:15Z = 16:15 CET (read 2026-11-22); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); daily rebuild step 0", line: { en: "Deportivo v Barcelona on Sunday afternoon: LaLiga live at an Irish pub near Sol.", es: "Deportivo–Barcelona el domingo por la tarde: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-france-southafrica-rugby", competition: "Nations Championship", homeTeam: "France", awayTeam: "South Africa", date: "2026-11-29", kickoffMadrid: "17:40", note: "Nations Championship Final, Twickenham; allianzstadiumtwickenham.com Sun 29 16:40 GMT = 17:40 CET (read 2026-11-22); owner 22 Nov 19:42 all six live on screens; channel not named", line: { en: "France v South Africa, Nations Championship final, Sunday 29 November, 17:40 — live on our screens at O'Connell St near Sol.", es: "Francia–Sudáfrica, final del Nations Championship, domingo 29 de noviembre, 17:40 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-29-scotland-argentina", competition: "Nations Championship", homeTeam: "Scotland", awayTeam: "Argentina", date: "2026-11-29", kickoffMadrid: "14:10", note: "Nations Championship Finals Weekend, Twickenham; allianzstadiumtwickenham.com Sun 29 13:10 GMT = 14:10 CET (read 2026-11-22); owner 22 Nov 19:42 all six live on screens; channel not named", line: { en: "Scotland v Argentina, Nations Championship Finals, Sunday 29 November, 14:10 — live on our screens at O'Connell St near Sol.", es: "Escocia–Argentina, finales Nations Championship, domingo 29 de noviembre, 14:10 — en directo en nuestras pantallas en O'Connell St junto a Sol." } },
  { id: "2026-11-29-celta-villarreal", competition: "LaLiga", homeTeam: "Celta", awayTeam: "Villarreal", date: "2026-11-29", kickoffMadrid: "18:30", note: "J14; ESPN esp.1 scoreboard 2026-11-29T17:30Z = 18:30 CET (read 2026-11-22); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); daily rebuild step 0", line: { en: "Celta v Villarreal on Sunday evening: LaLiga live at an Irish pub near Sol.", es: "Celta–Villarreal el domingo por la tarde: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-realsociedad-sevilla", competition: "LaLiga", homeTeam: "Real Sociedad", awayTeam: "Sevilla", date: "2026-11-29", kickoffMadrid: "21:00", note: "J14; ESPN esp.1 scoreboard 2026-11-29T20:00Z = 21:00 CET (read 2026-11-22); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); daily rebuild step 0", line: { en: "Real Sociedad v Sevilla on Sunday night: LaLiga live at an Irish pub near Sol.", es: "Real Sociedad–Sevilla el domingo por la noche: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-seahawks-49ers", competition: "NFL", homeTeam: "San Francisco 49ers", awayTeam: "Seattle Seahawks", date: "2026-11-29", kickoffMadrid: "22:25", note: "Week 13; ESPN NFL scoreboard 2026-11-29T21:25Z = 22:25 CET (read 2026-11-22); channel not named; daily rebuild step 0; LIVE: owner order 26 Nov 2026 11:13", line: { en: "Seahawks at 49ers, NFL, Sunday 29 November, 22:25: live on our screens near Sol.", es: "Seahawks–49ers, NFL, domingo 29 de noviembre, 22:25: en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-11-30-espanyol-getafe", competition: "LaLiga", homeTeam: "Espanyol", awayTeam: "Getafe", date: "2026-11-30", kickoffMadrid: "21:00", note: "J14; ESPN esp.1 scoreboard 2026-11-30T20:00Z = 21:00 CET (read 2026-11-23); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); daily rebuild step 0", line: { en: "Espanyol v Getafe on Monday night: LaLiga live at an Irish pub near Sol.", es: "Espanyol–Getafe el lunes por la noche: LaLiga en directo en un pub irlandés junto a Sol." } },

  // Weekly check 2026-11-22 (DG: week Mon 23–Sun 29 Nov). Every in-hours football
  // match Confirmed. Official sources re-read today: match.uefa.com (UCL/UEL/UECL),
  // premierleague.com API MW11/MW12, apim.laliga.com J13/J14 + laliga.com gameweeks.
  // Removed: Everton–Liverpool Sun 29 13:00 (premierleague.com match 2645308, 12:00 GMT;
  // Sunday doors 14:00). Not added: Real Betis–Rayo Vallecano Sat 28 14:00 (Sat doors 15:00);
  // Kairat Almaty–Mjällby Thu 26 16:30 (Thu doors 18:00). No new NFL or basketball; rugby
  // from dc3cfcc and 46fc0d4 left unchanged.
  { id: "2026-11-23-brentford-everton", competition: "Premier League", homeTeam: "Brentford", awayTeam: "Everton", date: "2026-11-23", kickoffMadrid: "21:00", note: "MW11; premierleague.com API match 2645297 2026-11-23 20:00:00 = 21:00 CET (read 2026-11-22); https://www.premierleague.com/en/match/2645297; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Brentford v Everton on Monday night: Premier League live at an Irish pub near Sol.", es: "Brentford–Everton el lunes por la noche: Premier League en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-23-levante-elche", competition: "LaLiga", homeTeam: "Levante", awayTeam: "Elche", date: "2026-11-23", kickoffMadrid: "21:00", note: "J13; apim.laliga.com/public-service/api/v1/matches 2026-11-23T20:00:00+00:00 = 21:00 CET (read 2026-11-22); https://www.laliga.com/partido/temporada-2026-2027-laliga-ea-sports-levante-ud-elche-cf-13; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Levante v Elche on Monday night: LaLiga live at an Irish pub near Sol.", es: "Levante–Elche el lunes por la noche: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-bodo-lask", competition: "UEFA Champions League", homeTeam: "Bodø/Glimt", awayTeam: "LASK", date: "2026-11-24", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2049629 kickOffTime 2026-11-24T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049629/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Bodø/Glimt v LASK: Champions League at an Irish pub near Sol.", es: "Bodø/Glimt–LASK: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-galatasaray-astonvilla", competition: "UEFA Champions League", homeTeam: "Galatasaray", awayTeam: "Aston Villa", date: "2026-11-24", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2049631 kickOffTime 2026-11-24T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049631/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Galatasaray v Aston Villa: Champions League at an Irish pub near Sol.", es: "Galatasaray–Aston Villa: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-como-aek", competition: "UEFA Champions League", homeTeam: "Como", awayTeam: "AEK Athens", date: "2026-11-24", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2049633 kickOffTime 2026-11-24T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049633/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Como v AEK Athens: Champions League at an Irish pub near Sol.", es: "Como–AEK Athens: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-feyenoord-porto", competition: "UEFA Champions League", homeTeam: "Feyenoord", awayTeam: "Porto", date: "2026-11-24", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2049628 kickOffTime 2026-11-24T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049628/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Feyenoord v Porto: Champions League at an Irish pub near Sol.", es: "Feyenoord–Porto: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-rbleipzig-lens", competition: "UEFA Champions League", homeTeam: "RB Leipzig", awayTeam: "Lens", date: "2026-11-24", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2049630 kickOffTime 2026-11-24T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049630/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "RB Leipzig v Lens: Champions League at an Irish pub near Sol.", es: "RB Leipzig–Lens: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-24-slovan-realbetis", competition: "UEFA Champions League", homeTeam: "Slovan Bratislava", awayTeam: "Real Betis", date: "2026-11-24", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2049632 kickOffTime 2026-11-24T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049632/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Slovan Bratislava v Real Betis: Champions League at an Irish pub near Sol.", es: "Slovan Bratislava–Real Betis: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-sabah-barcelona", competition: "UEFA Champions League", homeTeam: "Sabah", awayTeam: "Barcelona", date: "2026-11-25", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2049642 kickOffTime 2026-11-25T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049642/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Sabah v Barcelona: Champions League at an Irish pub near Sol.", es: "Sabah–Barcelona: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-slavia-villarreal", competition: "UEFA Champions League", homeTeam: "Slavia Prague", awayTeam: "Villarreal", date: "2026-11-25", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2049641 kickOffTime 2026-11-25T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049641/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Slavia Prague v Villarreal: Champions League at an Irish pub near Sol.", es: "Slavia Prague–Villarreal: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-inter-stuttgart", competition: "UEFA Champions League", homeTeam: "Inter", awayTeam: "Stuttgart", date: "2026-11-25", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2049635 kickOffTime 2026-11-25T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049635/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Inter v Stuttgart: Champions League at an Irish pub near Sol.", es: "Inter–Stuttgart: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-psg-roma", competition: "UEFA Champions League", homeTeam: "Paris Saint-Germain", awayTeam: "Roma", date: "2026-11-25", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2049634 kickOffTime 2026-11-25T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049634/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Paris Saint-Germain v Roma: Champions League at an Irish pub near Sol.", es: "Paris Saint-Germain–Roma: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-25-shakhtar-fenerbahce", competition: "UEFA Champions League", homeTeam: "Shakhtar Donetsk", awayTeam: "Fenerbahçe", date: "2026-11-25", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2049640 kickOffTime 2026-11-25T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefachampionsleague/match/2049640/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Shakhtar Donetsk v Fenerbahçe: Champions League at an Irish pub near Sol.", es: "Shakhtar Donetsk–Fenerbahçe: Champions League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-ajax-thun", competition: "UEFA Conference League", homeTeam: "Ajax", awayTeam: "Thun", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050364 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050364/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Ajax v Thun: Conference League at an Irish pub near Sol.", es: "Ajax–Thun: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-besiktas-beersheva", competition: "UEFA Europa League", homeTeam: "Beşiktaş", awayTeam: "Hapoel Beer-Sheva", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050143 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050143/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Beşiktaş v Hapoel Beer-Sheva: Europa League at an Irish pub near Sol.", es: "Beşiktaş–Hapoel Beer-Sheva: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-brann-aarhus", competition: "UEFA Conference League", homeTeam: "Brann", awayTeam: "AGF Aarhus", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050370 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050370/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Brann v AGF Aarhus: Conference League at an Irish pub near Sol.", es: "Brann–AGF Aarhus: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-brighton-craiova", competition: "UEFA Conference League", homeTeam: "Brighton", awayTeam: "Universitatea Craiova", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050368 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050368/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Brighton v Universitatea Craiova: Conference League at an Irish pub near Sol.", es: "Brighton–Universitatea Craiova: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-dinamo-leverkusen", competition: "UEFA Europa League", homeTeam: "Dinamo Zagreb", awayTeam: "Bayer Leverkusen", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050136 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050136/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Dinamo Zagreb v Bayer Leverkusen: Europa League at an Irish pub near Sol.", es: "Dinamo Zagreb–Bayer Leverkusen: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-egnatia-lincoln", competition: "UEFA Conference League", homeTeam: "Egnatia", awayTeam: "Lincoln Red Imps", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050380 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050380/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Egnatia v Lincoln Red Imps: Conference League at an Irish pub near Sol.", es: "Egnatia–Lincoln Red Imps: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-hearts-monaco", competition: "UEFA Conference League", homeTeam: "Hearts", awayTeam: "Monaco", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050371 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050371/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Hearts v Monaco: Conference League at an Irish pub near Sol.", es: "Hearts–Monaco: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-iberia-getafe", competition: "UEFA Conference League", homeTeam: "Iberia 1999 Tbilisi", awayTeam: "Getafe", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050379 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050379/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Iberia 1999 Tbilisi v Getafe: Conference League at an Irish pub near Sol.", es: "Iberia 1999 Tbilisi–Getafe: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-jablonec-lugano", competition: "UEFA Conference League", homeTeam: "Jablonec", awayTeam: "Lugano", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050374 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050374/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Jablonec v Lugano: Conference League at an Irish pub near Sol.", es: "Jablonec–Lugano: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-kaunozalgiris-riga", competition: "UEFA Conference League", homeTeam: "Kauno Žalgiris", awayTeam: "Riga", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050378 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050378/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Kauno Žalgiris v Riga: Conference League at an Irish pub near Sol.", es: "Kauno Žalgiris–Riga: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-marseille-levski", competition: "UEFA Europa League", homeTeam: "Marseille", awayTeam: "Levski Sofia", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050132 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050132/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Marseille v Levski Sofia: Europa League at an Irish pub near Sol.", es: "Marseille–Levski Sofia: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-pafos-midtjylland", competition: "UEFA Conference League", homeTeam: "Pafos", awayTeam: "Midtjylland", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050367 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050367/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Pafos v Midtjylland: Conference League at an Irish pub near Sol.", es: "Pafos–Midtjylland: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-salzburg-ararat", competition: "UEFA Europa League", homeTeam: "Salzburg", awayTeam: "Ararat-Armenia", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050137 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050137/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Salzburg v Ararat-Armenia: Europa League at an Irish pub near Sol.", es: "Salzburg–Ararat-Armenia: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-usg-lechpoznan", competition: "UEFA Europa League", homeTeam: "Union Saint-Gilloise", awayTeam: "Lech Poznań", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050135 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050135/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Union Saint-Gilloise v Lech Poznań: Europa League at an Irish pub near Sol.", es: "Union Saint-Gilloise–Lech Poznań: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-plzen-benfica", competition: "UEFA Europa League", homeTeam: "Viktoria Plzeň", awayTeam: "Benfica", date: "2026-11-26", kickoffMadrid: "18:45", note: "League phase MD5; match.uefa.com/v5 id 2050134 kickOffTime 2026-11-26T17:45:00Z = 18:45 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050134/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Viktoria Plzeň v Benfica: Europa League at an Irish pub near Sol.", es: "Viktoria Plzeň–Benfica: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-borac-atalanta", competition: "UEFA Conference League", homeTeam: "Borac Banja Luka", awayTeam: "Atalanta", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050369 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050369/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Borac Banja Luka v Atalanta: Conference League at an Irish pub near Sol.", es: "Borac Banja Luka–Atalanta: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-braga-kups", competition: "UEFA Conference League", homeTeam: "Braga", awayTeam: "KuPS Kuopio", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050363 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050363/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Braga v KuPS Kuopio: Conference League at an Irish pub near Sol.", es: "Braga–KuPS Kuopio: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-cskasofia-trabzonspor", competition: "UEFA Conference League", homeTeam: "CSKA Sofia", awayTeam: "Trabzonspor", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050377 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050377/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "CSKA Sofia v Trabzonspor: Conference League at an Irish pub near Sol.", es: "CSKA Sofia–Trabzonspor: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-ferencvaros-celje", competition: "UEFA Europa League", homeTeam: "Ferencváros", awayTeam: "Celje", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050133 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050133/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Ferencváros v Celje: Europa League at an Irish pub near Sol.", es: "Ferencváros–Celje: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-freiburg-twente", competition: "UEFA Conference League", homeTeam: "Freiburg", awayTeam: "Twente", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050365 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050365/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Freiburg v Twente: Conference League at an Irish pub near Sol.", es: "Freiburg–Twente: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-gent-crvenazvezda", competition: "UEFA Conference League", homeTeam: "Gent", awayTeam: "Crvena Zvezda", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050366 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050366/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Gent v Crvena Zvezda: Conference League at an Irish pub near Sol.", es: "Gent–Crvena Zvezda: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-hajduk-sinttruiden", competition: "UEFA Conference League", homeTeam: "Hajduk Split", awayTeam: "Sint-Truiden", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050373 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050373/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Hajduk Split v Sint-Truiden: Conference League at an Irish pub near Sol.", es: "Hajduk Split–Sint-Truiden: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-hoffenheim-sturmgraz", competition: "UEFA Europa League", homeTeam: "Hoffenheim", awayTeam: "Sturm Graz", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050142 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050142/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Hoffenheim v Sturm Graz: Europa League at an Irish pub near Sol.", es: "Hoffenheim–Sturm Graz: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-interescaldes-copenhagen", competition: "UEFA Conference League", homeTeam: "Inter Club d'Escaldes", awayTeam: "Copenhagen", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050376 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050376/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Inter Club d'Escaldes v Copenhagen: Conference League at an Irish pub near Sol.", es: "Inter Club d'Escaldes–Copenhagen: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-juventus-omonia", competition: "UEFA Europa League", homeTeam: "Juventus", awayTeam: "Omonia", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050129 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050129/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Juventus v Omonia: Europa League at an Irish pub near Sol.", es: "Juventus–Omonia: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-lyon-lillestrom", competition: "UEFA Europa League", homeTeam: "Lyon", awayTeam: "Lillestrøm", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050130 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050130/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Lyon v Lillestrøm: Europa League at an Irish pub near Sol.", es: "Lyon–Lillestrøm: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-nec-rennes", competition: "UEFA Europa League", homeTeam: "NEC Nijmegen", awayTeam: "Rennes", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050145 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050145/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "NEC Nijmegen v Rennes: Europa League at an Irish pub near Sol.", es: "NEC Nijmegen–Rennes: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-nordsjaelland-panathinaikos", competition: "UEFA Conference League", homeTeam: "Nordsjælland", awayTeam: "Panathinaikos", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050375 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaconferenceleague/match/2050375/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Nordsjælland v Panathinaikos: Conference League at an Irish pub near Sol.", es: "Nordsjælland–Panathinaikos: Conference League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-ofi-anderlecht", competition: "UEFA Europa League", homeTeam: "OFI Crete", awayTeam: "Anderlecht", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050146 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050146/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "OFI Crete v Anderlecht: Europa League at an Irish pub near Sol.", es: "OFI Crete–Anderlecht: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-sparta-azalkmaar", competition: "UEFA Europa League", homeTeam: "Sparta Prague", awayTeam: "AZ Alkmaar", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050138 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050138/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Sparta Prague v AZ Alkmaar: Europa League at an Irish pub near Sol.", es: "Sparta Prague–AZ Alkmaar: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-sunderland-jagiellonia", competition: "UEFA Europa League", homeTeam: "Sunderland", awayTeam: "Jagiellonia", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050140 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050140/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Sunderland v Jagiellonia: Europa League at an Irish pub near Sol.", es: "Sunderland–Jagiellonia: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-26-torreense-celtic", competition: "UEFA Europa League", homeTeam: "Torreense", awayTeam: "Celtic", date: "2026-11-26", kickoffMadrid: "21:00", note: "League phase MD5; match.uefa.com/v5 id 2050144 kickOffTime 2026-11-26T20:00:00Z = 21:00 CET (read 2026-11-22); https://www.uefa.com/uefaeuropaleague/match/2050144/; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Torreense v Celtic: Europa League at an Irish pub near Sol.", es: "Torreense–Celtic: Europa League en un pub irlandés junto a Sol." } },
  { id: "2026-11-27-levante-racing", competition: "LaLiga", homeTeam: "Levante", awayTeam: "Racing Santander", date: "2026-11-27", kickoffMadrid: "21:00", note: "J14; apim.laliga.com/public-service/api/v1/matches 2026-11-27T20:00:00+00:00 = 21:00 CET (read 2026-11-22); https://www.laliga.com/partido/temporada-2026-2027-laliga-ea-sports-levante-ud-r-racing-club-14; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Levante v Racing Santander on Friday night: LaLiga live at an Irish pub near Sol.", es: "Levante–Racing Santander el viernes por la noche: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-28-leeds-coventry", competition: "Premier League", homeTeam: "Leeds", awayTeam: "Coventry City", date: "2026-11-28", kickoffMadrid: "16:00", note: "MW12; premierleague.com API match 2645311 2026-11-28 15:00:00 = 16:00 CET (read 2026-11-22); https://www.premierleague.com/en/match/2645311; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Leeds v Coventry City on Saturday afternoon: Premier League live at an Irish pub near Sol.", es: "Leeds–Coventry City el sábado por la tarde: Premier League en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-28-malaga-athletic", competition: "LaLiga", homeTeam: "Málaga", awayTeam: "Athletic Club", date: "2026-11-28", kickoffMadrid: "16:15", note: "J14; apim.laliga.com/public-service/api/v1/matches 2026-11-28T15:15:00+00:00 = 16:15 CET (read 2026-11-22); https://www.laliga.com/partido/temporada-2026-2027-laliga-ea-sports-malaga-cf-athletic-club-14; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Málaga v Athletic Club on Saturday afternoon: LaLiga live at an Irish pub near Sol.", es: "Málaga–Athletic Club el sábado por la tarde: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-valencia-osasuna", competition: "LaLiga", homeTeam: "Valencia", awayTeam: "Osasuna", date: "2026-11-29", kickoffMadrid: "14:00", note: "J14; apim.laliga.com/public-service/api/v1/matches 2026-11-29T13:00:00+00:00 = 14:00 CET (read 2026-11-22); https://www.laliga.com/partido/temporada-2026-2027-laliga-ea-sports-valencia-cf-ca-osasuna-14; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Valencia v Osasuna on Sunday afternoon: LaLiga live at an Irish pub near Sol.", es: "Valencia–Osasuna el domingo por la tarde: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-brighton-newcastle", competition: "Premier League", homeTeam: "Brighton", awayTeam: "Newcastle United", date: "2026-11-29", kickoffMadrid: "15:05", note: "MW12; premierleague.com API match 2645306 2026-11-29 14:05:00 = 15:05 CET (read 2026-11-22); https://www.premierleague.com/en/match/2645306; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Brighton v Newcastle United on Sunday afternoon: Premier League live at an Irish pub near Sol.", es: "Brighton–Newcastle United el domingo por la tarde: Premier League en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-palace-hullcity", competition: "Premier League", homeTeam: "Crystal Palace", awayTeam: "Hull City", date: "2026-11-29", kickoffMadrid: "15:05", note: "MW12; premierleague.com API match 2645307 2026-11-29 14:05:00 = 15:05 CET (read 2026-11-22); https://www.premierleague.com/en/match/2645307; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Crystal Palace v Hull City on Sunday afternoon: Premier League live at an Irish pub near Sol.", es: "Crystal Palace–Hull City el domingo por la tarde: Premier League en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-fulham-bournemouth", competition: "Premier League", homeTeam: "Fulham", awayTeam: "Bournemouth", date: "2026-11-29", kickoffMadrid: "15:05", note: "MW12; premierleague.com API match 2645309 2026-11-29 14:05:00 = 15:05 CET (read 2026-11-22); https://www.premierleague.com/en/match/2645309; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Fulham v Bournemouth on Sunday afternoon: Premier League live at an Irish pub near Sol.", es: "Fulham–Bournemouth el domingo por la tarde: Premier League en directo en un pub irlandés junto a Sol." } },
  // DG order 26 Nov 2026: Atlético–Betis (J15) + Atlético–Valencia and Real Madrid–Osasuna (J16).
  // FUENTES-PARTIDOS-COMPARTIDAS.md not in agencia-digital-operaciones (main / PR #15 branch);
  // verified on laliga.com match pages __NEXT_DATA__ (read 2026-11-26). Sun doors 14:00.
  { id: "2026-12-06-atletico-betis", competition: "LaLiga", homeTeam: "Atlético Madrid", awayTeam: "Real Betis", date: "2026-12-06", kickoffMadrid: "21:00", note: "J15, Riyadh Air Metropolitano; laliga.com 2026-12-06T20:00:00+00:00 = 21:00 CET (read 2026-11-26); https://www.laliga.com/partido/temporada-2026-2027-laliga-ea-sports-atletico-de-madrid-real-betis-15; channel not named; DG order 26 Nov 2026", line: { en: "Betis fans travelling up from Sevilla: meet near Sol before the Metropolitano and come back after the final whistle.", es: "Béticos que suben desde Sevilla: quedad junto a Sol antes del Metropolitano y volved después del pitido final." } },
  { id: "2026-12-13-atletico-valencia", competition: "LaLiga", homeTeam: "Atlético Madrid", awayTeam: "Valencia", date: "2026-12-13", kickoffMadrid: "14:00", note: "J16, Riyadh Air Metropolitano; laliga.com 2026-12-13T13:00:00+00:00 = 14:00 CET (read 2026-11-26); https://www.laliga.com/partido/temporada-2026-2027-laliga-ea-sports-atletico-de-madrid-valencia-cf-16; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); Sunday doors 14:00 (owner via DG 30 Nov 2026 12:37).", line: { en: "Atlético v Valencia on Sunday at 14:00: live on our screens near Sol.", es: "Atlético–Valencia el domingo a las 14:00: en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-13-realmadrid-osasuna", competition: "LaLiga", homeTeam: "Real Madrid", awayTeam: "Osasuna", date: "2026-12-13", kickoffMadrid: "21:00", note: "J16, Bernabéu; laliga.com 2026-12-13T20:00:00+00:00 = 21:00 CET (read 2026-11-26); https://www.laliga.com/partido/temporada-2026-2027-laliga-ea-sports-real-madrid-ca-osasuna-16; channel not named; DG order 26 Nov 2026", line: { en: "Real Madrid v Osasuna on Sunday night: LaLiga live at an Irish pub near Sol.", es: "Real Madrid–Osasuna el domingo por la noche: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-11-29-sunderland-spurs", competition: "Premier League", homeTeam: "Sunderland", awayTeam: "Tottenham Hotspur", date: "2026-11-29", kickoffMadrid: "15:05", note: "MW12; premierleague.com API match 2645314 2026-11-29 14:05:00 = 15:05 CET (read 2026-11-22); https://www.premierleague.com/en/match/2645314; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); weekly check 23–29 Nov", line: { en: "Sunderland v Tottenham Hotspur on Sunday afternoon: Premier League live at an Irish pub near Sol.", es: "Sunderland–Tottenham Hotspur el domingo por la tarde: Premier League en directo en un pub irlandés junto a Sol." } },
  // Weekly audit 2026-10-18 ~09:40 Madrid (DG order: week Mon 19 – Sun 25 Oct, owner rule: every
  // broadcast match with the bar open, kickoff >= 60 min before close). Sources re-read today:
  // match.uefa.com (UCL/UEL/UECL), premierleague.com API, laliga.com API (J9/J10), ESPN NFL/NBA,
  // BBC Sport + planetrugby (URC R4, UK times +1 h), dragonsrfc.wales (Ospreys–Dragons moved to
  // 19:00 UK), formula1.com (US GP 15:00 CDT = 21:00 CET), api-live.euroleague.net (R7).
  // NOT added (bar closed / too late): UECL Kairat–Panathinaikos Thu 22 16:30; URC Bulls–Ulster
  // Sat 24 13:45; NBA Spurs–Thunder Wed 21 03:30, Thunder–Nuggets Fri 23 03:30 (after last kickoff).
  // DG 2026-10-18 09:23: NBA rows carry no channel; UECL/URC/Motherwell–Hearts no channel. Rayo–Elche
  // re-verified (apim.laliga.com + laliga.com club page): Sat 24 14:00 -> NOT added (Sat doors 16:00).
  // See /workspace/oconnell-agenda-semana-19-25/.
  { id: "2026-10-22-crvenazvezda-copenhagen", competition: "UEFA Conference League", homeTeam: "Crvena Zvezda", awayTeam: "Copenhagen", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-pafos-riga", competition: "UEFA Conference League", homeTeam: "Pafos", awayTeam: "Riga", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-trabzonspor-hearts", competition: "UEFA Conference League", homeTeam: "Trabzonspor", awayTeam: "Hearts", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-jablonec-brighton", competition: "UEFA Conference League", homeTeam: "Jablonec", awayTeam: "Brighton", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-nordsjaelland-cska", competition: "UEFA Conference League", homeTeam: "Nordsjælland", awayTeam: "CSKA Sofia", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-intescaldes-craiova", competition: "UEFA Conference League", homeTeam: "Inter Club d'Escaldes", awayTeam: "Universitatea Craiova", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-kaunozalgiris-brann", competition: "UEFA Conference League", homeTeam: "Kauno Žalgiris", awayTeam: "Brann", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-iberia-mjallby", competition: "UEFA Conference League", homeTeam: "Iberia 1999 Tbilisi", awayTeam: "Mjällby", date: "2026-10-22", kickoffMadrid: "18:45", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T16:45Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-braga-gent", competition: "UEFA Conference League", homeTeam: "Braga", awayTeam: "Gent", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-ajax-atalanta", competition: "UEFA Conference League", homeTeam: "Ajax", awayTeam: "Atalanta", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-monaco-freiburg", competition: "UEFA Conference League", homeTeam: "Monaco", awayTeam: "Freiburg", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-midtjylland-sinttruiden", competition: "UEFA Conference League", homeTeam: "Midtjylland", awayTeam: "Sint-Truiden", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-lincoln-twente", competition: "UEFA Conference League", homeTeam: "Lincoln Red Imps", awayTeam: "Twente", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-borac-kups", competition: "UEFA Conference League", homeTeam: "Borac Banja Luka", awayTeam: "KuPS Kuopio", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-aarhus-egnatia", competition: "UEFA Conference League", homeTeam: "AGF Aarhus", awayTeam: "Egnatia", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-22-thun-hajduk", competition: "UEFA Conference League", homeTeam: "Thun", awayTeam: "Hajduk Split", date: "2026-10-22", kickoffMadrid: "21:00", note: "League phase MD2; match.uefa.com 2026-10-18 (2026-10-22T19:00Z); Movistar Plus+ (UEFA club competitions)" },
  { id: "2026-10-23-cardiff-sharks", competition: "United Rugby Championship", homeTeam: "Cardiff", awayTeam: "Sharks", date: "2026-10-23", kickoffMadrid: "20:45", note: "Round 4, Cardiff Arms Park; BBC Sport + planetrugby 19:45 UK = 20:45 CEST; S4C + Premier Sports" },
  { id: "2026-10-23-connacht-zebre", competition: "United Rugby Championship", homeTeam: "Connacht", awayTeam: "Zebre Parma", date: "2026-10-23", kickoffMadrid: "20:45", note: "Round 4, Galway; BBC Sport + connachtrugby.ie 19:45 IST = 20:45 CEST; Premier Sports" },
  { id: "2026-10-23-edinburgh-lions", competition: "United Rugby Championship", homeTeam: "Edinburgh", awayTeam: "Lions", date: "2026-10-23", kickoffMadrid: "20:45", note: "Round 4, Hive Stadium; BBC Sport + planetrugby 19:45 UK = 20:45 CEST; Premier Sports" },
  { id: "2026-10-24-benetton-glasgow", competition: "United Rugby Championship", homeTeam: "Benetton", awayTeam: "Glasgow Warriors", date: "2026-10-24", kickoffMadrid: "16:00", note: "Round 4, Treviso; BBC Sport + planetrugby 15:00 UK = 16:00 CEST; Premier Sports" },
  { id: "2026-10-24-stormers-scarlets", competition: "United Rugby Championship", homeTeam: "Stormers", awayTeam: "Scarlets", date: "2026-10-24", kickoffMadrid: "16:00", note: "Round 4, Cape Town; BBC Sport + planetrugby + news24 15:00 UK = 16:00 CEST; Premier Sports" },
  { id: "2026-10-24-ospreys-dragons", competition: "United Rugby Championship", homeTeam: "Ospreys", awayTeam: "Dragons", date: "2026-10-24", kickoffMadrid: "20:00", note: "Round 4, St Helen's; dragonsrfc.wales: moved to 19:00 UK (was 19:45) = 20:00 CEST; S4C host + Premier Sports" },
  { id: "2026-10-25-united-states-gp", competition: "Formula 1", homeTeam: "United States Grand Prix", awayTeam: "", date: "2026-10-25", kickoffMadrid: "21:00", note: "Austin COTA; formula1.com 15:00 CDT = 20:00 UTC = 21:00 CET (Madrid clocks back 25 Oct 03:00); DAZN F1. Qualifying Sat 24 23:00 CEST not listed (races only)" },
  { id: "2026-10-22-maccabi-realmadrid", competition: "EuroLeague", homeTeam: "Maccabi Tel Aviv", awayTeam: "Real Madrid", date: "2026-10-22", kickoffMadrid: "20:05", note: "R7, played in Belgrade; api-live.euroleague.net + realmadrid.com 20:05; Movistar Plus+ ficha" },
  { id: "2026-10-22-panathinaikos-baskonia", competition: "EuroLeague", homeTeam: "Panathinaikos", awayTeam: "Baskonia", date: "2026-10-22", kickoffMadrid: "20:15", note: "R7; api-live.euroleague.net 18:15Z = 20:15 CEST; Movistar Plus+ (EuroLeague)" },
  { id: "2026-10-22-olimpia-barcelona", competition: "EuroLeague", homeTeam: "Olimpia Milano", awayTeam: "Barcelona", date: "2026-10-22", kickoffMadrid: "20:30", note: "R7; api-live.euroleague.net 18:30Z = 20:30 CEST; Movistar Plus+ (EuroLeague)" },
  { id: "2026-10-23-paris-valencia", competition: "EuroLeague", homeTeam: "Paris Basketball", awayTeam: "Valencia Basket", date: "2026-10-23", kickoffMadrid: "20:45", note: "R7; api-live.euroleague.net 18:45Z = 20:45 CEST; Movistar Plus+ (EuroLeague)" },
  { id: "2026-10-20-pistons-celtics", competition: "NBA", homeTeam: "Detroit Pistons", awayTeam: "Boston Celtics", date: "2026-10-20", kickoffMadrid: "21:00", note: "Opening night, 3 p.m. ET (nba.com + ESPN) = 21:00 CEST; time verified nba.com/ESPN; venue open, kickoff >= 60 min before close" },
  { id: "2026-10-21-knicks-76ers", competition: "NBA", homeTeam: "New York Knicks", awayTeam: "Philadelphia 76ers", date: "2026-10-21", kickoffMadrid: "01:00", note: "Tue 20 night, 7 p.m. ET (nba.com + ESPN) = 01:00 CEST; time verified nba.com/ESPN; venue open, kickoff >= 60 min before close" },
  { id: "2026-10-22-heat-timberwolves", competition: "NBA", homeTeam: "Miami Heat", awayTeam: "Minnesota Timberwolves", date: "2026-10-22", kickoffMadrid: "01:30", note: "Wed 21 night, 7:30 p.m. ET (nba.com + ESPN) = 01:30 CEST; time verified nba.com/ESPN; venue open, kickoff >= 60 min before close" },
  { id: "2026-10-23-76ers-cavaliers", competition: "NBA", homeTeam: "Philadelphia 76ers", awayTeam: "Cleveland Cavaliers", date: "2026-10-23", kickoffMadrid: "01:00", note: "Thu 22 night, 7 p.m. ET (nba.com + ESPN) = 01:00 CEST; time verified nba.com/ESPN; venue open, kickoff >= 60 min before close" },
  { id: "2026-10-25-hornets-heat", competition: "NBA", homeTeam: "Charlotte Hornets", awayTeam: "Miami Heat", date: "2026-10-25", kickoffMadrid: "00:00", note: "Sat 24 night, 6 p.m. ET (ESPN) = 00:00 CEST; time verified nba.com/ESPN; venue open, kickoff >= 60 min before close" },
  { id: "2026-10-26-76ers-pistons", competition: "NBA", homeTeam: "Philadelphia 76ers", awayTeam: "Detroit Pistons", date: "2026-10-26", kickoffMadrid: "00:30", note: "Sun 25 night, 7:30 p.m. EDT (ESPN) = 00:30 CET; time verified nba.com/ESPN; venue open, kickoff >= 60 min before close" },
  // Weekly agenda 2026-10-26 (DG order 25 Oct, Radar /workspace/radar/agenda-semana-2026-10-26.md, PARTIDOS VERIFICADOS only).
  { id: "2026-10-29-realmadrid-fenerbahce", competition: "EuroLeague", homeTeam: "Real Madrid", awayTeam: "Fenerbahçe", date: "2026-10-29", kickoffMadrid: "20:45", note: "R9, Movistar Arena; Radar 2026-10-26 VERIFICADO #58, EuroLeague feed 2026-10-29T19:45Z = 20:45 CET; ES channel not verified, not shown", line: { en: "Real Madrid v Fenerbahçe: EuroLeague night, live near Sol.", es: "Real Madrid–Fenerbahçe: noche de Euroliga, en directo cerca de Sol." } },
  { id: "2026-10-31-mexico-gp-qualifying", competition: "Formula 1", homeTeam: "Mexico City Grand Prix", awayTeam: "", title: { en: "Mexico City Grand Prix – Qualifying", es: "Gran Premio de la Ciudad de México – Clasificación" }, date: "2026-10-31", kickoffMadrid: "22:00", note: "Radar 2026-10-26 VERIFICADO #55; formula1.com 15:00 GMT-6 = 22:00 CET; Halloween night: broadcast only, no highlight" },
  { id: "2026-11-01-mexico-gp", competition: "Formula 1", homeTeam: "Mexico City Grand Prix", awayTeam: "", title: { en: "Mexico City Grand Prix", es: "Gran Premio de la Ciudad de México" }, date: "2026-11-01", kickoffMadrid: "21:00", note: "Radar 2026-10-26 VERIFICADO #56; formula1.com 14:00 GMT-6 = 21:00 CET", line: { en: "F1 in Mexico on Sunday night, before the Monday holiday in Madrid.", es: "La F1 en México el domingo por la noche, víspera del festivo en Madrid." } },
  // DG follow-up 25 Oct 09:17 (owner rule: all NFL + every major world event; date/time verified only): MLB World Series G3–G4 + NHL week 26 Oct–1 Nov inside venue hours. Sources: statsapi.mlb.com, api-web.nhle.com (UTC → CET). No channel named.
  { id: "2026-10-27-rays-brewers", competition: "MLB World Series", homeTeam: "Tampa Bay Rays", awayTeam: "Milwaukee Brewers", date: "2026-10-27", kickoffMadrid: "01:00", note: "Game 3; statsapi.mlb.com gamePk 849804 gameDate 2026-10-27T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #43; ES channel not verified, not shown" },
  { id: "2026-10-28-rays-brewers", competition: "MLB World Series", homeTeam: "Tampa Bay Rays", awayTeam: "Milwaukee Brewers", date: "2026-10-28", kickoffMadrid: "01:00", note: "Game 4; statsapi.mlb.com gamePk 849803 gameDate 2026-10-28T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #44; ES channel not verified, not shown" },
  { id: "2026-10-27-rangers-kings", competition: "NHL", homeTeam: "New York Rangers", awayTeam: "Los Angeles Kings", date: "2026-10-27", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020185 startTimeUTC 2026-10-26T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-27-flames-mapleleafs", competition: "NHL", homeTeam: "Calgary Flames", awayTeam: "Toronto Maple Leafs", date: "2026-10-27", kickoffMadrid: "01:30", note: "Regular season; api-web.nhle.com game 2026020186 startTimeUTC 2026-10-27T00:30:00Z = 01:30 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-flyers-bluejackets", competition: "NHL", homeTeam: "Philadelphia Flyers", awayTeam: "Columbus Blue Jackets", date: "2026-10-28", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020188 startTimeUTC 2026-10-27T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-hurricanes-bruins", competition: "NHL", homeTeam: "Carolina Hurricanes", awayTeam: "Boston Bruins", date: "2026-10-28", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020189 startTimeUTC 2026-10-28T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-blackhawks-kings", competition: "NHL", homeTeam: "Chicago Blackhawks", awayTeam: "Los Angeles Kings", date: "2026-10-28", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020190 startTimeUTC 2026-10-28T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-blues-canadiens", competition: "NHL", homeTeam: "St. Louis Blues", awayTeam: "Montréal Canadiens", date: "2026-10-28", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020191 startTimeUTC 2026-10-28T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-predators-islanders", competition: "NHL", homeTeam: "Nashville Predators", awayTeam: "New York Islanders", date: "2026-10-28", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020192 startTimeUTC 2026-10-28T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-stars-devils", competition: "NHL", homeTeam: "Dallas Stars", awayTeam: "New Jersey Devils", date: "2026-10-28", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020193 startTimeUTC 2026-10-28T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-jets-panthers", competition: "NHL", homeTeam: "Winnipeg Jets", awayTeam: "Florida Panthers", date: "2026-10-28", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020194 startTimeUTC 2026-10-28T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-28-mammoth-wild", competition: "NHL", homeTeam: "Utah Mammoth", awayTeam: "Minnesota Wild", date: "2026-10-28", kickoffMadrid: "02:00", note: "Regular season; api-web.nhle.com game 2026020195 startTimeUTC 2026-10-28T01:00:00Z = 02:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-29-capitals-flyers", competition: "NHL", homeTeam: "Washington Capitals", awayTeam: "Philadelphia Flyers", date: "2026-10-29", kickoffMadrid: "00:30", note: "Regular season; api-web.nhle.com game 2026020199 startTimeUTC 2026-10-28T23:30:00Z = 00:30 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-29-oilers-flames", competition: "NHL", homeTeam: "Edmonton Oilers", awayTeam: "Calgary Flames", date: "2026-10-29", kickoffMadrid: "01:30", note: "Regular season; api-web.nhle.com game 2026020200 startTimeUTC 2026-10-29T00:30:00Z = 01:30 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-29-avalanche-devils", competition: "NHL", homeTeam: "Colorado Avalanche", awayTeam: "New Jersey Devils", date: "2026-10-29", kickoffMadrid: "02:00", note: "Regular season; api-web.nhle.com game 2026020201 startTimeUTC 2026-10-29T01:00:00Z = 02:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-lightning-jets", competition: "NHL", homeTeam: "Tampa Bay Lightning", awayTeam: "Winnipeg Jets", date: "2026-10-30", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020204 startTimeUTC 2026-10-29T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-penguins-mammoth", competition: "NHL", homeTeam: "Pittsburgh Penguins", awayTeam: "Utah Mammoth", date: "2026-10-30", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020205 startTimeUTC 2026-10-29T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-hurricanes-bluejackets", competition: "NHL", homeTeam: "Carolina Hurricanes", awayTeam: "Columbus Blue Jackets", date: "2026-10-30", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020206 startTimeUTC 2026-10-29T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-redwings-blackhawks", competition: "NHL", homeTeam: "Detroit Red Wings", awayTeam: "Chicago Blackhawks", date: "2026-10-30", kickoffMadrid: "00:30", note: "Regular season; api-web.nhle.com game 2026020203 startTimeUTC 2026-10-29T23:30:00Z = 00:30 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-blues-bruins", competition: "NHL", homeTeam: "St. Louis Blues", awayTeam: "Boston Bruins", date: "2026-10-30", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020207 startTimeUTC 2026-10-30T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-predators-capitals", competition: "NHL", homeTeam: "Nashville Predators", awayTeam: "Washington Capitals", date: "2026-10-30", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020208 startTimeUTC 2026-10-30T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-stars-canadiens", competition: "NHL", homeTeam: "Dallas Stars", awayTeam: "Montréal Canadiens", date: "2026-10-30", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020209 startTimeUTC 2026-10-30T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-wild-islanders", competition: "NHL", homeTeam: "Minnesota Wild", awayTeam: "New York Islanders", date: "2026-10-30", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020210 startTimeUTC 2026-10-30T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-30-goldenknights-devils", competition: "NHL", homeTeam: "Vegas Golden Knights", awayTeam: "New Jersey Devils", date: "2026-10-30", kickoffMadrid: "23:00", note: "Regular season; api-web.nhle.com game 2026020214 startTimeUTC 2026-10-30T22:00:00Z = 23:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-panthers-jets", competition: "NHL", homeTeam: "Florida Panthers", awayTeam: "Winnipeg Jets", date: "2026-10-31", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020215 startTimeUTC 2026-10-30T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-flames-kraken", competition: "NHL", homeTeam: "Calgary Flames", awayTeam: "Seattle Kraken", date: "2026-10-31", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020216 startTimeUTC 2026-10-31T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-bruins-blackhawks", competition: "NHL", homeTeam: "Boston Bruins", awayTeam: "Chicago Blackhawks", date: "2026-10-31", kickoffMadrid: "18:00", note: "Regular season; api-web.nhle.com game 2026020217 startTimeUTC 2026-10-31T17:00:00Z = 18:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-redwings-blues", competition: "NHL", homeTeam: "Detroit Red Wings", awayTeam: "St. Louis Blues", date: "2026-10-31", kickoffMadrid: "18:00", note: "Regular season; api-web.nhle.com game 2026020218 startTimeUTC 2026-10-31T17:00:00Z = 18:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-predators-lightning", competition: "NHL", homeTeam: "Nashville Predators", awayTeam: "Tampa Bay Lightning", date: "2026-10-31", kickoffMadrid: "19:00", note: "Regular season; api-web.nhle.com game 2026020219 startTimeUTC 2026-10-31T18:00:00Z = 19:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-islanders-oilers", competition: "NHL", homeTeam: "New York Islanders", awayTeam: "Edmonton Oilers", date: "2026-10-31", kickoffMadrid: "19:00", note: "Regular season; api-web.nhle.com game 2026020220 startTimeUTC 2026-10-31T18:00:00Z = 19:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-kings-sabres", competition: "NHL", homeTeam: "Los Angeles Kings", awayTeam: "Buffalo Sabres", date: "2026-10-31", kickoffMadrid: "21:00", note: "Regular season; api-web.nhle.com game 2026020221 startTimeUTC 2026-10-31T20:00:00Z = 21:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-10-31-sharks-senators", competition: "NHL", homeTeam: "San Jose Sharks", awayTeam: "Ottawa Senators", date: "2026-10-31", kickoffMadrid: "21:00", note: "Regular season; api-web.nhle.com game 2026020222 startTimeUTC 2026-10-31T20:00:00Z = 21:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-01-canadiens-penguins", competition: "NHL", homeTeam: "Montréal Canadiens", awayTeam: "Pittsburgh Penguins", date: "2026-11-01", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020223 startTimeUTC 2026-10-31T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-01-canucks-mapleleafs", competition: "NHL", homeTeam: "Vancouver Canucks", awayTeam: "Toronto Maple Leafs", date: "2026-11-01", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020224 startTimeUTC 2026-10-31T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-01-stars-bluejackets", competition: "NHL", homeTeam: "Dallas Stars", awayTeam: "Columbus Blue Jackets", date: "2026-11-01", kickoffMadrid: "01:00", note: "Regular season; api-web.nhle.com game 2026020225 startTimeUTC 2026-11-01T00:00:00Z = 01:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-01-hurricanes-jets", competition: "NHL", homeTeam: "Carolina Hurricanes", awayTeam: "Winnipeg Jets", date: "2026-11-01", kickoffMadrid: "19:00", note: "Regular season; api-web.nhle.com game 2026020227 startTimeUTC 2026-11-01T18:00:00Z = 19:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-01-capitals-wild", competition: "NHL", homeTeam: "Washington Capitals", awayTeam: "Minnesota Wild", date: "2026-11-01", kickoffMadrid: "21:30", note: "Regular season; api-web.nhle.com game 2026020228 startTimeUTC 2026-11-01T20:30:00Z = 21:30 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-01-flyers-mammoth", competition: "NHL", homeTeam: "Philadelphia Flyers", awayTeam: "Utah Mammoth", date: "2026-11-01", kickoffMadrid: "22:00", note: "Regular season; api-web.nhle.com game 2026020229 startTimeUTC 2026-11-01T21:00:00Z = 22:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-02-rangers-oilers", competition: "NHL", homeTeam: "New York Rangers", awayTeam: "Edmonton Oilers", date: "2026-11-02", kickoffMadrid: "00:00", note: "Regular season; api-web.nhle.com game 2026020230 startTimeUTC 2026-11-01T23:00:00Z = 00:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  { id: "2026-11-02-ducks-senators", competition: "NHL", homeTeam: "Anaheim Ducks", awayTeam: "Ottawa Senators", date: "2026-11-02", kickoffMadrid: "02:00", note: "Regular season; api-web.nhle.com game 2026020231 startTimeUTC 2026-11-02T01:00:00Z = 02:00 CET; Radar 2026-10-26 VERIFICADO #51-53; ES channel not verified, not shown" },
  // Delta 2026-10-28 ~21:30 Madrid (DG order 28 Oct, audit /workspace/agenda-partidos-2026-10-29/AUDITORIA.md; owner rule:
  // all NFL + every major event, only date/time verified): EFL Cup Thu 29, PL Mon 2 + MW10, LaLiga Mon 2 + J12, UCL MD4 (17),
  // UEL MD4 Thu 5 (17), Spain–Uruguay rugby, F1 São Paulo quali + race. Not added (doors closed): Leeds–Tottenham Sat 7 13:30,
  // Málaga–Racing Sat 7 14:00, Rennes–Olympiacos (UEL) Wed 4 16:30. Evidence /workspace/agenda-partidos-2026-10-29/oconnell/.
  { id: "2026-10-29-everton-newcastle", competition: "EFL Cup", homeTeam: "Everton", awayTeam: "Newcastle", date: "2026-10-29", kickoffMadrid: "20:45", note: "Fourth round; ESPN API 2026-10-29T19:45Z + BBC Sport 19:45 UK = 20:45 CET (read 2026-10-28); DG/owner order 2026-10-28", line: { en: "Everton v Newcastle in the EFL Cup – Thursday night near Sol.", es: "Everton–Newcastle de la EFL Cup, el jueves por la noche junto a Sol." } },
  { id: "2026-11-02-newcastle-everton", competition: "Premier League", homeTeam: "Newcastle", awayTeam: "Everton", date: "2026-11-02", kickoffMadrid: "21:00", note: "MW9 Monday; premierleague.com API 20:00 GMT + BBC Sport = 21:00 CET (read 2026-10-28)" },
  { id: "2026-11-02-deportivo-osasuna", competition: "LaLiga", homeTeam: "RC Deportivo", awayTeam: "Osasuna", date: "2026-11-02", kickoffMadrid: "21:00", note: "J11 Monday; ESPN API 2026-11-02T20:00Z + BBC Sport = 21:00 CET (read 2026-10-28)" },
  { id: "2026-11-03-galatasaray-stuttgart", competition: "UEFA Champions League", homeTeam: "Galatasaray", awayTeam: "Stuttgart", date: "2026-11-03", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-03-shakhtardonetsk-sportingcp", competition: "UEFA Champions League", homeTeam: "Shakhtar Donetsk", awayTeam: "Sporting CP", date: "2026-11-03", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-03-barcelona-astonvilla", competition: "UEFA Champions League", homeTeam: "Barcelona", awayTeam: "Aston Villa", date: "2026-11-03", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-03-manchesterunited-roma", competition: "UEFA Champions League", homeTeam: "Manchester United", awayTeam: "Roma", date: "2026-11-03", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-03-villarreal-parissaintgermain", competition: "UEFA Champions League", homeTeam: "Villarreal", awayTeam: "Paris Saint-Germain", date: "2026-11-03", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-03-feyenoord-inter", competition: "UEFA Champions League", homeTeam: "Feyenoord", awayTeam: "Inter", date: "2026-11-03", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-03-bodglimt-lille", competition: "UEFA Champions League", homeTeam: "Bodø/Glimt", awayTeam: "Lille", date: "2026-11-03", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-03-lask-slovanbratislava", competition: "UEFA Champions League", homeTeam: "LASK", awayTeam: "Slovan Bratislava", date: "2026-11-03", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-04-aekathens-realmadrid", competition: "UEFA Champions League", homeTeam: "AEK Athens", awayTeam: "Real Madrid", date: "2026-11-04", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-04-fenerbahce-liverpool", competition: "UEFA Champions League", homeTeam: "Fenerbahçe", awayTeam: "Liverpool", date: "2026-11-04", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-04-borussiadortmund-realbetis", competition: "UEFA Champions League", homeTeam: "Borussia Dortmund", awayTeam: "Real Betis", date: "2026-11-04", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-04-rbleipzig-manchestercity", competition: "UEFA Champions League", homeTeam: "RB Leipzig", awayTeam: "Manchester City", date: "2026-11-04", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-04-slaviaprague-arsenal", competition: "UEFA Champions League", homeTeam: "Slavia Prague", awayTeam: "Arsenal", date: "2026-11-04", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-04-porto-napoli", competition: "UEFA Champions League", homeTeam: "Porto", awayTeam: "Napoli", date: "2026-11-04", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-04-psv-clubbrugge", competition: "UEFA Champions League", homeTeam: "PSV", awayTeam: "Club Brugge", date: "2026-11-04", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-04-lens-como", competition: "UEFA Champions League", homeTeam: "Lens", awayTeam: "Como", date: "2026-11-04", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-04-viking-sabah", competition: "UEFA Champions League", homeTeam: "Viking", awayTeam: "Sabah", date: "2026-11-04", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-acmilan-ferencvaros", competition: "UEFA Europa League", homeTeam: "AC Milan", awayTeam: "Ferencváros", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-realsociedad-lyon", competition: "UEFA Europa League", homeTeam: "Real Sociedad", awayTeam: "Lyon", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-spartaprague-bournemouth", competition: "UEFA Europa League", homeTeam: "Sparta Prague", awayTeam: "Bournemouth", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-anderlecht-redbullsalzburg", competition: "UEFA Europa League", homeTeam: "Anderlecht", awayTeam: "Red Bull Salzburg", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-crystalpalace-hoffenheim", competition: "UEFA Europa League", homeTeam: "Crystal Palace", awayTeam: "Hoffenheim", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-necnijmegen-omonia", competition: "UEFA Europa League", homeTeam: "NEC Nijmegen", awayTeam: "Omonia", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-lillestrm-viktoriaplzen", competition: "UEFA Europa League", homeTeam: "Lillestrøm", awayTeam: "Viktoria Plzeň", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-levskisofia-jagiellonia", competition: "UEFA Europa League", homeTeam: "Levski Sofia", awayTeam: "Jagiellonia", date: "2026-11-05", kickoffMadrid: "18:45", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 17:45Z = 18:45 CET; BBC Sport same time" },
  { id: "2026-11-05-celta-unionsaintgilloise", competition: "UEFA Europa League", homeTeam: "Celta", awayTeam: "Union Saint-Gilloise", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-sunderland-dinamozagreb", competition: "UEFA Europa League", homeTeam: "Sunderland", awayTeam: "Dinamo Zagreb", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-bayerleverkusen-marseille", competition: "UEFA Europa League", homeTeam: "Bayer Leverkusen", awayTeam: "Marseille", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-benfica-lechpoznan", competition: "UEFA Europa League", homeTeam: "Benfica", awayTeam: "Lech Poznań", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-azalkmaar-juventus", competition: "UEFA Europa League", homeTeam: "AZ Alkmaar", awayTeam: "Juventus", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-celtic-besiktas", competition: "UEFA Europa League", homeTeam: "Celtic", awayTeam: "Beşiktaş", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-sturmgraz-celje", competition: "UEFA Europa League", homeTeam: "Sturm Graz", awayTeam: "Celje", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-torreense-araratarmenia", competition: "UEFA Europa League", homeTeam: "Torreense", awayTeam: "Ararat-Armenia", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-05-hapoelbeersheva-oficrete", competition: "UEFA Europa League", homeTeam: "Hapoel Be'er Sheva", awayTeam: "OFI Crete", date: "2026-11-05", kickoffMadrid: "21:00", note: "League phase MD4; match.uefa.com v5 (read 2026-10-28) 20:00Z = 21:00 CET; BBC Sport same time" },
  { id: "2026-11-06-everton-coventrycity", competition: "Premier League", homeTeam: "Everton", awayTeam: "Coventry City", date: "2026-11-06", kickoffMadrid: "21:00", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-07-arsenal-hullcity", competition: "Premier League", homeTeam: "Arsenal", awayTeam: "Hull City", date: "2026-11-07", kickoffMadrid: "16:00", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-07-fulham-newcastle", competition: "Premier League", homeTeam: "Fulham", awayTeam: "Newcastle", date: "2026-11-07", kickoffMadrid: "16:00", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-07-nottinghamforest-manchestercity", competition: "Premier League", homeTeam: "Nottingham Forest", awayTeam: "Manchester City", date: "2026-11-07", kickoffMadrid: "18:30", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-brighton-brentford", competition: "Premier League", homeTeam: "Brighton", awayTeam: "Brentford", date: "2026-11-08", kickoffMadrid: "15:00", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-crystalpalace-liverpool", competition: "Premier League", homeTeam: "Crystal Palace", awayTeam: "Liverpool", date: "2026-11-08", kickoffMadrid: "15:00", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-ipswich-bournemouth", competition: "Premier League", homeTeam: "Ipswich", awayTeam: "Bournemouth", date: "2026-11-08", kickoffMadrid: "15:00", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-sunderland-chelsea", competition: "Premier League", homeTeam: "Sunderland", awayTeam: "Chelsea", date: "2026-11-08", kickoffMadrid: "15:00", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-manchesterunited-astonvilla", competition: "Premier League", homeTeam: "Manchester United", awayTeam: "Aston Villa", date: "2026-11-08", kickoffMadrid: "17:30", note: "MW10; premierleague.com API MW10 (read 2026-10-28) GMT+1 = CET; BBC Sport same time" },
  { id: "2026-11-06-sevilla-alaves", competition: "LaLiga", homeTeam: "Sevilla", awayTeam: "Alavés", date: "2026-11-06", kickoffMadrid: "21:00", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time" },
  { id: "2026-11-07-espanyol-rcdeportivo", competition: "LaLiga", homeTeam: "Espanyol", awayTeam: "RC Deportivo", date: "2026-11-07", kickoffMadrid: "16:15", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time" },
  { id: "2026-11-07-osasuna-athleticclub", competition: "LaLiga", homeTeam: "Osasuna", awayTeam: "Athletic Club", date: "2026-11-07", kickoffMadrid: "18:30", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time" },
  { id: "2026-11-07-valencia-realmadrid", competition: "LaLiga", homeTeam: "Valencia", awayTeam: "Real Madrid", date: "2026-11-07", kickoffMadrid: "21:00", note: "J12; laliga.com 2026-11-07T20:00:00+00:00 = 21:00 CET; realmadrid.com Orange TV y DAZN (Radar 2026-11-06 VERIFICADO). Do not name Movistar for this tie.", channel: "Orange TV and DAZN", line: { en: "Valencia v Real Madrid on Saturday, live near Sol.", es: "Valencia–Real Madrid el sábado, en directo junto a Sol." } },
  { id: "2026-11-08-elche-realbetis", competition: "LaLiga", homeTeam: "Elche", awayTeam: "Real Betis", date: "2026-11-08", kickoffMadrid: "14:00", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-realsociedad-rayovallecano", competition: "LaLiga", homeTeam: "Real Sociedad", awayTeam: "Rayo Vallecano", date: "2026-11-08", kickoffMadrid: "16:15", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-celta-levante", competition: "LaLiga", homeTeam: "Celta", awayTeam: "Levante", date: "2026-11-08", kickoffMadrid: "18:30", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-villarreal-getafe", competition: "LaLiga", homeTeam: "Villarreal", awayTeam: "Getafe", date: "2026-11-08", kickoffMadrid: "18:30", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time" },
  { id: "2026-11-08-atleticomadrid-barcelona", competition: "LaLiga", homeTeam: "Atlético Madrid", awayTeam: "Barcelona", date: "2026-11-08", kickoffMadrid: "21:00", note: "J12; ESPN API (read 2026-10-28) UTC+1 = CET; BBC Sport same time", line: { en: "Atlético v Barcelona on Sunday night, live near Sol.", es: "Atlético–Barcelona el domingo por la noche, en directo junto a Sol." } },
  { id: "2026-11-07-spain-uruguay", competition: "World Rugby Nations Cup", homeTeam: "Spain", awayTeam: "Uruguay", date: "2026-11-07", kickoffMadrid: "16:00", note: "Matchday 4, Estadio Nacional Complutense (Madrid); ferugby.es (Jornada 4, sáb 7 nov 16:00 h) + FERugby ticketing oneboxtds (SÁB 7 nov 2026 - 16:00); world.rugby match page date", line: { en: "Spain v Uruguay rugby in Madrid on Saturday afternoon.", es: "Rugby: España–Uruguay en Madrid, el sábado por la tarde." } },
  { id: "2026-11-14-spain-chile", competition: "World Rugby Nations Cup", homeTeam: "Spain", awayTeam: "Chile", date: "2026-11-14", kickoffMadrid: "17:00", note: "Jornada 5, Estadio Ontime Butarque (Leganés, Madrid); ferugby.es + Radar 9 Nov; Movistar Plus+", channel: "Movistar Plus+", line: { en: "Spain v Chile rugby at Butarque, Saturday 14 November, 17:00. Chilean fans: a meeting point near Sol.", es: "Rugby: España–Chile en Butarque, sábado 14 de noviembre, 17:00. Aficionados chilenos: punto de encuentro junto a Sol." } },
  { id: "2026-11-14-ireland-fiji", competition: "Nations Championship", homeTeam: "Ireland", awayTeam: "Fiji", date: "2026-11-14", kickoffMadrid: "21:10", note: "Aviva Stadium, Dublin; irishrugby.ie + Radar 9 Nov; Movistar Plus+", channel: "Movistar Plus+", line: { en: "Ireland v Fiji rugby at the Aviva, Saturday 14 November, 21:10. Irish fans: an Irish pub near Sol to meet up before the match.", es: "Rugby: Irlanda–Fiyi en el Aviva, sábado 14 de noviembre, 21:10. Aficionados irlandeses: un pub irlandés junto a Sol para quedar antes del partido." } },
  // Agenda 9–15 Nov 2026 (Radar file, verified ATP / nfl.com). Sunday doors 14:00 (lib/venue HOURS);
  // ATP 11:30 session omitted (before open). NFL SNF 02:20 omitted (last Sunday kickoff 02:00).
  // No ES channel named except Spain v England (La 1).
  { id: "2026-11-15-lions-patriots", competition: "NFL", homeTeam: "Detroit Lions", awayTeam: "New England Patriots", date: "2026-11-15", kickoffMadrid: "15:30", note: "Week 10; Radar file, verified nfl.com; 15:30 CET; Sunday doors 14:00; channel not named" },
  { id: "2026-11-15-falcons-chiefs", competition: "NFL", homeTeam: "Atlanta Falcons", awayTeam: "Kansas City Chiefs", date: "2026-11-15", kickoffMadrid: "19:00", note: "Week 10; Radar file, verified nfl.com; 19:00 CET; channel not named" },
  { id: "2026-11-15-browns-texans", competition: "NFL", homeTeam: "Cleveland Browns", awayTeam: "Houston Texans", date: "2026-11-15", kickoffMadrid: "19:00", note: "Week 10; Radar file, verified nfl.com; 19:00 CET; channel not named" },
  { id: "2026-11-15-packers-vikings", competition: "NFL", homeTeam: "Green Bay Packers", awayTeam: "Minnesota Vikings", date: "2026-11-15", kickoffMadrid: "19:00", note: "Week 10; Radar file, verified nfl.com; 19:00 CET; channel not named" },
  { id: "2026-11-15-titans-jaguars", competition: "NFL", homeTeam: "Tennessee Titans", awayTeam: "Jacksonville Jaguars", date: "2026-11-15", kickoffMadrid: "19:00", note: "Week 10; Radar file, verified nfl.com; 19:00 CET; channel not named" },
  { id: "2026-11-15-colts-dolphins", competition: "NFL", homeTeam: "Indianapolis Colts", awayTeam: "Miami Dolphins", date: "2026-11-15", kickoffMadrid: "19:00", note: "Week 10; Radar file, verified nfl.com; 19:00 CET; channel not named" },
  { id: "2026-11-15-saints-panthers", competition: "NFL", homeTeam: "New Orleans Saints", awayTeam: "Carolina Panthers", date: "2026-11-15", kickoffMadrid: "19:00", note: "Week 10; Radar file, verified nfl.com; 19:00 CET; channel not named" },
  { id: "2026-11-15-jets-bills", competition: "NFL", homeTeam: "New York Jets", awayTeam: "Buffalo Bills", date: "2026-11-15", kickoffMadrid: "19:00", note: "Week 10; Radar file, verified nfl.com; 19:00 CET; channel not named" },
  { id: "2026-11-15-raiders-seahawks", competition: "NFL", homeTeam: "Las Vegas Raiders", awayTeam: "Seattle Seahawks", date: "2026-11-15", kickoffMadrid: "22:05", note: "Week 10; Radar file, verified nfl.com; 22:05 CET; channel not named" },
  { id: "2026-11-15-cardinals-rams", competition: "NFL", homeTeam: "Arizona Cardinals", awayTeam: "Los Angeles Rams", date: "2026-11-15", kickoffMadrid: "22:05", note: "Week 10; Radar file, verified nfl.com; 22:05 CET; channel not named" },
  { id: "2026-11-15-cowboys-49ers", competition: "NFL", homeTeam: "Dallas Cowboys", awayTeam: "San Francisco 49ers", date: "2026-11-15", kickoffMadrid: "22:25", note: "Week 10; Radar file, verified nfl.com; 22:25 CET; channel not named" },
  { id: "2026-11-07-sao-paulo-gp-qualifying", competition: "Formula 1", homeTeam: "São Paulo Grand Prix", awayTeam: "", title: { en: "São Paulo Grand Prix – Qualifying", es: "Gran Premio de São Paulo – Clasificación" }, date: "2026-11-07", kickoffMadrid: "19:00", note: "Interlagos; formula1.com 2026-11-07T18:00Z + api.jolpi.ca = 19:00 CET" },
  { id: "2026-11-08-sao-paulo-gp", competition: "Formula 1", homeTeam: "São Paulo Grand Prix", awayTeam: "", title: { en: "São Paulo Grand Prix", es: "Gran Premio de São Paulo" }, date: "2026-11-08", kickoffMadrid: "18:00", note: "Interlagos; formula1.com 2026-11-08T17:00Z + api.jolpi.ca = 18:00 CET" },
  { id: "2026-12-02-realsociedad-madrid", competition: "LaLiga", homeTeam: "Real Sociedad", awayTeam: "Real Madrid", date: "2026-12-02", kickoffMadrid: "19:00", note: "J15; ESPN esp.1 scoreboard 2026-12-02T18:00Z = 19:00 CET (read 2026-11-25); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); daily rebuild step 0", line: { en: "Real Sociedad v Real Madrid on Wednesday evening: watch LaLiga live at an Irish pub near Sol.", es: "Real Sociedad–Real Madrid el miércoles por la tarde: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-12-02-barcelona-atletico", competition: "LaLiga", homeTeam: "Barcelona", awayTeam: "Atlético de Madrid", date: "2026-12-02", kickoffMadrid: "21:30", note: "J15; ESPN esp.1 scoreboard 2026-12-02T20:30Z = 21:30 CET (read 2026-11-25); channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues); daily rebuild step 0", line: { en: "Barcelona v Atlético de Madrid on Wednesday night: watch LaLiga live at an Irish pub near Sol.", es: "Barcelona–Atlético de Madrid el miércoles por la noche: LaLiga en directo en un pub irlandés junto a Sol." } },
  { id: "2026-12-02-brentford-arsenal", competition: "Premier League", homeTeam: "Brentford", awayTeam: "Arsenal", date: "2026-12-02", kickoffMadrid: "21:15", note: "MW13; footballapi.pulselive.com fixture 129045 Wed 2 Dec 20:15 GMT = 21:15 CET (read 2026-11-25); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Brentford v Arsenal on Wednesday night: Premier League at an Irish pub near Sol.", es: "Brentford–Arsenal el miércoles por la noche: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-02-newcastle-manutd", competition: "Premier League", homeTeam: "Newcastle United", awayTeam: "Manchester United", date: "2026-12-02", kickoffMadrid: "21:15", note: "MW13; footballapi.pulselive.com fixture 129051 Wed 2 Dec 20:15 GMT = 21:15 CET (read 2026-11-25); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Newcastle v Manchester United on Wednesday night: Premier League at an Irish pub near Sol.", es: "Newcastle–Manchester United el miércoles por la noche: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-02-mancity-leeds", competition: "Premier League", homeTeam: "Manchester City", awayTeam: "Leeds United", date: "2026-12-02", kickoffMadrid: "20:30", note: "MW13; footballapi.pulselive.com fixture 129050 Wed 2 Dec 19:30 GMT = 20:30 CET (read 2026-11-25); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Manchester City v Leeds United on Wednesday evening: Premier League at an Irish pub near Sol.", es: "Manchester City–Leeds United el miércoles por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-02-liverpool-sunderland", competition: "Premier League", homeTeam: "Liverpool", awayTeam: "Sunderland", date: "2026-12-02", kickoffMadrid: "20:30", note: "MW13; footballapi.pulselive.com fixture 129049 Wed 2 Dec 19:30 GMT = 20:30 CET (read 2026-11-25); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Liverpool v Sunderland on Wednesday evening: Premier League at an Irish pub near Sol.", es: "Liverpool–Sunderland el miércoles por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-03-tottenham-fulham", competition: "Premier League", homeTeam: "Tottenham Hotspur", awayTeam: "Fulham", date: "2026-12-03", kickoffMadrid: "21:00", note: "MW13; ESPN eng.1 scoreboard event 401878749 Thu 3 Dec 20:00Z = 21:00 CET (read 2026-11-26); DAZN; daily rebuild step 0", channel: "DAZN", line: { en: "Tottenham v Fulham on Thursday night: Premier League at an Irish pub near Sol.", es: "Tottenham–Fulham el jueves por la noche: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-01-ipswich-town-coventry-city", competition: "Premier League", homeTeam: "Ipswich Town", awayTeam: "Coventry City", date: "2026-12-01", kickoffMadrid: "21:00", note: "eng.1 ESPN scoreboard event 401879221 2026-12-01 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Ipswich Town v Coventry City on Tuesday night: Premier League at an Irish pub near Sol.", es: "Ipswich Town–Coventry City el martes por la noche: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-04-espanyol-alaves", competition: "LaLiga", homeTeam: "Espanyol", awayTeam: "Alavés", date: "2026-12-04", kickoffMadrid: "21:00", note: "esp.1 ESPN scoreboard event 401882786 2026-12-04 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Espanyol v Alavés on Friday night: LaLiga at an Irish pub near Sol.", es: "Espanyol–Alavés el viernes por la noche: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-04-bayern-munich-sc-paderborn-07", competition: "Bundesliga", homeTeam: "Bayern Munich", awayTeam: "SC Paderborn 07", date: "2026-12-04", kickoffMadrid: "20:30", note: "ger.1 ESPN scoreboard event 401884718 2026-12-04 20:30 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Bayern Munich v SC Paderborn 07 on Friday night: Bundesliga at an Irish pub near Sol.", es: "Bayern Munich–SC Paderborn 07 el viernes por la noche: Bundesliga en un pub irlandés junto a Sol." } },
  { id: "2026-12-04-paris-saint-germain-toulouse", competition: "Ligue 1", homeTeam: "Paris Saint-Germain", awayTeam: "Toulouse", date: "2026-12-04", kickoffMadrid: "20:45", note: "fra.1 ESPN scoreboard event 401876378 2026-12-04 20:45 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Paris Saint-Germain v Toulouse on Friday night: Ligue 1 at an Irish pub near Sol.", es: "Paris Saint-Germain–Toulouse el viernes por la noche: Ligue 1 en un pub irlandés junto a Sol." } },
  { id: "2026-12-05-coventry-city-manchester-united", competition: "Premier League", homeTeam: "Coventry City", awayTeam: "Manchester United", date: "2026-12-05", kickoffMadrid: "16:00", note: "eng.1 ESPN scoreboard event 401879210 2026-12-05 16:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Coventry City v Manchester United on Saturday afternoon: Premier League at an Irish pub near Sol.", es: "Coventry City–Manchester United el sábado por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-05-levante-rayo-vallecano", competition: "LaLiga", homeTeam: "Levante", awayTeam: "Rayo Vallecano", date: "2026-12-05", kickoffMadrid: "16:15", note: "esp.1 ESPN scoreboard event 401882779 2026-12-05 16:15 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Levante v Rayo Vallecano on Saturday afternoon: LaLiga at an Irish pub near Sol.", es: "Levante–Rayo Vallecano el sábado por la tarde: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-05-real-sociedad-villarreal", competition: "LaLiga", homeTeam: "Real Sociedad", awayTeam: "Villarreal", date: "2026-12-05", kickoffMadrid: "18:30", note: "esp.1 ESPN scoreboard event 401882777 2026-12-05 18:30 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Real Sociedad v Villarreal on Saturday evening: LaLiga at an Irish pub near Sol.", es: "Real Sociedad–Villarreal el sábado por la tarde: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-05-manchester-city-brentford", competition: "Premier League", homeTeam: "Manchester City", awayTeam: "Brentford", date: "2026-12-05", kickoffMadrid: "21:00", note: "eng.1 ESPN scoreboard event 401879214 2026-12-05 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Manchester City v Brentford on Saturday night: Premier League at an Irish pub near Sol.", es: "Manchester City–Brentford el sábado por la noche: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-05-barcelona-celta-vigo", competition: "LaLiga", homeTeam: "Barcelona", awayTeam: "Celta Vigo", date: "2026-12-05", kickoffMadrid: "21:00", note: "esp.1 ESPN scoreboard event 401882783 2026-12-05 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Barcelona v Celta Vigo on Saturday night: LaLiga at an Irish pub near Sol.", es: "Barcelona–Celta Vigo el sábado por la noche: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-06-sunderland-newcastle-united", competition: "Premier League", homeTeam: "Sunderland", awayTeam: "Newcastle United", date: "2026-12-06", kickoffMadrid: "15:00", note: "eng.1 ESPN scoreboard event 401878748 2026-12-06 15:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Sunderland v Newcastle United on Sunday afternoon: Premier League at an Irish pub near Sol.", es: "Sunderland–Newcastle United el domingo por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-06-athletic-club-real-madrid", competition: "LaLiga", homeTeam: "Athletic Club", awayTeam: "Real Madrid", date: "2026-12-06", kickoffMadrid: "16:15", note: "esp.1 ESPN scoreboard event 401882785 2026-12-06 16:15 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Athletic Club v Real Madrid on Sunday afternoon: LaLiga at an Irish pub near Sol.", es: "Athletic Club–Real Madrid el domingo por la tarde: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-06-tottenham-hotspur-arsenal", competition: "Premier League", homeTeam: "Tottenham Hotspur", awayTeam: "Arsenal", date: "2026-12-06", kickoffMadrid: "17:30", note: "eng.1 ESPN scoreboard event 401879209 2026-12-06 17:30 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Tottenham Hotspur v Arsenal on Sunday evening: Premier League at an Irish pub near Sol.", es: "Tottenham Hotspur–Arsenal el domingo por la tarde: Premier League en un pub irlandés junto a Sol." } },
  { id: "2026-12-06-getafe-valencia", competition: "LaLiga", homeTeam: "Getafe", awayTeam: "Valencia", date: "2026-12-06", kickoffMadrid: "18:30", note: "esp.1 ESPN scoreboard event 401882782 2026-12-06 18:30 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Getafe v Valencia on Sunday evening: LaLiga at an Irish pub near Sol.", es: "Getafe–Valencia el domingo por la tarde: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-07-sevilla-malaga", competition: "LaLiga", homeTeam: "Sevilla", awayTeam: "Málaga", date: "2026-12-07", kickoffMadrid: "21:00", note: "esp.1 ESPN scoreboard event 401882778 2026-12-07 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Sevilla v Málaga on Monday night: LaLiga at an Irish pub near Sol.", es: "Sevilla–Málaga el lunes por la noche: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-08-paris-saint-germain-aston-villa", competition: "UEFA Champions League", homeTeam: "Paris Saint-Germain", awayTeam: "Aston Villa", date: "2026-12-08", kickoffMadrid: "21:00", note: "uefa.champions ESPN scoreboard event 401915286 2026-12-08 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Paris Saint-Germain v Aston Villa on Tuesday night: Champions League live on our screens near Sol.", es: "Paris Saint-Germain–Aston Villa el martes por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-08-manchester-united-rb-leipzig", competition: "UEFA Champions League", homeTeam: "Manchester United", awayTeam: "RB Leipzig", date: "2026-12-08", kickoffMadrid: "21:00", note: "uefa.champions ESPN scoreboard event 401915371 2026-12-08 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Manchester United v RB Leipzig on Tuesday night: Champions League live on our screens near Sol.", es: "Manchester United–RB Leipzig el martes por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-08-bayern-munich-slavia-prague", competition: "UEFA Champions League", homeTeam: "Bayern Munich", awayTeam: "Slavia Prague", date: "2026-12-08", kickoffMadrid: "21:00", note: "uefa.champions ESPN scoreboard event 401915284 2026-12-08 21:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Bayern Munich v Slavia Prague on Tuesday night: Champions League live on our screens near Sol.", es: "Bayern Munich–Slavia Prague el martes por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-08-real-madrid-femenino-madrid-cff", competition: "Liga F", homeTeam: "Real Madrid Femenino", awayTeam: "Madrid CFF", date: "2026-12-08", kickoffMadrid: "19:00", note: "esp.w.1 ESPN scoreboard event 401882438 2026-12-08 19:00 Madrid (read 2026-12-01); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Real Madrid Femenino v Madrid CFF on Tuesday evening: Liga F at an Irish pub near Sol.", es: "Real Madrid Femenino–Madrid CFF el martes por la tarde: Liga F en un pub irlandés junto a Sol." } },
  { id: "2026-12-09-athletic-club-rayo-vallecano", competition: "LaLiga", homeTeam: "Rayo Vallecano", awayTeam: "Athletic Club", date: "2026-12-09", kickoffMadrid: "20:00", note: "esp.1 ESPN scoreboard event 401882849 2026-12-09 20:00 Madrid (read 2026-12-02); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Rayo Vallecano v Athletic Club on Wednesday evening: LaLiga at an Irish pub near Sol.", es: "Rayo Vallecano–Athletic Club el miércoles por la tarde: LaLiga en un pub irlandés junto a Sol." } },
  { id: "2026-12-09-real-betis-como", competition: "UEFA Champions League", homeTeam: "Real Betis", awayTeam: "Como", date: "2026-12-09", kickoffMadrid: "18:45", note: "uefa.champions ESPN scoreboard event 401915283 2026-12-09 18:45 Madrid (read 2026-12-02); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Real Betis v Como on Wednesday evening: Champions League live on our screens near Sol.", es: "Real Betis–Como el miércoles por la tarde: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2026-12-09-borussia-dortmund-internazionale", competition: "UEFA Champions League", homeTeam: "Borussia Dortmund", awayTeam: "Internazionale", date: "2026-12-09", kickoffMadrid: "21:00", note: "uefa.champions ESPN scoreboard event 401915368 2026-12-09 21:00 Madrid (read 2026-12-02); official kickoff converted to Europe/Madrid; channel not named; daily rebuild step 0", line: { en: "Borussia Dortmund v Internazionale on Wednesday night: Champions League live on our screens near Sol.", es: "Borussia Dortmund–Internazionale el miércoles por la noche: Champions en directo en nuestras pantallas junto a Sol." } },
  { id: "2027-01-19-realmadrid-lask", competition: "UEFA Champions League", homeTeam: "Real Madrid", awayTeam: "LASK", date: "2027-01-19", kickoffMadrid: "21:00", note: "League phase MD7, Estadio Santiago Bernabéu; UEFA matchId 2049661 kickOffTime 2027-01-19T20:00:00Z utcOffset +1 = 21:00 CET (read 2026-12-01) https://match.uefa.com/v5/matches?matchId=2049661; Real Madrid schedule + tickets 21:00 / Estadio Santiago Bernabéu https://www.realmadrid.com/en-US/football/schedule/matches/real-madrid-lask-19-01-2027; LASK match page 21:00 Bernabéu https://www.lask.at/en/m/matches/pros/uefa-champions-league/spieltag-7-cl-ligaphase; LASK Fanreisen arrivals 18 and 19 Jan https://www.lask.at/de/m/news/fanreisen-zu-den-cl-auswaertsspielen; channel not named; Confirmed broadcast: owner order 20 Nov 2026 14:42 (all football leagues)", line: { en: "Real Madrid v LASK, Tuesday 19 January, 21:00 (Bernabéu): LASK fans meeting point and live on our screens near Sol.", es: "Real Madrid–LASK, martes 19 de enero, 21:00 (Bernabéu): punto de encuentro de la afición del LASK y en directo en nuestras pantallas junto a Sol." }, fanLine: { lang: "de", text: "LASK-Fans in Madrid: Treffpunkt im O'Connell St, Espoz y Mina 7, am 18. und 19. Januar." } },
];

export const RECURRING = {
  thursdayShots: {
    en: "€1 shots every Thursday. Ask at the bar for that night’s selection.",
    es: "Los jueves tenemos chupitos a 1 €. Consulta en barra la selección disponible esa noche.",
  },
  liveSports: {
    en: "O'Connell St is an Irish pub by Puerta del Sol — Espoz y Mina 7. We show confirmed live sport on the screens: football, NFL, NBA, rugby, Formula 1, tennis and more. See Today and the next 7 days on this page, or ask at the bar if you want a specific game.",
    es: "O'Connell St es un pub irlandés junto a Puerta del Sol — Espoz y Mina 7. Ponemos en las pantallas el deporte en directo que está confirmado: fútbol, NFL, NBA, rugby, Fórmula 1, tenis y más. Mira Hoy y los próximos 7 días en esta página, o pregunta en la barra si buscas un partido concreto.",
  },
} as const;

/** Europe/Madrid calendar YYYY-MM-DD for a given instant (defaults to now). */
export function madridTodayYmd(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** True when a fixture has a verified Madrid kickoff time. */
export function isConfirmedFixture(f: Fixture): boolean {
  return Boolean(
    f.kickoffMadrid &&
      /^\d{2}:\d{2}$/.test(f.kickoffMadrid) &&
      f.listAsLiveScreening !== false &&
      isWithinVenueHours(f),
  );
}

/** Last kickoff allowed before closing time (minutes). */
export const LAST_KICKOFF_BEFORE_CLOSE_MIN = 60;
/** Kickoffs before this Madrid time belong to the previous night (e.g. 02:20 Mon = Sun night). */
const NIGHT_ROLLOVER_MIN = 6 * 60;

function hhmmToMin(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

/** Opening hours (lib/venue.ts HOURS, or a confirmed one-day exception) for the night that starts on `nightYmd`. */
export function venueHoursForNight(nightYmd: string): { open: string; close: string } {
  const exceptional = HOURS_EXCEPTIONS[nightYmd];
  if (exceptional) return { open: exceptional.open, close: exceptional.close };
  const dow = new Date(`${nightYmd}T12:00:00Z`).getUTCDay(); // 0 = Sunday
  if (dow === 0) return HOURS.sun;
  if (dow >= 1 && dow <= 4) return HOURS.monThu;
  if (dow === 5) return HOURS.fri;
  return HOURS.sat;
}

/**
 * Venue-hours gate (permanent, DG 2026-10-11): a row is published only if it
 * kicks off with the bar open and at least LAST_KICKOFF_BEFORE_CLOSE_MIN before
 * closing, i.e. kickoff in [open, close − 60 min] of that night. Rows outside
 * the window are excluded automatically from every list, strip and page.
 */
export function isWithinVenueHours(f: Fixture): boolean {
  if (!f.kickoffMadrid || !/^\d{2}:\d{2}$/.test(f.kickoffMadrid)) return false;
  let kickoff = hhmmToMin(f.kickoffMadrid);
  let night = f.date;
  if (kickoff < NIGHT_ROLLOVER_MIN) {
    kickoff += 24 * 60;
    night = addMadridDays(f.date, -1);
  }
  const hours = venueHoursForNight(night);
  const open = hhmmToMin(hours.open);
  let close = hhmmToMin(hours.close);
  if (close < NIGHT_ROLLOVER_MIN) close += 24 * 60;
  return kickoff >= open && kickoff <= close - LAST_KICKOFF_BEFORE_CLOSE_MIN;
}

/**
 * UTC instant for a Madrid wall-clock date + HH:mm.
 * Overnight cards keep the Madrid calendar day already stored on `date`.
 */
export function madridWallTimeMs(date: string, time: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    return null;
  }
  const [y, mo, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const utcGuess = Date.UTC(y, mo - 1, d, hh, mm, 0);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Madrid",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcGuess));
  const n = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(
    n("year"),
    n("month") - 1,
    n("day"),
    n("hour"),
    n("minute"),
    n("second"),
  );
  return utcGuess - (asUtc - utcGuess);
}

export function fixtureStartMs(f: Fixture): number | null {
  if (!f.kickoffMadrid) return null;
  return madridWallTimeMs(f.date, f.kickoffMadrid);
}

/**
 * Standard screening length per sport (minutes), used to decide when an event
 * has finished. One table for EN, ES, Today/Hoy, Next 7 days and the client
 * clock (the numbers are serialised into data-end on every row).
 */
export const SPORT_DURATION_MIN = {
  football: 120,
  rugby: 120,
  nfl: 210,
  collegefootball: 225,
  nba: 150,
  baseball: 210,
  hockey: 150,
  basketball: 120,
  f1: 120,
  combat: 240,
  tennis: 180,
  default: 120,
} as const;

export type Sport = keyof typeof SPORT_DURATION_MIN;

const COMPETITION_SPORT: Record<string, Sport> = {
  "Premier League": "football",
  LaLiga: "football",
  "Serie A": "football",
  Bundesliga: "football",
  "Ligue 1": "football",
  Championship: "football",
  "UEFA Champions League": "football",
  "UEFA Europa League": "football",
  "UEFA Conference League": "football",
  "UEFA Women's Champions League": "football",
  "Liga F": "football",
  "UEFA Nations League": "football",
  "Copa del Rey": "football",
  "Copa Libertadores": "football",
  "EFL Cup": "football",
  "Scottish Premiership": "football",
  "Scottish League Cup": "football",
  "United Rugby Championship": "rugby",
  Premiership: "rugby",
  "Six Nations": "rugby",
  "World Rugby Nations Cup": "rugby",
  "Nations Championship": "rugby",
  NFL: "nfl",
  "NCAA Football": "collegefootball",
  NBA: "nba",
  EuroLeague: "basketball",
  "MLB World Series": "baseball",
  NHL: "hockey",
  "Formula 1": "f1",
  MotoGP: "f1",
  "ATP Finals": "tennis",
  UFC: "combat",
  Boxing: "combat",
};

export function fixtureSport(f: Fixture): Sport {
  return COMPETITION_SPORT[f.competition] ?? "default";
}

/**
 * Owner order 26 Nov 2026 11:13 (via DG): Dubliners, O'Connell's and O'Reilly's
 * show all major sport live, NFL and basketball included, so no row is shown
 * as "To be confirmed" / "Por confirmar" any more.
 */
export function isScreeningTbc(_f: Fixture): boolean {
  return false;
}

export function fixtureEndMs(f: Fixture): number | null {
  const start = fixtureStartMs(f);
  if (start == null) return null;
  if (f.pubEvent) {
    const close = venueHoursForNight(f.date).close;
    const closeDay = hhmmToMin(close) < NIGHT_ROLLOVER_MIN ? addMadridDays(f.date, 1) : f.date;
    const end = madridWallTimeMs(closeDay, close);
    if (end != null && end > start) return end;
  }
  return start + SPORT_DURATION_MIN[fixtureSport(f)] * 60 * 1000;
}

/** ISO 8601 with the Europe/Madrid offset, e.g. 2026-10-09T20:45:00+02:00. */
export function madridIso(ms: number): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Madrid",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(ms));
  const v = (t: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === t)?.value ?? "00";
  const wall = Date.UTC(
    Number(v("year")),
    Number(v("month")) - 1,
    Number(v("day")),
    Number(v("hour")),
    Number(v("minute")),
    Number(v("second")),
  );
  const off = Math.round((wall - ms) / 60000);
  const sign = off >= 0 ? "+" : "-";
  const abs = Math.abs(off);
  const oh = String(Math.floor(abs / 60)).padStart(2, "0");
  const om = String(abs % 60).padStart(2, "0");
  return `${v("year")}-${v("month")}-${v("day")}T${v("hour")}:${v("minute")}:${v("second")}${sign}${oh}:${om}`;
}

/** A screening stays listed until start + standard duration for its sport. */
export function isNotFinished(f: Fixture, now = new Date()): boolean {
  const end = fixtureEndMs(f);
  return end != null && end > now.getTime();
}

/** Started and not finished yet. */
export function isOnNow(f: Fixture, now = new Date()): boolean {
  const start = fixtureStartMs(f);
  const end = fixtureEndMs(f);
  return start != null && end != null && start <= now.getTime() && Math.min(end, start + 135 * 60 * 1000) > now.getTime();
}

/** Add calendar days to a YYYY-MM-DD date (pure calendar maths, no timezone). */
export function addMadridDays(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days, 12)).toISOString().slice(0, 10);
}

/** Inclusive window: today through the seventh day ahead (8 Madrid dates).
 * Sunday refresh needs Mon→Sun of the coming week visible the same day. */
export function agendaWindowEnd(today: string): string {
  return addMadridDays(today, 7);
}

function byKickoff(a: Fixture, b: Fixture): number {
  return (
    (fixtureStartMs(a) ?? 0) - (fixtureStartMs(b) ?? 0) ||
    a.id.localeCompare(b.id)
  );
}

/** Every confirmed row that has not finished at `now`, in kickoff order. */
export function getAgendaCandidates(now = new Date()): Fixture[] {
  return FIXTURES.filter((f) => isConfirmedFixture(f) && isNotFinished(f, now)).sort(byKickoff);
}

/**
 * Lighter HTML for the home strip: confirmed, not-finished rows up to the
 * 7-day window plus `bufferDays` (default 2), so the client clock still has
 * the rows it needs if the daily rebuild is late. Rows further out live on
 * What's On only.
 */
export function getAgendaCandidatesWindow(now = new Date(), bufferDays = 2): Fixture[] {
  const last = addMadridDays(agendaWindowEnd(madridTodayYmd(now)), bufferDays);
  return getAgendaCandidates(now).filter((f) => f.date <= last);
}

/**
 * Drop rows that can never be among the first `limit` visible rows of a
 * strip. The client clock (AgendaClock) shows rows in kickoff order and hides
 * finished ones, so a row is shown at some moment t (now <= t < its end) only
 * if fewer than `limit` earlier rows are still running at t. Checking t = now
 * and every earlier row's end time is exact. Only moments up to
 * `horizonHours` after the build are considered: the site is rebuilt every
 * morning (daily rebuild stamp), so 48 h leaves a full day of slack. If no
 * rebuild happens for longer, the strip falls back to its "check What's On"
 * line; What's On ships the same window (+2 days buffer) since 24 Oct 2026.
 */
export function pruneNeverVisible(
  rows: Fixture[],
  limit: number,
  now = new Date(),
  horizonHours = 48,
): Fixture[] {
  const nowMs = now.getTime();
  const horizonMs = nowMs + horizonHours * 3600_000;
  const ends = rows.map((f) => fixtureEndMs(f) ?? 0);
  return rows.filter((_, i) => {
    const end = ends[i];
    const times = [nowMs, horizonMs, ...ends.slice(0, i)].filter(
      (t) => t >= nowMs && t <= horizonMs && t < end,
    );
    return times.some((t) => ends.slice(0, i).filter((e) => e > t).length < limit);
  });
}

/**
 * Today/Hoy: not finished and either kicks off on today's Madrid date or is
 * already on (e.g. a late game that started yesterday and runs past midnight).
 */
export function isTodaySlot(f: Fixture, today: string, now = new Date()): boolean {
  if (!isConfirmedFixture(f) || !isNotFinished(f, now)) return false;
  return f.date === today || isOnNow(f, now);
}

/** Next 7 days: not finished, later Madrid date, within the window. */
export function isWeekSlot(f: Fixture, today: string, now = new Date()): boolean {
  if (!isConfirmedFixture(f) || !isNotFinished(f, now)) return false;
  if (isTodaySlot(f, today, now)) return false;
  return f.date > today && f.date <= agendaWindowEnd(today);
}

export function getTonightFixtures(today: string, now = new Date()): Fixture[] {
  return FIXTURES.filter((f) => isTodaySlot(f, today, now)).sort(byKickoff);
}

/** Today + next 7 days (not finished), kickoff order. */
export function getUpcomingFixtures(today: string, now = new Date()): Fixture[] {
  return FIXTURES.filter(
    (f) => isTodaySlot(f, today, now) || isWeekSlot(f, today, now),
  ).sort(byKickoff);
}

/**
 * Build clock shared by every page of one build (next.config.ts sets it once),
 * so EN and ES static HTML are cut at the same instant.
 */
export function agendaBuildNow(): Date {
  const ms = Number(process.env.OCONNELL_BUILD_MS);
  return new Date(Number.isFinite(ms) && ms > 0 ? ms : Date.now());
}

/** Attributes the client clock reads (components/AgendaClock.tsx). */
export function fixtureDataAttrs(f: Fixture): Record<string, string> {
  return {
    "data-start": madridIso(fixtureStartMs(f) ?? 0),
    "data-end": madridIso(fixtureEndMs(f) ?? 0),
    "data-day": f.date,
  };
}

/** National teams only. Club, NFL and NBA names stay as stored. */
const NATIONS_ES: Record<string, string> = {
  England: "Inglaterra",
  Spain: "España",
  Germany: "Alemania",
  France: "Francia",
  Italy: "Italia",
  Netherlands: "Países Bajos",
  Croatia: "Croacia",
  Czechia: "Chequia",
  Portugal: "Portugal",
  Ireland: "Irlanda",
  "Republic of Ireland": "Irlanda",
  Israel: "Israel",
  Greece: "Grecia",
  Wales: "Gales",
  Denmark: "Dinamarca",
  Belgium: "Bélgica",
  Turkey: "Turquía",
  Norway: "Noruega",
  Serbia: "Serbia",
  Scotland: "Escocia",
  "North Macedonia": "Macedonia del Norte",
  Austria: "Austria",
  "Northern Ireland": "Irlanda del Norte",
  Ukraine: "Ucrania",
  Switzerland: "Suiza",
  Hungary: "Hungría",
  Kosovo: "Kosovo",
  Uruguay: "Uruguay",
  Chile: "Chile",
  Fiji: "Fiyi",
  Japan: "Japón",
  Australia: "Australia",
  "South Africa": "Sudáfrica",
  "New Zealand": "Nueva Zelanda",
  Argentina: "Argentina",
  Türkiye: "Turquía",
};

export function displayTeam(name: string, locale: "en" | "es"): string {
  if (locale !== "es") return name;
  return NATIONS_ES[name] ?? name;
}

/** Bare "Championship" / "Premiership" in this list are EFL and Premiership Rugby. */
export function displayCompetition(name: string): string {
  if (name === "Championship") return "EFL Championship";
  if (name === "Premiership") return "Premiership Rugby";
  return name;
}


/** Last word of an NFL club name (Bengals, Falcons, 49ers). */
export function nflNick(team: string): string {
  const parts = team.trim().split(/\s+/);
  return parts[parts.length - 1] ?? team;
}

/** Race rows store the event name in homeTeam and leave awayTeam empty. */
export function fixtureMatchLabel(f: Fixture, locale: "en" | "es"): string {
  if (f.title) return f.title[locale];
  const home = displayTeam(f.homeTeam, locale);
  const away = f.awayTeam.trim();
  if (!away) return home;
  // NFL cards on nfl.com are Away at Home (e.g. Bengals at Falcons / Bengals–Falcons).
  if (f.competition === "NFL") {
    const a = nflNick(away);
    const h = nflNick(f.homeTeam);
    return locale === "es" ? `${a}–${h}` : `${a} at ${h}`;
  }
  return `${home} vs ${displayTeam(away, locale)}`;
}

/** Shown on each Confirmed card. No door/booking policy until the owner confirms it (DG 19 Oct). */
export function screenPolicyLine(locale: "en" | "es"): string {
  return locale === "es"
    ? "En las pantallas."
    : "On the screens.";
}

export function formatFixtureDay(date: string, locale: "en" | "es" = "en"): string {
  const d = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Europe/Madrid",
  }).format(d);
}
