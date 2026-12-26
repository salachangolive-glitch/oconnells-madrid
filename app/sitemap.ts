import type { MetadataRoute } from "next";
import LASTMOD from "@/lib/lastmod.json";
import { isPlayedMatchPage } from "@/lib/match-pages";
import { ALL_CONTENT_PATHS, getSiteUrl, HREFLANG_GROUPS, HREFLANG_PAIRS } from "@/lib/venue";

const HOME_GROUP = HREFLANG_GROUPS["/"];

/** Home EN/ES + German index /de: en/es/de/x-default alternates. */
function homeAlternates(base: string, path: string) {
  if (!HOME_GROUP?.es || !HOME_GROUP.de || !["/", "/es", "/de"].includes(path)) return undefined;
  return {
    languages: {
      en: `${base}/`,
      es: `${base}${HOME_GROUP.es}`,
      de: `${base}${HOME_GROUP.de}`,
      "x-default": `${base}/`,
    },
  };
}

/** News & TR pages: sitemap carries reciprocal alternates (hreflang). */
function newsAlternates(base: string, path: string) {
  const group = Object.values(HREFLANG_GROUPS).find(
    (g) =>
      (g.tr && (g.en === path || g.tr === path)) ||
      (g.it && g.fr && [g.en, g.it, g.fr, g.de].includes(path)),
  );
  if (group?.it && group.fr) {
    return {
      languages: {
        en: `${base}${group.en}`,
        it: `${base}${group.it}`,
        fr: `${base}${group.fr}`,
        ...(group.de ? { de: `${base}${group.de}` } : {}),
        "x-default": `${base}${group.en}`,
      },
    };
  }
  if (group?.tr) {
    return {
      languages: {
        en: `${base}${group.en}`,
        tr: `${base}${group.tr}`,
        "x-default": `${base}${group.en}`,
      },
    };
  }
  const isNews = path.startsWith("/news/") || path.startsWith("/es/noticias/");
  if (!isNews) return undefined;
  const en = path.startsWith("/es/")
    ? Object.entries(HREFLANG_PAIRS).find(([, es]) => es === path)?.[0]
    : path;
  const es = en ? HREFLANG_PAIRS[en] : undefined;
  if (!en || !es) return undefined;
  return {
    languages: {
      en: `${base}${en}`,
      es: `${base}${es}`,
      "x-default": `${base}${en}`,
    },
  };
}

export const dynamic = "force-static";

/**
 * Event pages leave the sitemap once the event day is over (Madrid date).
 * Pages stay online (they may have traffic); only the sitemap entry goes.
 */
const EVENT_LAST_DAY: Record<string, string> = {
  "/halloween-madrid-sol": "2026-10-31",
  "/es/halloween-madrid-sol": "2026-10-31",
  "/news/getafe-brighton-thursday-night-sol": "2026-11-05",
  "/es/noticias/getafe-brighton-jueves-sol": "2026-11-05",
  "/ca/getafe-inter-escaldes-punt-trobada-sol": "2026-12-10",
  "/es/noticias/getafe-inter-escaldes-jueves-sol": "2026-12-10",
  "/news/tottenham-fulham-thursday-night-sol": "2026-12-03",
  "/es/noticias/tottenham-fulham-jueves-sol": "2026-12-03",
  "/news/espanyol-alaves-friday-night-sol": "2026-12-04",
  "/es/noticias/espanyol-alaves-viernes-sol": "2026-12-04",
  "/news/manchester-city-brentford-saturday-night-sol": "2026-12-05",
  "/es/noticias/manchester-city-brentford-sabado-sol": "2026-12-05",
  "/news/tottenham-arsenal-sunday-afternoon-sol": "2026-12-06",
  "/es/noticias/tottenham-arsenal-domingo-sol": "2026-12-06",
  "/news/sevilla-malaga-monday-night-sol": "2026-12-07",
  "/es/noticias/sevilla-malaga-lunes-sol": "2026-12-07",
  "/news/barcelona-manchester-city-tuesday-night-sol": "2026-12-08",
  "/es/noticias/barcelona-manchester-city-martes-sol": "2026-12-08",
  "/news/arsenal-real-madrid-wednesday-night-sol": "2026-12-09",
  "/es/noticias/arsenal-real-madrid-miercoles-sol": "2026-12-09",
  "/news/elche-sevilla-friday-night-sol": "2026-12-11",
  "/es/noticias/elche-sevilla-viernes-sol": "2026-12-11",
  "/news/christmas-eve-oconnells-sol": "2026-12-24",
  "/es/noticias/nochebuena-oconnells-sol": "2026-12-24",
  "/news/ac-milan-napoli-serie-a-sunday-sol": "2026-12-12",
  "/es/noticias/ac-milan-napoli-serie-a-domingo-sol": "2026-12-12",
  "/news/crystal-palace-manchester-united-sunday-sol": "2026-12-13",
  "/es/noticias/crystal-palace-manchester-united-domingo-sol": "2026-12-13",
  "/news/espanyol-celta-monday-night-sol": "2026-12-14",
  "/es/noticias/espanyol-celta-lunes-sol": "2026-12-14",
  "/news/zaragoza-barcelona-tuesday-night-sol": "2026-12-15",
  "/es/noticias/zaragoza-barcelona-martes-sol": "2026-12-15",
  "/news/leinster-sale-champions-cup-saturday-sol": "2026-12-12",
  "/es/noticias/leinster-sale-champions-cup-sabado-sol": "2026-12-12",
  "/news/nfl-week-14-sunday-plan-sol": "2026-12-13",
  "/es/noticias/nfl-semana-14-domingo-sol": "2026-12-13",
  "/news/real-madrid-dubai-basketball-fans-meeting-point-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol": "2026-12-29",
  "/news/real-madrid-olympiacos-fans-meeting-point-sol": "2027-01-07",
  "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol": "2027-01-07",
  "/news/paris-real-madrid-basketball-thursday-night-sol": "2026-12-10",
  "/es/noticias/paris-real-madrid-baloncesto-jueves-sol": "2026-12-10",
  "/news/paris-real-madrid-thursday-evening-plan-sol": "2026-12-10",
  "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol": "2026-12-10",
  "/news/chiefs-bengals-fans-meeting-point-sol": "2026-12-13",
  "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol": "2026-12-13",
  "/news/saturday-12-december-rugby-premier-league-sol": "2026-12-12",
  "/es/noticias/sabado-12-diciembre-rugby-premier-sol": "2026-12-12",
  "/news/paris-real-madrid-madridistas-meeting-point-sol": "2026-12-10",
  "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol": "2026-12-10",
  "/news/paris-real-madrid-after-the-game-thursday-night-sol": "2026-12-10",
  "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol": "2026-12-10",
  "/news/paris-real-madrid-tonight-first-euroleague-night-sol": "2026-12-10",
  "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol": "2026-12-10",
  "/news/sale-sharks-fans-madrid-meeting-point-sol": "2026-12-12",
  "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol": "2026-12-12",
  "/news/leinster-sale-first-rugby-match-guide-sol": "2026-12-12",
  "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol": "2026-12-12",
  "/news/nfl-week-14-late-games-sunday-sol": "2026-12-13",
  "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol": "2026-12-13",
  "/news/real-madrid-dubai-basketball-christmas-week-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol": "2026-12-29",
  "/news/leinster-sale-saturday-arrival-and-after-sol": "2026-12-12",
  "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol": "2026-12-12",
  "/news/nfl-week-14-first-nfl-sunday-guide-sol": "2026-12-13",
  "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol": "2026-12-13",
  "/news/champions-cup-saturday-leinster-munster-sol": "2026-12-12",
  "/es/noticias/champions-cup-sabado-leinster-munster-sol": "2026-12-12",
  "/news/eagles-colts-fans-meeting-point-sol": "2026-12-13",
  "/es/noticias/aficion-eagles-colts-punto-encuentro-sol": "2026-12-13",
  "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol": "2026-12-17",
  "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol": "2026-12-17",
  "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol": "2026-12-29",
  "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol": "2026-12-17",
  "/news/real-madrid-valencia-basket-visitors-thursday-night-sol": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol": "2026-12-17",
  "/news/nfl-week-16-christmas-in-madrid-sol": "2026-12-27",
  "/es/noticias/nfl-semana-16-navidad-en-madrid-sol": "2026-12-27",
  "/news/nfl-week-15-late-games-sunday-sol": "2026-12-20",
  "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol": "2026-12-20",
  "/news/nfl-week-15-americans-in-madrid-sol": "2026-12-20",
  "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol": "2026-12-20",
  "/news/nfl-week-15-tonight-weekend-plan-sol": "2026-12-20",
  "/es/noticias/nfl-semana-15-hoy-y-manana-sol": "2026-12-20",
  "/news/nfl-week-16-sunday-27-december-sol": "2026-12-27",
  "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol": "2026-12-27",
  "/news/real-madrid-dubai-arena-to-sol-metro": "2026-12-29",
  "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro": "2026-12-29",
  "/news/real-madrid-olympiacos-sol-to-arena-metro": "2027-01-07",
  "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro": "2027-01-07",
  "/news/nfl-week-16-saturday-night-sol": "2026-12-27",
  "/es/noticias/nfl-semana-16-sabado-noche-sol": "2026-12-27",
  "/news/real-madrid-dubai-after-the-game-sol": "2026-12-29",
  "/news/nfl-week-16-us-fans-madrid-time-zones-sol": "2026-12-28",
  "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol": "2026-12-28",
  "/news/real-madrid-dubai-pre-game-arrival-times-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol": "2026-12-29",
  "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol": "2026-12-25",
  "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol": "2026-12-25",
  "/news/nfl-christmas-day-arrival-metro-sol": "2026-12-25",
  "/es/noticias/nfl-navidad-como-llegar-hora-sol": "2026-12-25",
  "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol": "2026-12-25",
  "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol": "2026-12-25",
  "/news/nfl-christmas-day-tonight-game-day-sol": "2026-12-25",
  "/es/noticias/nfl-navidad-hoy-partidos-sol": "2026-12-25",
  "/news/nfl-week-16-saturday-arrival-plan-sol": "2026-12-26",
  "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol": "2026-12-26",
  "/news/nfl-week-16-saturday-tonight-live-sol": "2026-12-26",
  "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol": "2026-12-26",
  "/news/nfl-week-16-sunday-arrival-plan-sol": "2026-12-27",
  "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol": "2026-12-27",
  "/news/real-madrid-dubai-three-days-matchday-checklist-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-tres-dias-guia-partido-sol": "2026-12-29",
  "/news/real-madrid-laguna-tenerife-basketball-meeting-point-sol": "2027-01-02",
  "/es/noticias/real-madrid-laguna-tenerife-punto-encuentro-sol": "2027-01-02",
  "/news/nfl-week-17-eagles-49ers-late-sunday-sol": "2027-01-04",
  "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol": "2027-01-04",
  "/news/real-madrid-anadolu-efes-sol-to-arena-metro": "2027-01-14",
  "/es/noticias/real-madrid-anadolu-efes-metro-sol-arena": "2027-01-14",
  "/news/real-madrid-dubai-visiting-fans-sol-guide": "2026-12-29",
  "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol": "2026-12-29",
  "/news/nfl-week-17-saturday-night-full-schedule-sol": "2027-01-04",
  "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol": "2027-01-04",
  "/news/real-madrid-olympiacos-watch-live-sol-without-ticket": "2027-01-07",
  "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol": "2027-01-07",
  "/news/real-madrid-dubai-sol-hotels-evening-plan": "2026-12-29",
  "/es/noticias/real-madrid-dubai-plan-noche-centro-sol": "2026-12-29",
  "/news/real-madrid-anadolu-efes-fans-meeting-point-sol": "2027-01-14",
  "/es/noticias/real-madrid-anadolu-efes-punto-encuentro-sol": "2027-01-14",
  "/news/nfl-week-16-49ers-chiefs-late-window-sol": "2026-12-27",
  "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol": "2026-12-27",
  "/news/real-madrid-dubai-watch-without-ticket-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol": "2026-12-29",
  "/news/nfl-week-17-early-sunday-games-19h-sol": "2027-01-03",
  "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol": "2027-01-03",
  "/news/real-madrid-olympiacos-after-the-game-sol": "2027-01-07",
  "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol": "2027-01-07",
  "/es/noticias/real-madrid-dubai-despues-del-partido-sol": "2026-12-29",
  "/news/nfl-week-17-lions-bears-late-games-sol": "2027-01-03",
  "/es/noticias/nfl-semana-17-lions-bears-noche-sol": "2027-01-03",
  "/news/real-madrid-olympiacos-pre-game-sol-thursday": "2027-01-07",
  "/es/noticias/real-madrid-olympiacos-previa-jueves-sol": "2027-01-07",
  "/news/nfl-week-16-post-christmas-weekend-sol": "2026-12-27",
  "/es/noticias/nfl-semana-16-finde-tras-navidad-sol": "2026-12-27",
  "/news/nfl-week-17-new-year-sunday-sol": "2027-01-03",
  "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol": "2027-01-03",
  "/news/christmas-lights-plans-near-sol": "2027-01-06",
  "/es/noticias/planes-luces-navidad-junto-sol": "2027-01-06",
  "/news/tardeo-and-drinks-near-sol": "2026-12-31",
  "/es/noticias/tardeo-y-copas-junto-sol": "2026-12-31",
  "/news/weekend-matches-18-21-december-sol": "2026-12-21",
  "/es/noticias/partidos-finde-18-21-diciembre-sol": "2026-12-21",
  "/news/nfl-christmas-day-friday-25-december-sol": "2026-12-25",
  "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol": "2026-12-25",
  "/news/premier-league-boxing-day-saturday-26-december-sol": "2026-12-26",
  "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol": "2026-12-26",
  "/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol": "2026-12-30",
  "/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol": "2026-12-30",
  "/news/copa-del-rey-octavos-january-2027-sol": "2027-01-07",
  "/es/noticias/copa-del-rey-octavos-enero-2027-sol": "2027-01-07",
  "/news/real-madrid-valencia-basket-before-game-sol-to-arena": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon": "2026-12-17",
  "/news/real-madrid-valencia-basket-after-game-arena-to-sol": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol": "2026-12-17",
  "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol": "2026-12-29",
  "/news/nfl-week-15-saturday-night-double-sol": "2026-12-20",
  "/es/noticias/nfl-semana-15-noche-del-sabado-sol": "2026-12-20",
  "/news/leinster-sale-tonight-madrid-rugby-players-sol": "2026-12-12",
  "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol": "2026-12-12",
  "/news/nfl-week-14-americans-in-madrid-sunday-sol": "2026-12-13",
  "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol": "2026-12-13",
  "/news/real-madrid-dubai-first-euroleague-game-guide-sol": "2026-12-29",
  "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol": "2026-12-29",
  "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol": "2026-12-17",
  "/news/real-madrid-valencia-basket-copa-thursday-17-sol": "2026-12-17",
  "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol": "2026-12-17",
  "/news/nfl-week-15-sunday-plan-sol": "2026-12-20",
  "/es/noticias/nfl-semana-15-domingo-sol": "2026-12-20",
  "/es/noticias/aficion-osasuna-diciembre-sol": "2026-12-16",
  "/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol": "2026-12-13",
  "/es/noticias/domingo-20-diciembre-laliga-punto-encuentro-sol": "2026-12-20",
  "/es/noticias/aficion-valencia-basket-jueves-movistar-sol": "2026-12-17",
  "/news/duran-duran-madrid-gig-night-sol": "2026-11-07",
  "/liverpool-1500-usual-lock-oconnells": "2026-11-08",
  "/es/liverpool-1500-cerrojo-habitual-oconnells": "2026-11-08",
  "/chelsea-1500-same-english-hour": "2026-11-08",
  "/es/chelsea-1500-misma-hora-inglesa": "2026-11-08",
  "/united-1730-after-the-pair-oconnells": "2026-11-08",
  "/es/united-1730-despues-del-par-oconnells": "2026-11-08",
  "/news/bryan-adams-madrid-gig-night-sol": "2026-11-10",
  "/news/czechia-spain-thursday-night-sol": "2026-11-12",
  "/es/noticias/chequia-espana-jueves-sol": "2026-11-12",
  "/news/england-croatia-thursday-night-sol": "2026-11-12",
  "/news/real-madrid-crvena-zvezda-thursday-sol": "2026-11-12",
  "/es/noticias/real-madrid-crvena-zvezda-jueves-sol": "2026-11-12",
  "/news/serbia-germany-friday-night-sol": "2026-11-13",
  "/news/spain-chile-rugby-saturday-sol": "2026-11-14",
  "/es/noticias/espana-chile-rugby-sabado-sol": "2026-11-14",
  "/news/spain-england-sunday-night-sol": "2026-11-15",
  "/es/noticias/espana-inglaterra-domingo-sol": "2026-11-15",
  "/news/germany-netherlands-monday-night-sol": "2026-11-16",
  "/news/real-madrid-inter-womens-champions-league-sol": "2026-11-18",
  "/es/noticias/real-madrid-inter-champions-femenina-sol": "2026-11-18",
  "/news/inter-fans-madrid-womens-champions-league-sol": "2026-11-18",
  "/es/noticias/aficionados-inter-madrid-champions-femenina-sol": "2026-11-18",
  "/news/ireland-kosovo-tuesday-night-sol": "2026-11-17",
  "/es/noticias/irlanda-kosovo-martes-sol": "2026-11-17",
  "/news/rugby-saturday-sol-21-nov": "2026-11-21",
  "/es/noticias/rugby-sabado-sol-21-nov": "2026-11-21",
  "/news/nations-championship-finals-twickenham-sol": "2026-11-29",
  "/es/noticias/nations-championship-finals-fin-de-semana-sol": "2026-11-29",
  "/news/nations-championship-finals-weekend-plan-sol": "2026-11-29",
  "/es/noticias/finales-nations-championship-plan-finde-sol": "2026-11-29",
  "/news/ireland-australia-rugby-friday-night-sol": "2026-11-29",
  "/es/noticias/irlanda-australia-rugby-viernes-noche-sol": "2026-11-29",
  "/news/france-south-africa-rugby-final-sunday-sol": "2026-11-29",
  "/es/noticias/final-rugby-francia-sudafrica-domingo-sol": "2026-11-29",
  "/news/newcastle-arsenal-saturday-night-sol": "2026-11-21",
  "/es/noticias/newcastle-arsenal-sabado-sol": "2026-11-21",
  "/news/liverpool-manchester-united-sunday-sol": "2026-11-22",
  "/es/noticias/liverpool-manchester-united-domingo-sol": "2026-11-22",
  "/news/arsenal-manchester-city-sunday-sol": "2026-11-29",
  "/es/noticias/arsenal-manchester-city-domingo-sol": "2026-11-29",
  "/news/real-madrid-celta-saturday-night-sol": "2026-11-21",
  "/news/real-madrid-alaves-saturday-night-sol": "2026-11-28",
  "/news/tokio-hotel-madrid-gig-night-sol": "2026-11-23",
  "/news/psv-fans-three-bars-sol": "2026-11-24",
  "/news/psv-fans-drie-bars-sol": "2026-11-24",
  "/news/viking-fans-three-bars-sol": "2026-11-25",
  "/news/viking-fans-tre-barer-sol": "2026-11-25",
  "/news/real-madrid-psv-tuesday-night-sol": "2026-11-24",
  "/es/noticias/real-madrid-psv-martes-sol": "2026-11-24",
  "/news/real-madrid-zalgiris-wednesday-night-sol": "2026-11-25",
  "/news/after-real-madrid-zalgiris-goya-to-sol": "2026-11-25",
  "/es/noticias/despues-real-madrid-zalgiris-goya-a-sol": "2026-11-25",
  "/news/atletico-viking-wednesday-night-sol": "2026-11-25",
  "/news/movistar-arena-bayern-fans-bar": "2026-12-15",
  "/de/real-madrid-bayern-basketball-treffpunkt-sol": "2026-12-15",
  "/news/real-madrid-bayern-sol-goya-and-back": "2026-12-15",
  "/de/real-madrid-bayern-hin-und-zurueck-sol-goya": "2026-12-15",
  "/news/real-madrid-bayern-match-day-timing-sol": "2026-12-15",
  "/de/real-madrid-bayern-spieltag-zeitplan-sol": "2026-12-15",
  "/news/lask-fans-madrid-meeting-point-sol": "2027-01-20",
  "/de/real-madrid-lask-treffpunkt-sol": "2027-01-20",
  "/news/new-years-eve-sol-practical-guide": "2026-12-31",
  "/es/noticias/nochevieja-sol-guia-practica": "2026-12-31",
  "/news/six-nations-2027-ireland-madrid-sol": "2027-03-13",
  "/es/noticias/seis-naciones-2027-irlanda-madrid-sol": "2027-03-13",
  "/news/st-patricks-day-2027-wednesday-sol": "2027-03-17",
  "/es/noticias/san-patricio-2027-miercoles-sol": "2027-03-17",
  "/news/virtus-bologna-real-madrid-tuesday-night-sol": "2026-12-22",
  "/es/noticias/virtus-bologna-real-madrid-martes-noche-sol": "2026-12-22",
  "/news/scotland-argentina-rugby-sunday-sol": "2026-11-29",
  "/es/noticias/escocia-argentina-rugby-domingo-sol": "2026-11-29",
  "/es/noticias/atletico-viking-miercoles-sol": "2026-11-25",
};

/** Reachable URLs omitted from the index (noindex pages). */
const SITEMAP_EXCLUDE = new Set([
  "/news/zalgiris-fans-three-bars-sol",
  "/news/zalgiris-fans-trys-barai-sol",
  // Oktoberfest Madrid 2026 retired 16 Nov 2026 (ended 15 Nov); stubs 301 away.
  "/oktoberfest-madrid-sol",
  "/es/oktoberfest-madrid-sol",
  "/de/oktoberfest-madrid-sol",
  // Past NFL pages (Bengals–Falcons weekend, 6–8 Nov 2026): noindex, owner order 23 Nov 2026.
  // The one permanent NFL page is /nfl-madrid (EN) and /es/nfl-madrid (ES).
  "/nfl-fans-saturday-oconnells",
  "/nfl-sunday-8-nov-oconnells",
  "/evening-nfl-then-atleti-barca-this-door",
  "/4-bars-one-fan-weekend",
  "/news/before-after-bernabeu-nfl-sol",
  "/news/nfl-meeting-point-sol",
  "/news/where-to-watch-nfl-madrid-sol",
  "/news/four-bars-fan-weekend-sol",
  "/es/fin-de-semana-nfl-oconnells",
  "/es/nfl-domingo-8-nov-oconnells",
  "/es/nfl-noche-luego-atleti-barca-esta-puerta",
  "/es/noticias/antes-despues-bernabeu-nfl-sol",
  "/es/noticias/punto-encuentro-nfl-sol",
  "/es/noticias/donde-ver-nfl-madrid-sol",
  "/es/cuatro-bares-fin-de-semana",
  "/es/noticias/cuatro-bares-finde-sol",
]);

function madridYmd(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(d);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const today = madridYmd(new Date());
  const lastmod = LASTMOD as Record<string, string>;

  return ALL_CONTENT_PATHS.filter((path) => {
    if (SITEMAP_EXCLUDE.has(path)) return false;
    // Owner order 23 Nov 2026: played match pages leave the sitemap at build time.
    if (isPlayedMatchPage(path)) return false;
    const end = EVENT_LAST_DAY[path];
    return !end || end >= today;
  }).map((path) => ({
    url: path === "/" ? base : `${base}${path}`,
    ...(newsAlternates(base, path) ? { alternates: newsAlternates(base, path) } : {}),
    ...(homeAlternates(base, path) ? { alternates: homeAlternates(base, path) } : {}),
    ...(lastmod[path] ? { lastModified: lastmod[path] } : {}),
    changeFrequency: path === "/" || path === "/es" ? "weekly" : "monthly",
    priority: path === "/" || path === "/es" ? 1 : path.includes("thursday") ? 0.9 : 0.7,
  }));
}
