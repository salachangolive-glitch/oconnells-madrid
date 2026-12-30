/**
 * Match pages and the Madrid kickoff of their LAST match (ISO with offset).
 * Owner order 23 Nov 2026 (DG 10:52): once a match page's game has been
 * played, the page goes noindex, follow and leaves the sitemap on its own at
 * build time (daily rebuild 06:31). The page stays online (200).
 *
 * "Played" = build time >= last kickoff + MATCH_PLAYED_AFTER_MIN.
 * Build time = agendaBuildNow() (OCONNELL_BUILD_MS override, else real clock).
 *
 * ADD EVERY NEW MATCH PAGE HERE (EN and ES/other-language paths), using the
 * kickoff already in its data module / page comments. Do not list What's On,
 * the home, /nfl-madrid, gig nights or evergreen pages.
 */
import { agendaBuildNow } from "./fixtures";

export const MATCH_PLAYED_AFTER_MIN = 180;

const pair = (en: string, es: string | null, iso: string): [string, string][] =>
  es ? [[en, iso], [es, iso]] : [[en, iso]];

export const MATCH_PAGE_LAST_KICKOFF: Record<string, string> = Object.fromEntries([
  // Shared match template (components/MatchNewsArticle) — startDate from lib/articles/*.
  ...pair("/news/getafe-brighton-thursday-night-sol", "/es/noticias/getafe-brighton-jueves-sol", "2026-11-05T21:00:00+01:00"),
  ...pair("/ca/getafe-inter-escaldes-punt-trobada-sol", "/es/noticias/getafe-inter-escaldes-jueves-sol", "2026-12-10T18:45:00+01:00"),
  ...pair("/news/before-after-bernabeu-nfl-sol", "/es/noticias/antes-despues-bernabeu-nfl-sol", "2026-11-08T15:30:00+01:00"),
  ...pair("/news/nfl-meeting-point-sol", "/es/noticias/punto-encuentro-nfl-sol", "2026-11-08T15:30:00+01:00"),
  ...pair("/news/where-to-watch-nfl-madrid-sol", "/es/noticias/donde-ver-nfl-madrid-sol", "2026-11-08T15:30:00+01:00"),
  ...pair("/news/four-bars-fan-weekend-sol", "/es/noticias/cuatro-bares-finde-sol", "2026-11-08T15:30:00+01:00"),
  // Sunday 8 Nov stack: last listed kickoff Atlético–Barcelona 21:00.
  ...pair("/news/sunday-football-sol-8-nov", "/es/noticias/futbol-domingo-sol-8-nov", "2026-11-08T21:00:00+01:00"),
  ...pair("/news/czechia-spain-thursday-night-sol", "/es/noticias/chequia-espana-jueves-sol", "2026-11-12T20:45:00+01:00"),
  ...pair("/news/real-madrid-crvena-zvezda-thursday-sol", "/es/noticias/real-madrid-crvena-zvezda-jueves-sol", "2026-11-12T21:00:00+01:00"),
  ...pair("/news/real-madrid-barcelona-basketball-thursday-sol", "/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol", "2026-12-03T20:45:00+01:00"),
  ...pair("/news/tottenham-fulham-thursday-night-sol", "/es/noticias/tottenham-fulham-jueves-sol", "2026-12-03T21:00:00+01:00"),
  ...pair("/news/espanyol-alaves-friday-night-sol", "/es/noticias/espanyol-alaves-viernes-sol", "2026-12-04T21:00:00+01:00"),
  ...pair("/news/elche-sevilla-friday-night-sol", "/es/noticias/elche-sevilla-viernes-sol", "2026-12-11T21:00:00+01:00"),
  ...pair("/news/ac-milan-napoli-serie-a-sunday-sol", "/es/noticias/ac-milan-napoli-serie-a-domingo-sol", "2026-12-13T20:45:00+01:00"),
  ...pair("/news/crystal-palace-manchester-united-sunday-sol", "/es/noticias/crystal-palace-manchester-united-domingo-sol", "2026-12-13T20:00:00+01:00"),
  ...pair("/news/espanyol-celta-monday-night-sol", "/es/noticias/espanyol-celta-lunes-sol", "2026-12-14T21:00:00+01:00"),
  ...pair("/news/zaragoza-barcelona-tuesday-night-sol", "/es/noticias/zaragoza-barcelona-martes-sol", "2026-12-15T21:00:00+01:00"),
  ...pair("/news/christmas-eve-oconnells-sol", "/es/noticias/nochebuena-oconnells-sol", "2026-12-24T18:00:00+01:00"),
  ...pair("/news/manchester-city-brentford-saturday-night-sol", "/es/noticias/manchester-city-brentford-sabado-sol", "2026-12-05T21:00:00+01:00"),
  ...pair("/news/tottenham-arsenal-sunday-afternoon-sol", "/es/noticias/tottenham-arsenal-domingo-sol", "2026-12-06T17:30:00+01:00"),
  ...pair("/news/sevilla-malaga-monday-night-sol", "/es/noticias/sevilla-malaga-lunes-sol", "2026-12-07T21:00:00+01:00"),
  ...pair("/news/barcelona-manchester-city-tuesday-night-sol", "/es/noticias/barcelona-manchester-city-martes-sol", "2026-12-08T21:00:00+01:00"),
  ...pair("/news/arsenal-real-madrid-wednesday-night-sol", "/es/noticias/arsenal-real-madrid-miercoles-sol", "2026-12-09T21:00:00+01:00"),
  ...pair("/news/leinster-sale-champions-cup-saturday-sol", "/es/noticias/leinster-sale-champions-cup-sabado-sol", "2026-12-12T18:30:00+01:00"),
  ...pair("/news/nfl-week-14-sunday-plan-sol", "/es/noticias/nfl-semana-14-domingo-sol", "2026-12-13T22:25:00+01:00"),
  ...pair("/news/real-madrid-dubai-basketball-fans-meeting-point-sol", "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-olympiacos-fans-meeting-point-sol", "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol", "2027-01-07T20:45:00+01:00"),
  ...pair("/news/paris-real-madrid-basketball-thursday-night-sol", "/es/noticias/paris-real-madrid-baloncesto-jueves-sol", "2026-12-10T20:45:00+01:00"),
  ...pair("/news/paris-real-madrid-thursday-evening-plan-sol", "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol", "2026-12-10T20:45:00+01:00"),
  ...pair("/news/chiefs-bengals-fans-meeting-point-sol", "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol", "2026-12-13T19:00:00+01:00"),
  ...pair("/news/saturday-12-december-rugby-premier-league-sol", "/es/noticias/sabado-12-diciembre-rugby-premier-sol", "2026-12-12T21:00:00+01:00"),
  ...pair("/news/paris-real-madrid-madridistas-meeting-point-sol", "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol", "2026-12-10T20:45:00+01:00"),
  ...pair("/news/paris-real-madrid-after-the-game-thursday-night-sol", "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol", "2026-12-10T20:45:00+01:00"),
  ...pair("/news/paris-real-madrid-tonight-first-euroleague-night-sol", "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol", "2026-12-10T20:45:00+01:00"),
  ...pair("/news/sale-sharks-fans-madrid-meeting-point-sol", "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol", "2026-12-12T18:30:00+01:00"),
  ...pair("/news/leinster-sale-first-rugby-match-guide-sol", "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol", "2026-12-12T18:30:00+01:00"),
  ...pair("/news/nfl-week-14-late-games-sunday-sol", "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol", "2026-12-13T22:25:00+01:00"),
  ...pair("/news/real-madrid-dubai-basketball-christmas-week-sol", "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/leinster-sale-saturday-arrival-and-after-sol", "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol", "2026-12-12T18:30:00+01:00"),
  ...pair("/news/nfl-week-14-first-nfl-sunday-guide-sol", "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol", "2026-12-13T22:25:00+01:00"),
  ...pair("/news/champions-cup-saturday-leinster-munster-sol", "/es/noticias/champions-cup-sabado-leinster-munster-sol", "2026-12-12T21:00:00+01:00"),
  ...pair("/news/eagles-colts-fans-meeting-point-sol", "/es/noticias/aficion-eagles-colts-punto-encuentro-sol", "2026-12-13T19:00:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", "2026-12-17T20:45:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", "2026-12-17T20:45:00+01:00"),
  ...pair("/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol", "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", "2026-12-17T20:45:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-visitors-thursday-night-sol", "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", "2026-12-17T20:45:00+01:00"),
  ...pair("/news/nfl-week-16-christmas-in-madrid-sol", "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", "2026-12-27T22:25:00+01:00"),
  ...pair("/news/nfl-week-15-late-games-sunday-sol", "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol", "2026-12-20T22:25:00+01:00"),
  ...pair("/news/nfl-week-15-americans-in-madrid-sol", "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol", "2026-12-20T22:25:00+01:00"),
  ...pair("/news/nfl-week-15-tonight-weekend-plan-sol", "/es/noticias/nfl-semana-15-hoy-y-manana-sol", "2026-12-20T22:25:00+01:00"),
  ...pair("/news/nfl-week-16-sunday-27-december-sol", "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", "2026-12-27T22:25:00+01:00"),
  ...pair("/news/real-madrid-dubai-arena-to-sol-metro", "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-olympiacos-sol-to-arena-metro", "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro", "2027-01-07T20:45:00+01:00"),
  ...pair("/news/nfl-week-16-saturday-night-sol", "/es/noticias/nfl-semana-16-sabado-noche-sol", "2026-12-27T02:00:00+01:00"),
  ...pair("/news/real-madrid-dubai-after-the-game-sol", "/es/noticias/real-madrid-dubai-despues-del-partido-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/nfl-week-16-us-fans-madrid-time-zones-sol", "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", "2026-12-28T02:20:00+01:00"),
  ...pair("/news/real-madrid-dubai-pre-game-arrival-times-sol", "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", "2026-12-25T22:30:00+01:00"),
  ...pair("/news/nfl-christmas-day-arrival-metro-sol", "/es/noticias/nfl-navidad-como-llegar-hora-sol", "2026-12-26T02:15:00+01:00"),
  ...pair("/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", "2026-12-26T02:15:00+01:00"),
  ...pair("/news/nfl-christmas-day-tonight-game-day-sol", "/es/noticias/nfl-navidad-hoy-partidos-sol", "2026-12-26T02:15:00+01:00"),
  ...pair("/news/nfl-week-16-saturday-arrival-plan-sol", "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", "2026-12-27T02:00:00+01:00"),
  ...pair("/news/nfl-week-16-saturday-tonight-live-sol", "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol", "2026-12-27T02:00:00+01:00"),
  ...pair("/news/nfl-week-16-sunday-arrival-plan-sol", "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol", "2026-12-27T22:25:00+01:00"),
  ...pair("/news/real-madrid-dubai-three-days-matchday-checklist-sol", "/es/noticias/real-madrid-dubai-tres-dias-guia-partido-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-dubai-solo-fans-tuesday-sol", "/es/noticias/real-madrid-dubai-ver-solo-martes-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-dubai-join-after-tip-off-catch-up-sol", "/es/noticias/real-madrid-dubai-llegar-con-partido-empezado-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/champions-cup-round-3-french-clubs-pau-toulouse-bordeaux-sol", "/es/noticias/champions-cup-jornada-3-clubes-franceses-pau-toulouse-bordeaux-sol", "2027-01-09T18:30:00+01:00"),
  ...pair("/news/real-madrid-olympiacos-greek-residents-madrid-sol", "/es/noticias/real-madrid-olympiacos-griegos-residentes-madrid-sol", "2027-01-07T20:45:00+01:00"),
  ...pair("/news/three-kings-eve-madrid-2027-alternative-evening-sol", "/es/noticias/noche-de-reyes-madrid-2027-plan-alternativo-sol", "2027-01-05T18:00:00+01:00"),
  ...pair("/news/nfl-week-17-sunday-american-expats-madrid-sol", "/es/noticias/nfl-semana-17-domingo-americanos-en-madrid-sol", "2027-01-03T19:00:00+01:00"),
  ...pair("/news/real-madrid-laguna-tenerife-discover-liga-endesa-sol", "/es/noticias/real-madrid-laguna-tenerife-descubre-liga-endesa-sol", "2027-01-02T21:00:00+01:00"),
  ...pair("/news/anadolu-efes-travelling-fans-madrid-trip-checklist-sol", "/es/noticias/aficion-anadolu-efes-viaje-madrid-preparativos-sol", "2027-01-14T20:45:00+01:00"),
  ...pair("/news/three-kings-madrid-2027-traditions-adult-visitors-sol", "/es/noticias/cabalgata-reyes-madrid-2027-tradiciones-visitantes-sol", "2027-01-05T18:00:00+01:00"),
  ...pair("/news/nfl-week-17-sunday-for-football-fans-sol", "/es/noticias/nfl-semana-17-domingo-para-aficionados-al-futbol-sol", "2027-01-03T22:25:00+01:00"),
  ...pair("/news/real-madrid-laguna-tenerife-watch-tactics-quarter-by-quarter-sol", "/es/noticias/real-madrid-laguna-tenerife-tactica-cuarto-a-cuarto-sol", "2027-01-02T21:00:00+01:00"),
  ...pair("/news/real-madrid-dubai-tonight-evening-for-two-sol", "/es/noticias/real-madrid-dubai-esta-noche-plan-en-pareja-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-anadolu-efes-turkish-residents-students-sol", "/es/noticias/real-madrid-anadolu-efes-turcos-residentes-estudiantes-sol", "2027-01-14T20:45:00+01:00"),
  ...pair("/news/three-kings-parade-madrid-2027-after-parade-sol", "/es/noticias/cabalgata-reyes-madrid-2027-despues-sol", "2027-01-05T18:00:00+01:00"),
  ...pair("/news/nfl-week-17-sunday-mixed-fans-groups-sol", "/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol", "2027-01-04T02:20:00+01:00"),
  ...pair("/news/laguna-tenerife-fans-madrid-real-madrid-acb-sol", "/es/noticias/aficion-laguna-tenerife-madrid-real-madrid-acb-sol", "2027-01-02T21:00:00+01:00"),
  ...pair("/news/real-madrid-dubai-friends-predictions-night-sol", "/es/noticias/real-madrid-dubai-pronosticos-entre-amigos-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-dubai-tomorrow-international-students-sol", "/es/noticias/real-madrid-dubai-manana-estudiantes-internacionales-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-laguna-tenerife-after-game-arena-to-sol", "/es/noticias/real-madrid-laguna-tenerife-despues-partido-sol", "2027-01-02T21:00:00+01:00"),
  ...pair("/news/nfl-week-17-saturday-beginners-guide-sol", "/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol", "2027-01-03T02:00:00+01:00"),
  ...pair("/news/real-madrid-olympiacos-split-group-greek-fans-sol", "/es/noticias/real-madrid-olympiacos-grupo-dividido-aficion-griega-sol", "2027-01-07T20:45:00+01:00"),
  ...pair("/news/champions-cup-round-3-irish-rugby-weekend-sol", "/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol", "2027-01-10T16:15:00+01:00"),
  ...pair("/news/real-madrid-laguna-tenerife-basketball-meeting-point-sol", "/es/noticias/real-madrid-laguna-tenerife-punto-encuentro-sol", "2027-01-02T21:00:00+01:00"),
  ...pair("/news/nfl-week-17-eagles-49ers-late-sunday-sol", "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol", "2027-01-05T02:15:00+01:00"),
  ...pair("/news/real-madrid-anadolu-efes-sol-to-arena-metro", "/es/noticias/real-madrid-anadolu-efes-metro-sol-arena", "2027-01-14T20:45:00+01:00"),
  ...pair("/news/real-madrid-dubai-visiting-fans-sol-guide", "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/nfl-week-17-saturday-night-full-schedule-sol", "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol", "2027-01-05T02:15:00+01:00"),
  ...pair("/news/real-madrid-olympiacos-watch-live-sol-without-ticket", "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol", "2027-01-07T20:45:00+01:00"),
  ...pair("/news/real-madrid-dubai-sol-hotels-evening-plan", "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-anadolu-efes-fans-meeting-point-sol", "/es/noticias/real-madrid-anadolu-efes-punto-encuentro-sol", "2027-01-14T20:45:00+01:00"),
  ...pair("/news/nfl-week-16-49ers-chiefs-late-window-sol", "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", "2026-12-27T22:25:00+01:00"),
  ...pair("/news/real-madrid-dubai-watch-without-ticket-sol", "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/nfl-week-17-early-sunday-games-19h-sol", "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol", "2027-01-03T19:00:00+01:00"),
  ...pair("/news/real-madrid-olympiacos-after-the-game-sol", "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol", "2027-01-07T20:45:00+01:00"),
  ...pair("/news/nfl-week-17-lions-bears-late-games-sol", "/es/noticias/nfl-semana-17-lions-bears-noche-sol", "2027-01-03T22:25:00+01:00"),
  ...pair("/news/real-madrid-olympiacos-pre-game-sol-thursday", "/es/noticias/real-madrid-olympiacos-previa-jueves-sol", "2027-01-07T20:45:00+01:00"),
  ...pair("/news/nfl-week-16-post-christmas-weekend-sol", "/es/noticias/nfl-semana-16-finde-tras-navidad-sol", "2026-12-27T22:25:00+01:00"),
  ...pair("/news/nfl-week-17-new-year-sunday-sol", "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", "2027-01-03T22:25:00+01:00"),
  ...pair("/news/christmas-lights-plans-near-sol", "/es/noticias/planes-luces-navidad-junto-sol", "2027-01-06T23:59:00+01:00"),
  ...pair("/news/tardeo-and-drinks-near-sol", "/es/noticias/tardeo-y-copas-junto-sol", "2026-12-31T23:59:00+01:00"),
  ...pair("/news/weekend-matches-18-21-december-sol", "/es/noticias/partidos-finde-18-21-diciembre-sol", "2026-12-21T21:00:00+01:00"),
  ...pair("/news/nfl-christmas-day-friday-25-december-sol", "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol", "2026-12-25T22:30:00+01:00"),
  ...pair("/news/premier-league-boxing-day-saturday-26-december-sol", "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol", "2026-12-26T21:00:00+01:00"),
  ...pair("/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol", "/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol", "2026-12-30T21:15:00+01:00"),
  ...pair("/news/copa-del-rey-octavos-january-2027-sol", "/es/noticias/copa-del-rey-octavos-enero-2027-sol", "2027-01-07T21:00:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-before-game-sol-to-arena", "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon", "2026-12-17T20:45:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-after-game-arena-to-sol", "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol", "2026-12-17T20:45:00+01:00"),
  ...pair("/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol", "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/nfl-week-15-saturday-night-double-sol", "/es/noticias/nfl-semana-15-noche-del-sabado-sol", "2026-12-20T02:20:00+01:00"),
  ...pair("/news/leinster-sale-tonight-madrid-rugby-players-sol", "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol", "2026-12-12T18:30:00+01:00"),
  ...pair("/news/nfl-week-14-americans-in-madrid-sunday-sol", "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol", "2026-12-13T22:25:00+01:00"),
  ...pair("/news/real-madrid-dubai-first-euroleague-game-guide-sol", "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol", "2026-12-29T21:00:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", "2026-12-17T20:45:00+01:00"),
  ...pair("/news/real-madrid-valencia-basket-copa-thursday-17-sol", "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol", "2026-12-17T21:00:00+01:00"),
  ...pair("/news/nfl-week-15-sunday-plan-sol", "/es/noticias/nfl-semana-15-domingo-sol", "2026-12-20T22:25:00+01:00"),
  ...pair("/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol", null, "2026-12-13T21:00:00+01:00"),
  ...pair("/es/noticias/aficion-osasuna-diciembre-sol", null, "2026-12-16T21:00:00+01:00"),
  ...pair("/es/noticias/domingo-20-diciembre-laliga-punto-encuentro-sol", null, "2026-12-20T18:30:00+01:00"),
  ...pair("/es/noticias/aficion-valencia-basket-jueves-movistar-sol", null, "2026-12-17T20:45:00+01:00"),
  ...pair("/news/barca-fans-madrid-basketball-clasico-sol", "/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol", "2026-12-03T20:45:00+01:00"),
  ...pair("/news/real-madrid-barcelona-basketball-tonight-timeline-sol", "/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol", "2026-12-03T20:45:00+01:00"),
  ...pair("/news/spain-chile-rugby-saturday-sol", "/es/noticias/espana-chile-rugby-sabado-sol", "2026-11-14T17:00:00+01:00"),
  ...pair("/news/spain-england-sunday-night-sol", "/es/noticias/espana-inglaterra-domingo-sol", "2026-11-15T20:45:00+01:00"),
  ...pair("/news/ireland-kosovo-tuesday-night-sol", "/es/noticias/irlanda-kosovo-martes-sol", "2026-11-17T20:45:00+01:00"),
  ...pair("/news/real-madrid-inter-womens-champions-league-sol", "/es/noticias/real-madrid-inter-champions-femenina-sol", "2026-11-18T18:45:00+01:00"),
  ...pair("/news/inter-fans-madrid-womens-champions-league-sol", "/es/noticias/aficionados-inter-madrid-champions-femenina-sol", "2026-11-18T18:45:00+01:00"),
  // Rugby Saturday 21 Nov: last kickoff 21:10.
  ...pair("/news/rugby-saturday-sol-21-nov", "/es/noticias/rugby-sabado-sol-21-nov", "2026-11-21T21:10:00+01:00"),
  ...pair("/news/newcastle-arsenal-saturday-night-sol", "/es/noticias/newcastle-arsenal-sabado-sol", "2026-11-21T18:30:00+01:00"),
  ...pair("/news/liverpool-manchester-united-sunday-sol", "/es/noticias/liverpool-manchester-united-domingo-sol", "2026-11-22T17:30:00+01:00"),
  ...pair("/news/real-madrid-psv-tuesday-night-sol", "/es/noticias/real-madrid-psv-martes-sol", "2026-11-24T21:00:00+01:00"),
  ...pair("/news/atletico-viking-wednesday-night-sol", "/es/noticias/atletico-viking-miercoles-sol", "2026-11-25T21:00:00+01:00"),
  ...pair("/news/arsenal-manchester-city-sunday-sol", "/es/noticias/arsenal-manchester-city-domingo-sol", "2026-11-29T17:30:00+01:00"),
  // Finals weekend: last match is the final, Sun 29 Nov 17:40.
  ...pair("/news/nations-championship-finals-twickenham-sol", "/es/noticias/nations-championship-finals-fin-de-semana-sol", "2026-11-29T17:40:00+01:00"),
  // Own-layout /news match pages (EN only) — kickoff from page metadata/comments.
  ...pair("/news/bryan-adams-madrid-gig-night-sol", null, "2026-11-10T20:30:00+01:00"),
  ...pair("/news/tokio-hotel-madrid-gig-night-sol", null, "2026-11-23T20:00:00+01:00"),
  ...pair("/news/duran-duran-madrid-gig-night-sol", null, "2026-11-06T21:00:00+01:00"),
  ...pair("/news/atletico-barcelona-sunday-night-sol", null, "2026-11-08T21:00:00+01:00"),
  ...pair("/news/england-croatia-thursday-night-sol", null, "2026-11-12T20:45:00+01:00"),
  ...pair("/news/serbia-germany-friday-night-sol", null, "2026-11-13T20:45:00+01:00"),
  ...pair("/news/germany-netherlands-monday-night-sol", null, "2026-11-16T20:45:00+01:00"),
  ...pair("/news/real-madrid-celta-saturday-night-sol", null, "2026-11-21T21:00:00+01:00"),
  ...pair("/news/real-madrid-zalgiris-wednesday-night-sol", null, "2026-11-25T20:45:00+01:00"),
  ...pair("/news/after-real-madrid-zalgiris-goya-to-sol", "/es/noticias/despues-real-madrid-zalgiris-goya-a-sol", "2026-11-25T20:45:00+01:00"),
  ...pair("/news/nations-championship-finals-weekend-plan-sol", "/es/noticias/finales-nations-championship-plan-finde-sol", "2026-11-29T17:40:00+01:00"),
  ...pair("/news/ireland-australia-rugby-friday-night-sol", "/es/noticias/irlanda-australia-rugby-viernes-noche-sol", "2026-11-27T21:10:00+01:00"),
  ...pair("/news/france-south-africa-rugby-final-sunday-sol", "/es/noticias/final-rugby-francia-sudafrica-domingo-sol", "2026-11-29T17:40:00+01:00"),
  ...pair("/news/real-madrid-alaves-saturday-night-sol", null, "2026-11-28T21:00:00+01:00"),
  ...pair("/news/movistar-arena-bayern-fans-bar", null, "2026-12-15T20:45:00+01:00"),
  ...pair("/de/real-madrid-bayern-basketball-treffpunkt-sol", null, "2026-12-15T20:45:00+01:00"),
  ...pair("/news/scotland-argentina-rugby-sunday-sol", "/es/noticias/escocia-argentina-rugby-domingo-sol", "2026-11-29T14:10:00+01:00"),
  ...pair("/news/real-madrid-bayern-sol-goya-and-back", null, "2026-12-15T20:45:00+01:00"),
  ...pair("/de/real-madrid-bayern-hin-und-zurueck-sol-goya", null, "2026-12-15T20:45:00+01:00"),
  ...pair("/news/real-madrid-bayern-match-day-timing-sol", null, "2026-12-15T20:45:00+01:00"),
  ...pair("/de/real-madrid-bayern-spieltag-zeitplan-sol", null, "2026-12-15T20:45:00+01:00"),
  ...pair("/news/lask-fans-madrid-meeting-point-sol", null, "2027-01-19T21:00:00+01:00"),
  ...pair("/de/real-madrid-lask-treffpunkt-sol", null, "2027-01-19T21:00:00+01:00"),
  ...pair("/news/six-nations-2027-ireland-madrid-sol", "/es/noticias/seis-naciones-2027-irlanda-madrid-sol", "2027-03-13T21:10:00+01:00"),
  ...pair("/news/st-patricks-day-2027-wednesday-sol", "/es/noticias/san-patricio-2027-miercoles-sol", "2027-03-17T18:00:00+01:00"),
  ...pair("/news/virtus-bologna-real-madrid-tuesday-night-sol", "/es/noticias/virtus-bologna-real-madrid-martes-noche-sol", "2026-12-22T20:30:00+01:00"),
  // Visiting-fans match guides (lib/fan-campaign-three-bars.ts eventDay + kickoff).
  ...pair("/news/psv-fans-three-bars-sol", "/news/psv-fans-drie-bars-sol", "2026-11-24T21:00:00+01:00"),
  ...pair("/news/viking-fans-three-bars-sol", "/news/viking-fans-tre-barer-sol", "2026-11-25T21:00:00+01:00"),
  ...pair("/news/zalgiris-fans-three-bars-sol", "/news/zalgiris-fans-trys-barai-sol", "2026-11-25T20:45:00+01:00"),
  // Sunday 8 Nov match pages at the site root.
  ...pair("/liverpool-1500-usual-lock-oconnells", "/es/liverpool-1500-cerrojo-habitual-oconnells", "2026-11-08T15:00:00+01:00"),
  ...pair("/chelsea-1500-same-english-hour", "/es/chelsea-1500-misma-hora-inglesa", "2026-11-08T15:00:00+01:00"),
  ...pair("/united-1730-after-the-pair-oconnells", "/es/united-1730-despues-del-par-oconnells", "2026-11-08T17:30:00+01:00"),
  ...pair("/evening-nfl-then-atleti-barca-this-door", "/es/nfl-noche-luego-atleti-barca-esta-puerta", "2026-11-08T21:00:00+01:00"),
  ...pair("/nfl-sunday-8-nov-oconnells", "/es/nfl-domingo-8-nov-oconnells", "2026-11-08T22:25:00+01:00"),
  ...pair("/nfl-fans-saturday-oconnells", "/es/fin-de-semana-nfl-oconnells", "2026-11-08T15:30:00+01:00"),
  ...pair("/4-bars-one-fan-weekend", "/es/cuatro-bares-fin-de-semana", "2026-11-08T15:30:00+01:00"),
]);

/** True when the page's last match has been played at build time. */
export function isPlayedMatchPage(path: string, now: Date = agendaBuildNow()): boolean {
  const iso = MATCH_PAGE_LAST_KICKOFF[path];
  if (!iso) return false;
  const start = Date.parse(iso);
  if (Number.isNaN(start)) return false;
  // Orden del dueño 23 nov 2026 11:02: no se desindexa nada nuevo. Regla congelada:
  // solo las páginas ya en noindex en f2e36e9 (saque anterior al corte) siguen así.
  if (start >= NOINDEX_FREEZE_CUTOFF) return false;
  return now.getTime() >= start + MATCH_PLAYED_AFTER_MIN * 60_000;
}

/** Corte fijo: ninguna página con saque posterior se desindexa nunca. */
const NOINDEX_FREEZE_CUTOFF = Date.parse("2026-11-23T11:02:00+01:00");
