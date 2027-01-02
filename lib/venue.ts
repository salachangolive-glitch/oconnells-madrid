/** Venue NAP from GBP audit 2026-09-15 — do not invent prices, menu, or official status. */
export const SITE_NAME = "O'Connell St";
export const SITE_TAGLINE = "Irish pub & sports bar near Sol";
export const SITE_TAGLINE_ES = "Pub irlandés y bar deportivo cerca de Sol";

/** Canonical address as on GBP editor: Calle de Espoz y Mina, 7, 28012 Madrid */
export const ADDRESS = {
  street: "Calle de Espoz y Mina, 7",
  postalCode: "28012",
  city: "Madrid",
  country: "ES",
  countryName: "Spain",
  full: "Calle de Espoz y Mina, 7, 28012 Madrid",
} as const;

/** GBP phone (Localo googleLocationData). Visible tel: on home per M-17; also in JSON-LD. NOT 915 22 75 09 */
export const PHONE_DISPLAY = "+34 915 32 79 56";
export const PHONE_TEL = "tel:+34915327956";

/** Public inbox only. Internal Gmail must never appear on the site. */
export const PUBLIC_EMAIL = "comunicacion@oconnellsmadrid.es";
export const PUBLIC_EMAIL_MAILTO = "mailto:comunicacion@oconnellsmadrid.es";

/**
 * Google Maps link pinned to the O'Connell St GBP listing (Place ID from the
 * Ads location audit 2026-10-02; opens "O'Connell St · C. de Espoz y Mina, 7"
 * — checked live 2026-10-09). Query text stays as fallback. No coordinates.
 */
export const GBP_PLACE_ID = "ChIJLdKNhYAoQg0RSYjRwIO4dZQ";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=O%27Connell+St+Calle+de+Espoz+y+Mina+7+28012+Madrid&query_place_id=ChIJLdKNhYAoQg0RSYjRwIO4dZQ";

/**
 * O'Connell St Google Business Profile listing (CID 10697659365903665225 =
 * 0x9475b883c0d18849, same listing as GBP_PLACE_ID). Source: Localo REGISTRO
 * (local.google.com/place?id=10697659365903665225) and the GBP-generated
 * Localo site JSON-LD hasMap. Used as schema sameAs.
 */
export const GBP_CID = "10697659365903665225";
export const GBP_MAPS_CID_URL = `https://maps.google.com/maps?cid=${GBP_CID}`;

/**
 * Google pin of the O'Connell St listing (CID above / place_id GBP_PLACE_ID),
 * handed over by Localo 2026-10-19 (HANDOFF-DUB-OC-placeid.md; sources:
 * Apify dataset 15 Oct + Maps preview 12 Oct, matching). Dubliners shares the
 * building but has its own pin/CID — never use theirs here.
 */
export const GBP_GEO = { latitude: 40.4157515, longitude: -3.7022636 } as const;

export const NEIGHBOURHOOD = "near Puerta del Sol";

/**
 * Opening hours (Madrid local). Sat and Sun open at 16:00 — owner via DG,
 * 2026-12-03 01:21. Close unchanged: Sat 03:30, Sun 03:00.
 * Mon–Thu 18:00–03:00; Fri 16:00–03:30; Sat 16:00–03:30; Sun 16:00–03:00.
 * Supersedes Sat/Sun 14:00 (owner via DG 2026-11-30). The GBP card may still
 * show an older weekend open until it is updated outside this repo.
 */
export const HOURS = {
  monThu: { open: "18:00", close: "03:00" },
  fri: { open: "16:00", close: "03:30" },
  sat: { open: "16:00", close: "03:30" },
  sun: { open: "16:00", close: "03:00" },
  linesEn: [
    "Mon–Thu: 18:00–03:00",
    "Fri: 16:00–03:30",
    "Sat: 16:00–03:30",
    "Sun: 16:00–03:00",
  ],
  linesEs: [
    "Lun–jue: 18:00–03:00",
    "Vie: 16:00–03:30",
    "Sáb: 16:00–03:30",
    "Dom: 16:00–03:00",
  ],
  summaryEn: "Mon–Thu 18:00–03:00 · Fri 16:00–03:30 · Sat 16:00–03:30 · Sun 16:00–03:00",
  summaryEs: "Lun–jue 18:00–03:00 · Vie 16:00–03:30 · Sáb 16:00–03:30 · Dom 16:00–03:00",
  summaryDe: "Mo–Do 18:00–03:00 · Fr 16:00–03:30 · Sa 16:00–03:30 · So 16:00–03:00",
} as const;

/**
 * Confirmed one-day opening exceptions (owner / DG). venueHoursForNight uses
 * these so the agenda lists events after the exceptional open, and still hides
 * anything that starts before it. Do not invent dates or times here.
 */
export const HOURS_EXCEPTIONS: Record<
  string,
  { open: string; close: string; source: string }
> = {
  "2026-11-08": {
    open: "12:00",
    close: "03:00",
    source: "Owner via DG, 5 Nov 2026 19:17 — one-day exception only; habitual Sunday at the time was 14:00 (now 16:00, owner via DG 3 Dec 2026 01:21)",
  },
  "2026-11-28": {
    open: "14:00",
    close: "03:30",
    source: "Owner/DG 25 Nov 2026 19:10 — past one-day Saturday exception (open 14:00). Habitual Saturday is now 16:00 (owner via DG 3 Dec 2026 01:21). Left in place, no effect on current days.",
  },
};

/**
 * Public-safe facts for copy & JSON-LD.
 * INTERNAL (never on page): no terrace; no habitual live music; not an official
 * club/league partner; Thursday is commercially prioritised for the international crowd.
 * GBP website field still localo.site — do not change GBP from this repo.
 */
export const FACTS = {
  type: "Irish pub and sports bar",
  football: ["Premier League", "UEFA Champions League", "LaLiga"] as const,
  otherSports: ["basketball", "rugby", "F1", "tennis"] as const,
  thursdayShots: "Thursday €1 shots",
} as const;

/** True when NEXT_PUBLIC_SITE_URL is a preview host (Vercel or CF Pages) — keep noindex. */
export function isPreviewHost(url = getSiteUrl()): boolean {
  try {
    const host = new URL(url).hostname;
    return host.includes("vercel.app") || host.includes("pages.dev");
  } catch {
    return url.includes("vercel.app") || url.includes("pages.dev");
  }
}

/**
 * Hold indexing on the custom domain until explicit go-live QA.
 *
 * NEXT_PUBLIC_SITE_URL only sets canonical/hreflang/sitemap/OG hosts.
 * It does not by itself allow indexing.
 *
 * - unset, "true", "1", "yes" → noindex (safe while QA is still open)
 * - "false" / "0" / "no" → allow index,follow on a non-preview host
 *
 * Go-live after QA: set NEXT_PUBLIC_FORCE_NOINDEX=false and redeploy.
 * Deleting the variable does not go live; unset stays held.
 */
export function forceNoindex(): boolean {
  const raw = process.env.NEXT_PUBLIC_FORCE_NOINDEX;
  if (raw == null || raw.trim() === "") return true;
  const v = raw.trim().toLowerCase();
  if (v === "0" || v === "false" || v === "no") return false;
  return true;
}

/** Preview hosts always noindex. Custom domain noindex until FORCE_NOINDEX is explicitly false. */
export function shouldNoindex(url = getSiteUrl()): boolean {
  return isPreviewHost(url) || forceNoindex();
}

/** Domain TBD — override with NEXT_PUBLIC_SITE_URL after custom domain. */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  // Live interim host is Cloudflare Pages until custom domain is set.
  return fromEnv || "https://oconnells-madrid.pages.dev";
}

export const EN_PATHS = [
  "/",
  "/sports",
  "/watch-football-madrid",
  "/premier-league",
  "/madrid-clocks-saturday-english-kickoffs-this-door",
  "/champions-league",
  "/tuesday-wednesday-european-nights-this-door",
  "/how-whats-on-marks-confirmed-this-door",
  "/two-saturday-football-clocks-one-sol-room-this-door",
  "/overlapping-kickoffs-shared-screens-this-door",
  "/last-metres-sol-clock-to-gold-lettering-this-door",
  "/english-football-talk-independent-pub-off-sol-this-door",
  "/listing-number-seven-oconnell-maps-pin-this-door",
  "/sports-bar-sol",
  "/nfl-madrid",
  "/news/duran-duran-madrid-gig-night-sol",
  "/news/bryan-adams-madrid-gig-night-sol",
  "/news/atletico-barcelona-sunday-night-sol",
  "/news/spain-chile-rugby-saturday-sol",
  "/news/rugby-saturday-sol-21-nov",
  "/news/nations-championship-finals-twickenham-sol",
  "/news/nations-championship-finals-weekend-plan-sol",
  "/news/ireland-australia-rugby-friday-night-sol",
  "/news/france-south-africa-rugby-final-sunday-sol",
  "/news/scotland-argentina-rugby-sunday-sol",
  "/news/real-madrid-bayern-sol-goya-and-back",
  "/news/real-madrid-bayern-match-day-timing-sol",
  "/news/czechia-spain-thursday-night-sol",
  "/news/england-croatia-thursday-night-sol",
  "/news/germany-netherlands-monday-night-sol",
  "/news/ireland-kosovo-tuesday-night-sol",
  "/news/newcastle-arsenal-saturday-night-sol",
  "/news/liverpool-manchester-united-sunday-sol",
  "/news/arsenal-manchester-city-sunday-sol",
  "/news/real-madrid-celta-saturday-night-sol",
  "/news/real-madrid-alaves-saturday-night-sol",
  "/news/tokio-hotel-madrid-gig-night-sol",
  "/news/psv-fans-three-bars-sol",
  "/news/psv-fans-drie-bars-sol",
  "/news/viking-fans-three-bars-sol",
  "/news/viking-fans-tre-barer-sol",
  "/news/zalgiris-fans-three-bars-sol",
  "/news/zalgiris-fans-trys-barai-sol",
  "/news/real-madrid-psv-tuesday-night-sol",
  "/news/movistar-arena-bayern-fans-bar",
  "/news/lask-fans-madrid-meeting-point-sol",
  "/news/real-madrid-zalgiris-wednesday-night-sol",
  "/news/after-real-madrid-zalgiris-goya-to-sol",
  "/news/atletico-viking-wednesday-night-sol",
  "/news/inter-fans-madrid-womens-champions-league-sol",
  "/news/serbia-germany-friday-night-sol",
  "/news/spain-england-sunday-night-sol",
  "/news/real-madrid-inter-womens-champions-league-sol",
  "/news/getafe-brighton-thursday-night-sol",
  "/news/real-madrid-crvena-zvezda-thursday-sol",
  "/news/real-madrid-barcelona-basketball-thursday-sol",
  "/news/tottenham-fulham-thursday-night-sol",
  "/news/espanyol-alaves-friday-night-sol",
  "/news/elche-sevilla-friday-night-sol",
  "/news/christmas-eve-oconnells-sol",
  "/news/christmas-lights-plans-near-sol",
  "/news/manchester-city-brentford-saturday-night-sol",
  "/news/tottenham-arsenal-sunday-afternoon-sol",
  "/news/sevilla-malaga-monday-night-sol",
  "/news/barcelona-manchester-city-tuesday-night-sol",
  "/news/ac-milan-napoli-serie-a-sunday-sol",
  "/news/crystal-palace-manchester-united-sunday-sol",
  "/news/espanyol-celta-monday-night-sol",
  "/news/zaragoza-barcelona-tuesday-night-sol",
  "/news/arsenal-real-madrid-wednesday-night-sol",
  "/news/leinster-sale-champions-cup-saturday-sol",
  "/news/nfl-week-14-sunday-plan-sol",
  "/news/real-madrid-dubai-basketball-fans-meeting-point-sol",
  "/news/real-madrid-olympiacos-fans-meeting-point-sol",
  "/news/paris-real-madrid-basketball-thursday-night-sol",
  "/news/paris-real-madrid-thursday-evening-plan-sol",
  "/news/chiefs-bengals-fans-meeting-point-sol",
  "/news/saturday-12-december-rugby-premier-league-sol",
  "/news/paris-real-madrid-madridistas-meeting-point-sol",
  "/news/paris-real-madrid-after-the-game-thursday-night-sol",
  "/news/paris-real-madrid-tonight-first-euroleague-night-sol",
  "/news/sale-sharks-fans-madrid-meeting-point-sol",
  "/news/leinster-sale-first-rugby-match-guide-sol",
  "/news/nfl-week-14-late-games-sunday-sol",
  "/news/real-madrid-dubai-basketball-christmas-week-sol",
  "/news/leinster-sale-saturday-arrival-and-after-sol",
  "/news/nfl-week-14-first-nfl-sunday-guide-sol",
  "/news/champions-cup-saturday-leinster-munster-sol",
  "/news/eagles-colts-fans-meeting-point-sol",
  "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol",
  "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol",
  "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol",
  "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol",
  "/news/real-madrid-valencia-basket-visitors-thursday-night-sol",
  "/news/nfl-week-16-christmas-in-madrid-sol",
  "/news/nfl-week-15-late-games-sunday-sol",
  "/news/nfl-week-15-americans-in-madrid-sol",
  "/news/nfl-week-15-tonight-weekend-plan-sol",
  "/news/nfl-week-16-sunday-27-december-sol",
  "/news/real-madrid-dubai-arena-to-sol-metro",
  "/news/real-madrid-olympiacos-sol-to-arena-metro",
  "/news/nfl-week-16-saturday-night-sol",
  "/news/real-madrid-dubai-after-the-game-sol",
  "/news/nfl-week-16-us-fans-madrid-time-zones-sol",
  "/news/real-madrid-dubai-pre-game-arrival-times-sol",
  "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol",
  "/news/nfl-christmas-day-arrival-metro-sol",
  "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol",
  "/news/nfl-christmas-day-tonight-game-day-sol",
  "/news/nfl-week-16-saturday-arrival-plan-sol",
  "/news/nfl-week-16-saturday-tonight-live-sol",
  "/news/nfl-week-16-sunday-arrival-plan-sol",
  "/news/real-madrid-dubai-three-days-matchday-checklist-sol",
  "/news/real-madrid-dubai-solo-fans-tuesday-sol",
  "/news/real-madrid-dubai-join-after-tip-off-catch-up-sol",
  "/news/champions-cup-round-3-french-clubs-pau-toulouse-bordeaux-sol",
  "/news/real-madrid-olympiacos-greek-residents-madrid-sol",
  "/news/three-kings-eve-madrid-2027-alternative-evening-sol",
  "/news/nfl-week-17-sunday-american-expats-madrid-sol",
  "/news/real-madrid-laguna-tenerife-discover-liga-endesa-sol",
  "/news/real-madrid-maccabi-tel-aviv-first-visit-madrid-israeli-visitors-sol",
  "/news/real-madrid-girona-sunday-two-sports-rugby-then-basketball-sol",
  "/news/leinster-pau-champions-cup-saturday-scrums-lineouts-rucks-sol",
  "/news/real-madrid-olympiacos-understanding-basketball-statistics-sol",
  "/news/nfl-week-17-sunday-defence-special-teams-watching-guide-sol",
  "/news/real-madrid-laguna-tenerife-tonight-spontaneous-saturday-visitors-sol",
  "/news/real-madrid-anadolu-efes-basketball-positions-guide-sol",
  "/news/glasgow-leicester-champions-cup-scottish-english-rugby-fans-sol",
  "/news/real-madrid-olympiacos-after-work-colleagues-thursday-sol",
  "/news/nfl-week-17-division-rivalries-weekend-sol",
  "/news/real-madrid-laguna-tenerife-english-spanish-basketball-language-exchange-sol",
  "/news/real-madrid-maccabi-tel-aviv-israeli-fans-meeting-point-sol",
  "/news/real-madrid-girona-basketball-sunday-meeting-point-sol",
  "/news/bordeaux-munster-champions-cup-sunday-rugby-scoring-guide-sol",
  "/news/real-madrid-olympiacos-discover-euroleague-first-time-sol",
  "/news/nfl-week-17-watching-solo-weekend-sol",
  "/news/real-madrid-laguna-tenerife-new-year-saturday-arrival-plan-sol",
  "/news/anadolu-efes-travelling-fans-madrid-trip-checklist-sol",
  "/news/three-kings-madrid-2027-traditions-adult-visitors-sol",
  "/news/nfl-week-17-sunday-for-football-fans-sol",
  "/news/real-madrid-laguna-tenerife-watch-tactics-quarter-by-quarter-sol",
  "/news/real-madrid-dubai-tonight-evening-for-two-sol",
  "/news/real-madrid-anadolu-efes-turkish-residents-students-sol",
  "/news/three-kings-parade-madrid-2027-after-parade-sol",
  "/news/nfl-week-17-sunday-mixed-fans-groups-sol",
  "/news/laguna-tenerife-fans-madrid-real-madrid-acb-sol",
  "/news/real-madrid-dubai-friends-predictions-night-sol",
  "/news/real-madrid-dubai-tomorrow-international-students-sol",
  "/news/real-madrid-laguna-tenerife-after-game-arena-to-sol",
  "/news/nfl-week-17-saturday-beginners-guide-sol",
  "/news/real-madrid-olympiacos-split-group-greek-fans-sol",
  "/news/champions-cup-round-3-irish-rugby-weekend-sol",
  "/news/real-madrid-laguna-tenerife-basketball-meeting-point-sol",
  "/news/nfl-week-17-eagles-49ers-late-sunday-sol",
  "/news/real-madrid-anadolu-efes-sol-to-arena-metro",
  "/news/real-madrid-dubai-visiting-fans-sol-guide",
  "/news/nfl-week-17-saturday-night-full-schedule-sol",
  "/news/real-madrid-olympiacos-watch-live-sol-without-ticket",
  "/news/real-madrid-dubai-sol-hotels-evening-plan",
  "/news/real-madrid-anadolu-efes-fans-meeting-point-sol",
  "/news/nfl-week-16-49ers-chiefs-late-window-sol",
  "/news/real-madrid-dubai-watch-without-ticket-sol",
  "/news/nfl-week-17-early-sunday-games-19h-sol",
  "/news/real-madrid-olympiacos-after-the-game-sol",
  "/news/nfl-week-17-lions-bears-late-games-sol",
  "/news/real-madrid-olympiacos-pre-game-sol-thursday",
  "/news/nfl-week-16-post-christmas-weekend-sol",
  "/news/nfl-week-17-new-year-sunday-sol",
  "/news/nfl-christmas-day-friday-25-december-sol",
  "/news/premier-league-boxing-day-saturday-26-december-sol",
  "/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol",
  "/news/copa-del-rey-octavos-january-2027-sol",
  "/news/virtus-bologna-real-madrid-tuesday-night-sol",
  "/news/six-nations-2027-ireland-madrid-sol",
  "/news/st-patricks-day-2027-wednesday-sol",
  "/news/tardeo-and-drinks-near-sol",
  "/news/weekend-matches-18-21-december-sol",
  "/news/real-madrid-valencia-basket-before-game-sol-to-arena",
  "/news/real-madrid-valencia-basket-after-game-arena-to-sol",
  "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol",
  "/news/nfl-week-15-saturday-night-double-sol",
  "/news/leinster-sale-tonight-madrid-rugby-players-sol",
  "/news/nfl-week-14-americans-in-madrid-sunday-sol",
  "/news/real-madrid-dubai-first-euroleague-game-guide-sol",
  "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol",
  "/news/real-madrid-valencia-basket-copa-thursday-17-sol",
  "/news/nfl-week-15-sunday-plan-sol",
  "/news/barca-fans-madrid-basketball-clasico-sol",
  "/news/real-madrid-barcelona-basketball-tonight-timeline-sol",
  "/news/new-years-eve-sol-practical-guide",
  "/news/atletico-madrid-fenerbahce-fans-meeting-point-sol",
  "/news/erasmus-madrid-january-2027-welcome-guide-sol",
  "/news/us-study-abroad-madrid-spring-2027-sol",
  "/news/nfl-playoffs-nba-madrid-us-students-january-2027-sol",
  "/news/american-students-nightlife-meeting-point-puerta-del-sol-spring-2027",
  "/news/uk-ireland-erasmus-madrid-spring-2027-sol",
  "/news/where-to-watch-nfl-madrid-sol",
  "/news/nfl-meeting-point-sol",
  "/news/before-after-bernabeu-nfl-sol",
  "/news/sunday-football-sol-8-nov",
  "/news/four-bars-fan-weekend-sol",
  "/4-bars-one-fan-weekend",
  "/nfl-fans-saturday-oconnells",
  "/nfl-sunday-8-nov-oconnells",
  "/this-door-stays-shut-until-1500",
  "/usual-sunday-is-1400",
  "/liverpool-1500-usual-lock-oconnells",
  "/chelsea-1500-same-english-hour",
  "/united-1730-after-the-pair-oconnells",
  "/after-bernabeu-this-door-espoz-mina-7",
  "/evening-nfl-then-atleti-barca-this-door",
  "/halloween-madrid-sol",
  "/menu",
  "/gallery",
  "/erasmus",
  "/thursday-1-euro-shots",
  "/drinks-sol",
  "/about",
  "/location",
  "/whats-on",
  "/contact",
  "/privacy",
  "/news",
] as const;

export const ES_PATHS = [
  "/es",
  "/es/sports",
  "/es/watch-football-madrid",
  "/es/premier-league",
  "/es/relojes-madrid-saques-ingleses-sabado-esta-puerta",
  "/es/champions-league",
  "/es/noches-europeas-martes-miercoles-esta-puerta",
  "/es/como-marca-confirmado-la-agenda-esta-puerta",
  "/es/dos-relojes-futbol-sabado-una-sala-esta-puerta",
  "/es/saques-solapados-pantallas-compartidas-esta-puerta",
  "/es/ultimos-metros-reloj-sol-rotulo-dorado-esta-puerta",
  "/es/conversacion-futbol-ingles-pub-independiente-sol-esta-puerta",
  "/es/ficha-numero-siete-pin-maps-oconnell-esta-puerta",
  "/es/sports-bar-sol",
  "/es/nfl-madrid",
  "/es/halloween-madrid-sol",
  "/es/menu",
  "/es/galeria",
  "/es/erasmus",
  "/es/thursday-1-euro-shots",
  "/es/copas-sol",
  "/es/about",
  "/es/location",
  "/es/whats-on",
  "/es/contact",
  "/es/privacy",
  "/es/noticias",
  "/es/noticias/real-madrid-psv-martes-sol",
  "/es/noticias/atletico-viking-miercoles-sol",
  "/es/noticias/irlanda-kosovo-martes-sol",
  "/es/noticias/newcastle-arsenal-sabado-sol",
  "/es/noticias/liverpool-manchester-united-domingo-sol",
  "/es/noticias/arsenal-manchester-city-domingo-sol",
  "/es/noticias/espana-chile-rugby-sabado-sol",
  "/es/noticias/rugby-sabado-sol-21-nov",
  "/es/noticias/nations-championship-finals-fin-de-semana-sol",
  "/es/noticias/finales-nations-championship-plan-finde-sol",
  "/es/noticias/irlanda-australia-rugby-viernes-noche-sol",
  "/es/noticias/final-rugby-francia-sudafrica-domingo-sol",
  "/es/noticias/escocia-argentina-rugby-domingo-sol",
  "/es/noticias/despues-real-madrid-zalgiris-goya-a-sol",
  "/es/noticias/chequia-espana-jueves-sol",
  "/es/noticias/espana-inglaterra-domingo-sol",
  "/es/noticias/real-madrid-inter-champions-femenina-sol",
  "/es/noticias/aficionados-inter-madrid-champions-femenina-sol",
  "/es/noticias/getafe-brighton-jueves-sol",
  "/es/noticias/getafe-inter-escaldes-jueves-sol",
  "/es/noticias/real-madrid-crvena-zvezda-jueves-sol",
  "/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol",
  "/es/noticias/tottenham-fulham-jueves-sol",
  "/es/noticias/espanyol-alaves-viernes-sol",
  "/es/noticias/elche-sevilla-viernes-sol",
  "/es/noticias/nochebuena-oconnells-sol",
  "/es/noticias/planes-luces-navidad-junto-sol",
  "/es/noticias/manchester-city-brentford-sabado-sol",
  "/es/noticias/tottenham-arsenal-domingo-sol",
  "/es/noticias/sevilla-malaga-lunes-sol",
  "/es/noticias/barcelona-manchester-city-martes-sol",
  "/es/noticias/ac-milan-napoli-serie-a-domingo-sol",
  "/es/noticias/crystal-palace-manchester-united-domingo-sol",
  "/es/noticias/espanyol-celta-lunes-sol",
  "/es/noticias/zaragoza-barcelona-martes-sol",
  "/es/noticias/arsenal-real-madrid-miercoles-sol",
  "/es/noticias/leinster-sale-champions-cup-sabado-sol",
  "/es/noticias/nfl-semana-14-domingo-sol",
  "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol",
  "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol",
  "/es/noticias/paris-real-madrid-baloncesto-jueves-sol",
  "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol",
  "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol",
  "/es/noticias/sabado-12-diciembre-rugby-premier-sol",
  "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol",
  "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol",
  "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol",
  "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol",
  "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol",
  "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol",
  "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol",
  "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol",
  "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol",
  "/es/noticias/champions-cup-sabado-leinster-munster-sol",
  "/es/noticias/aficion-eagles-colts-punto-encuentro-sol",
  "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol",
  "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol",
  "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol",
  "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol",
  "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol",
  "/es/noticias/nfl-semana-16-navidad-en-madrid-sol",
  "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol",
  "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol",
  "/es/noticias/nfl-semana-15-hoy-y-manana-sol",
  "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol",
  "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro",
  "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro",
  "/es/noticias/nfl-semana-16-sabado-noche-sol",
  "/es/noticias/real-madrid-dubai-despues-del-partido-sol",
  "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol",
  "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol",
  "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol",
  "/es/noticias/nfl-navidad-como-llegar-hora-sol",
  "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol",
  "/es/noticias/nfl-navidad-hoy-partidos-sol",
  "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol",
  "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol",
  "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol",
  "/es/noticias/real-madrid-dubai-tres-dias-guia-partido-sol",
  "/es/noticias/real-madrid-dubai-ver-solo-martes-sol",
  "/es/noticias/real-madrid-dubai-llegar-con-partido-empezado-sol",
  "/es/noticias/champions-cup-jornada-3-clubes-franceses-pau-toulouse-bordeaux-sol",
  "/es/noticias/real-madrid-olympiacos-griegos-residentes-madrid-sol",
  "/es/noticias/noche-de-reyes-madrid-2027-plan-alternativo-sol",
  "/es/noticias/nfl-semana-17-domingo-americanos-en-madrid-sol",
  "/es/noticias/real-madrid-laguna-tenerife-descubre-liga-endesa-sol",
  "/es/noticias/real-madrid-maccabi-tel-aviv-primera-visita-madrid-visitantes-sol",
  "/es/noticias/real-madrid-girona-domingo-dos-deportes-rugby-baloncesto-sol",
  "/es/noticias/leinster-pau-champions-cup-sabado-meles-touches-rucks-sol",
  "/es/noticias/real-madrid-olympiacos-entender-estadisticas-baloncesto-sol",
  "/es/noticias/nfl-semana-17-domingo-defensa-equipos-especiales-guia-sol",
  "/es/noticias/real-madrid-laguna-tenerife-hoy-plan-improvisado-sabado-visitantes-sol",
  "/es/noticias/real-madrid-anadolu-efes-guia-posiciones-baloncesto-sol",
  "/es/noticias/glasgow-leicester-champions-cup-aficion-escocesa-inglesa-rugby-sol",
  "/es/noticias/real-madrid-olympiacos-jueves-companeros-trabajo-sol",
  "/es/noticias/nfl-semana-17-rivalidades-division-fin-de-semana-sol",
  "/es/noticias/real-madrid-laguna-tenerife-intercambio-idiomas-vocabulario-baloncesto-sol",
  "/es/noticias/real-madrid-maccabi-tel-aviv-aficion-israeli-punto-encuentro-sol",
  "/es/noticias/real-madrid-girona-baloncesto-punto-encuentro-domingo-sol",
  "/es/noticias/bordeaux-munster-champions-cup-domingo-entender-rugby-sol",
  "/es/noticias/real-madrid-olympiacos-descubre-euroliga-primera-vez-sol",
  "/es/noticias/nfl-semana-17-ver-partidos-solo-fin-de-semana-sol",
  "/es/noticias/real-madrid-laguna-tenerife-plan-sabado-noche-ano-nuevo-sol",
  "/es/noticias/aficion-anadolu-efes-viaje-madrid-preparativos-sol",
  "/es/noticias/cabalgata-reyes-madrid-2027-tradiciones-visitantes-sol",
  "/es/noticias/nfl-semana-17-domingo-para-aficionados-al-futbol-sol",
  "/es/noticias/real-madrid-laguna-tenerife-tactica-cuarto-a-cuarto-sol",
  "/es/noticias/real-madrid-dubai-esta-noche-plan-en-pareja-sol",
  "/es/noticias/real-madrid-anadolu-efes-turcos-residentes-estudiantes-sol",
  "/es/noticias/cabalgata-reyes-madrid-2027-despues-sol",
  "/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol",
  "/es/noticias/aficion-laguna-tenerife-madrid-real-madrid-acb-sol",
  "/es/noticias/real-madrid-dubai-pronosticos-entre-amigos-sol",
  "/es/noticias/real-madrid-dubai-manana-estudiantes-internacionales-sol",
  "/es/noticias/real-madrid-laguna-tenerife-despues-partido-sol",
  "/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol",
  "/es/noticias/real-madrid-olympiacos-grupo-dividido-aficion-griega-sol",
  "/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol",
  "/es/noticias/real-madrid-laguna-tenerife-punto-encuentro-sol",
  "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol",
  "/es/noticias/real-madrid-anadolu-efes-metro-sol-arena",
  "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol",
  "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol",
  "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol",
  "/es/noticias/real-madrid-dubai-plan-noche-centro-sol",
  "/es/noticias/real-madrid-anadolu-efes-punto-encuentro-sol",
  "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol",
  "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol",
  "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol",
  "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol",
  "/es/noticias/nfl-semana-17-lions-bears-noche-sol",
  "/es/noticias/real-madrid-olympiacos-previa-jueves-sol",
  "/es/noticias/nfl-semana-16-finde-tras-navidad-sol",
  "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol",
  "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol",
  "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol",
  "/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol",
  "/es/noticias/copa-del-rey-octavos-enero-2027-sol",
  "/es/noticias/virtus-bologna-real-madrid-martes-noche-sol",
  "/es/noticias/seis-naciones-2027-irlanda-madrid-sol",
  "/es/noticias/san-patricio-2027-miercoles-sol",
  "/es/noticias/tardeo-y-copas-junto-sol",
  "/es/noticias/partidos-finde-18-21-diciembre-sol",
  "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon",
  "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol",
  "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol",
  "/es/noticias/nfl-semana-15-noche-del-sabado-sol",
  "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol",
  "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol",
  "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol",
  "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol",
  "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol",
  "/es/noticias/nfl-semana-15-domingo-sol",
  "/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol",
  "/es/noticias/aficion-valencia-basket-jueves-movistar-sol",
  "/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol",
  "/es/noticias/nochevieja-sol-guia-practica",
  "/es/noticias/guia-bienvenida-erasmus-enero-2027-madrid-sol",
  "/es/noticias/donde-ver-nfl-madrid-sol",
  "/es/noticias/punto-encuentro-nfl-sol",
  "/es/noticias/antes-despues-bernabeu-nfl-sol",
  "/es/noticias/futbol-domingo-sol-8-nov",
  "/es/noticias/cuatro-bares-finde-sol",
  "/es/noticias/aficion-osasuna-diciembre-sol",
  "/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol",
  "/es/noticias/domingo-20-diciembre-laliga-punto-encuentro-sol",
  "/es/cuatro-bares-fin-de-semana",
  "/es/fin-de-semana-nfl-oconnells",
  "/es/nfl-domingo-8-nov-oconnells",
  "/es/esta-puerta-abre-a-las-1500",
  "/es/el-domingo-habitual-es-1400",
  "/es/liverpool-1500-cerrojo-habitual-oconnells",
  "/es/chelsea-1500-misma-hora-inglesa",
  "/es/united-1730-despues-del-par-oconnells",
  "/es/despues-bernabeu-esta-puerta-espoz-mina-7",
  "/es/nfl-noche-luego-atleti-barca-esta-puerta",
] as const;

export const DE_PATHS = [
  "/de",
  "/de/real-madrid-lask-treffpunkt-sol",
  "/de/real-madrid-bayern-basketball-treffpunkt-sol",
  "/de/real-madrid-bayern-hin-und-zurueck-sol-goya",
  "/de/real-madrid-bayern-spieltag-zeitplan-sol",
  "/de/erasmus-deutschland-oesterreich-madrid-januar-2027-sol",
] as const;

export const CA_PATHS = ["/ca/getafe-inter-escaldes-punt-trobada-sol"] as const;

export const TR_PATHS = ["/tr/atletico-madrid-fenerbahce-bulusma-noktasi-sol"] as const;

export const IT_PATHS = ["/it/erasmus-italia-madrid-gennaio-2027-sol"] as const;

export const FR_PATHS = ["/fr/erasmus-france-madrid-janvier-2027-sol"] as const;

export const ALL_CONTENT_PATHS = [...EN_PATHS, ...ES_PATHS, ...DE_PATHS, ...CA_PATHS, ...TR_PATHS, ...IT_PATHS, ...FR_PATHS] as const;

/** EN path → ES mirror (undefined = no ES page). */
export const HREFLANG_PAIRS: Record<string, string | undefined> = {
  "/": "/es",
  "/sports": "/es/sports",
  "/watch-football-madrid": "/es/watch-football-madrid",
  "/premier-league": "/es/premier-league",
  "/madrid-clocks-saturday-english-kickoffs-this-door":
    "/es/relojes-madrid-saques-ingleses-sabado-esta-puerta",
  "/champions-league": "/es/champions-league",
  "/tuesday-wednesday-european-nights-this-door":
    "/es/noches-europeas-martes-miercoles-esta-puerta",
  "/how-whats-on-marks-confirmed-this-door":
    "/es/como-marca-confirmado-la-agenda-esta-puerta",
  "/two-saturday-football-clocks-one-sol-room-this-door":
    "/es/dos-relojes-futbol-sabado-una-sala-esta-puerta",
  "/overlapping-kickoffs-shared-screens-this-door":
    "/es/saques-solapados-pantallas-compartidas-esta-puerta",
  "/last-metres-sol-clock-to-gold-lettering-this-door":
    "/es/ultimos-metros-reloj-sol-rotulo-dorado-esta-puerta",
  "/english-football-talk-independent-pub-off-sol-this-door":
    "/es/conversacion-futbol-ingles-pub-independiente-sol-esta-puerta",
  "/listing-number-seven-oconnell-maps-pin-this-door":
    "/es/ficha-numero-siete-pin-maps-oconnell-esta-puerta",
  "/sports-bar-sol": "/es/sports-bar-sol",
  "/nfl-madrid": "/es/nfl-madrid",
  "/halloween-madrid-sol": "/es/halloween-madrid-sol",
  "/menu": "/es/menu",
  "/gallery": "/es/galeria",
  "/erasmus": "/es/erasmus",
  "/thursday-1-euro-shots": "/es/thursday-1-euro-shots",
  "/drinks-sol": "/es/copas-sol",
  "/about": "/es/about",
  "/location": "/es/location",
  "/whats-on": "/es/whats-on",
  "/contact": "/es/contact",
  "/privacy": "/es/privacy",
  "/news": "/es/noticias",
  "/news/ireland-kosovo-tuesday-night-sol": "/es/noticias/irlanda-kosovo-martes-sol",
  "/news/newcastle-arsenal-saturday-night-sol": "/es/noticias/newcastle-arsenal-sabado-sol",
  "/news/liverpool-manchester-united-sunday-sol": "/es/noticias/liverpool-manchester-united-domingo-sol",
  "/news/arsenal-manchester-city-sunday-sol": "/es/noticias/arsenal-manchester-city-domingo-sol",
  "/news/spain-chile-rugby-saturday-sol": "/es/noticias/espana-chile-rugby-sabado-sol",
  "/news/rugby-saturday-sol-21-nov": "/es/noticias/rugby-sabado-sol-21-nov",
  "/news/nations-championship-finals-twickenham-sol":
    "/es/noticias/nations-championship-finals-fin-de-semana-sol",
  "/news/nations-championship-finals-weekend-plan-sol":
    "/es/noticias/finales-nations-championship-plan-finde-sol",
  "/news/ireland-australia-rugby-friday-night-sol": "/es/noticias/irlanda-australia-rugby-viernes-noche-sol",
  "/news/france-south-africa-rugby-final-sunday-sol": "/es/noticias/final-rugby-francia-sudafrica-domingo-sol",
  "/news/scotland-argentina-rugby-sunday-sol": "/es/noticias/escocia-argentina-rugby-domingo-sol",
  "/news/after-real-madrid-zalgiris-goya-to-sol":
    "/es/noticias/despues-real-madrid-zalgiris-goya-a-sol",
  "/news/czechia-spain-thursday-night-sol": "/es/noticias/chequia-espana-jueves-sol",
  "/news/spain-england-sunday-night-sol": "/es/noticias/espana-inglaterra-domingo-sol",
  "/news/real-madrid-inter-womens-champions-league-sol": "/es/noticias/real-madrid-inter-champions-femenina-sol",
  "/news/inter-fans-madrid-womens-champions-league-sol":
    "/es/noticias/aficionados-inter-madrid-champions-femenina-sol",
  "/news/getafe-brighton-thursday-night-sol": "/es/noticias/getafe-brighton-jueves-sol",
  "/news/real-madrid-psv-tuesday-night-sol":
    "/es/noticias/real-madrid-psv-martes-sol",
  "/news/atletico-viking-wednesday-night-sol":
    "/es/noticias/atletico-viking-miercoles-sol",
  "/news/real-madrid-crvena-zvezda-thursday-sol": "/es/noticias/real-madrid-crvena-zvezda-jueves-sol",
  "/news/real-madrid-barcelona-basketball-thursday-sol":
    "/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol",
  "/news/tottenham-fulham-thursday-night-sol": "/es/noticias/tottenham-fulham-jueves-sol",
  "/news/espanyol-alaves-friday-night-sol": "/es/noticias/espanyol-alaves-viernes-sol",
  "/news/elche-sevilla-friday-night-sol": "/es/noticias/elche-sevilla-viernes-sol",
  "/news/christmas-eve-oconnells-sol": "/es/noticias/nochebuena-oconnells-sol",
  "/news/manchester-city-brentford-saturday-night-sol": "/es/noticias/manchester-city-brentford-sabado-sol",
  "/news/tottenham-arsenal-sunday-afternoon-sol": "/es/noticias/tottenham-arsenal-domingo-sol",
  "/news/sevilla-malaga-monday-night-sol": "/es/noticias/sevilla-malaga-lunes-sol",
  "/news/barcelona-manchester-city-tuesday-night-sol": "/es/noticias/barcelona-manchester-city-martes-sol",
  "/news/ac-milan-napoli-serie-a-sunday-sol": "/es/noticias/ac-milan-napoli-serie-a-domingo-sol",
  "/news/crystal-palace-manchester-united-sunday-sol": "/es/noticias/crystal-palace-manchester-united-domingo-sol",
  "/news/espanyol-celta-monday-night-sol": "/es/noticias/espanyol-celta-lunes-sol",
  "/news/zaragoza-barcelona-tuesday-night-sol": "/es/noticias/zaragoza-barcelona-martes-sol",
  "/news/arsenal-real-madrid-wednesday-night-sol":
    "/es/noticias/arsenal-real-madrid-miercoles-sol",
  "/news/leinster-sale-champions-cup-saturday-sol": "/es/noticias/leinster-sale-champions-cup-sabado-sol",
  "/news/nfl-week-14-sunday-plan-sol": "/es/noticias/nfl-semana-14-domingo-sol",
  "/news/real-madrid-dubai-basketball-fans-meeting-point-sol": "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol",
  "/news/real-madrid-olympiacos-fans-meeting-point-sol": "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol",
  "/news/paris-real-madrid-basketball-thursday-night-sol": "/es/noticias/paris-real-madrid-baloncesto-jueves-sol",
  "/news/paris-real-madrid-thursday-evening-plan-sol": "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol",
  "/news/chiefs-bengals-fans-meeting-point-sol": "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol",
  "/news/saturday-12-december-rugby-premier-league-sol": "/es/noticias/sabado-12-diciembre-rugby-premier-sol",
  "/news/paris-real-madrid-madridistas-meeting-point-sol": "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol",
  "/news/paris-real-madrid-after-the-game-thursday-night-sol": "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol",
  "/news/paris-real-madrid-tonight-first-euroleague-night-sol": "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol",
  "/news/sale-sharks-fans-madrid-meeting-point-sol": "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol",
  "/news/leinster-sale-first-rugby-match-guide-sol": "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol",
  "/news/nfl-week-14-late-games-sunday-sol": "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol",
  "/news/real-madrid-dubai-basketball-christmas-week-sol": "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol",
  "/news/leinster-sale-saturday-arrival-and-after-sol": "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol",
  "/news/nfl-week-14-first-nfl-sunday-guide-sol": "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol",
  "/news/champions-cup-saturday-leinster-munster-sol": "/es/noticias/champions-cup-sabado-leinster-munster-sol",
  "/news/eagles-colts-fans-meeting-point-sol": "/es/noticias/aficion-eagles-colts-punto-encuentro-sol",
  "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol": "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol",
  "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol": "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol",
  "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol": "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol",
  "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol": "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol",
  "/news/real-madrid-valencia-basket-visitors-thursday-night-sol": "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol",
  "/news/nfl-week-16-christmas-in-madrid-sol": "/es/noticias/nfl-semana-16-navidad-en-madrid-sol",
  "/news/nfl-week-15-late-games-sunday-sol": "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol",
  "/news/nfl-week-15-americans-in-madrid-sol": "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol",
  "/news/nfl-week-15-tonight-weekend-plan-sol": "/es/noticias/nfl-semana-15-hoy-y-manana-sol",
  "/news/nfl-week-16-sunday-27-december-sol": "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol",
  "/news/real-madrid-dubai-arena-to-sol-metro": "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro",
  "/news/real-madrid-olympiacos-sol-to-arena-metro": "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro",
  "/news/nfl-week-16-saturday-night-sol": "/es/noticias/nfl-semana-16-sabado-noche-sol",
  "/news/real-madrid-dubai-after-the-game-sol": "/es/noticias/real-madrid-dubai-despues-del-partido-sol",
  "/news/nfl-week-16-us-fans-madrid-time-zones-sol": "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol",
  "/news/real-madrid-dubai-pre-game-arrival-times-sol": "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol",
  "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol": "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol",
  "/news/nfl-christmas-day-arrival-metro-sol": "/es/noticias/nfl-navidad-como-llegar-hora-sol",
  "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol": "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol",
  "/news/nfl-christmas-day-tonight-game-day-sol": "/es/noticias/nfl-navidad-hoy-partidos-sol",
  "/news/nfl-week-16-saturday-arrival-plan-sol": "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol",
  "/news/nfl-week-16-saturday-tonight-live-sol": "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol",
  "/news/nfl-week-16-sunday-arrival-plan-sol": "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol",
  "/news/real-madrid-dubai-three-days-matchday-checklist-sol": "/es/noticias/real-madrid-dubai-tres-dias-guia-partido-sol",
  "/news/real-madrid-dubai-solo-fans-tuesday-sol": "/es/noticias/real-madrid-dubai-ver-solo-martes-sol",
  "/news/real-madrid-dubai-join-after-tip-off-catch-up-sol": "/es/noticias/real-madrid-dubai-llegar-con-partido-empezado-sol",
  "/news/champions-cup-round-3-french-clubs-pau-toulouse-bordeaux-sol": "/es/noticias/champions-cup-jornada-3-clubes-franceses-pau-toulouse-bordeaux-sol",
  "/news/real-madrid-olympiacos-greek-residents-madrid-sol": "/es/noticias/real-madrid-olympiacos-griegos-residentes-madrid-sol",
  "/news/three-kings-eve-madrid-2027-alternative-evening-sol": "/es/noticias/noche-de-reyes-madrid-2027-plan-alternativo-sol",
  "/news/nfl-week-17-sunday-american-expats-madrid-sol": "/es/noticias/nfl-semana-17-domingo-americanos-en-madrid-sol",
  "/news/real-madrid-laguna-tenerife-discover-liga-endesa-sol": "/es/noticias/real-madrid-laguna-tenerife-descubre-liga-endesa-sol",
  "/news/real-madrid-maccabi-tel-aviv-first-visit-madrid-israeli-visitors-sol": "/es/noticias/real-madrid-maccabi-tel-aviv-primera-visita-madrid-visitantes-sol",
  "/news/real-madrid-girona-sunday-two-sports-rugby-then-basketball-sol": "/es/noticias/real-madrid-girona-domingo-dos-deportes-rugby-baloncesto-sol",
  "/news/leinster-pau-champions-cup-saturday-scrums-lineouts-rucks-sol": "/es/noticias/leinster-pau-champions-cup-sabado-meles-touches-rucks-sol",
  "/news/real-madrid-olympiacos-understanding-basketball-statistics-sol": "/es/noticias/real-madrid-olympiacos-entender-estadisticas-baloncesto-sol",
  "/news/nfl-week-17-sunday-defence-special-teams-watching-guide-sol": "/es/noticias/nfl-semana-17-domingo-defensa-equipos-especiales-guia-sol",
  "/news/real-madrid-laguna-tenerife-tonight-spontaneous-saturday-visitors-sol": "/es/noticias/real-madrid-laguna-tenerife-hoy-plan-improvisado-sabado-visitantes-sol",
  "/news/real-madrid-anadolu-efes-basketball-positions-guide-sol": "/es/noticias/real-madrid-anadolu-efes-guia-posiciones-baloncesto-sol",
  "/news/glasgow-leicester-champions-cup-scottish-english-rugby-fans-sol": "/es/noticias/glasgow-leicester-champions-cup-aficion-escocesa-inglesa-rugby-sol",
  "/news/real-madrid-olympiacos-after-work-colleagues-thursday-sol": "/es/noticias/real-madrid-olympiacos-jueves-companeros-trabajo-sol",
  "/news/nfl-week-17-division-rivalries-weekend-sol": "/es/noticias/nfl-semana-17-rivalidades-division-fin-de-semana-sol",
  "/news/real-madrid-laguna-tenerife-english-spanish-basketball-language-exchange-sol": "/es/noticias/real-madrid-laguna-tenerife-intercambio-idiomas-vocabulario-baloncesto-sol",
  "/news/real-madrid-maccabi-tel-aviv-israeli-fans-meeting-point-sol": "/es/noticias/real-madrid-maccabi-tel-aviv-aficion-israeli-punto-encuentro-sol",
  "/news/real-madrid-girona-basketball-sunday-meeting-point-sol": "/es/noticias/real-madrid-girona-baloncesto-punto-encuentro-domingo-sol",
  "/news/bordeaux-munster-champions-cup-sunday-rugby-scoring-guide-sol": "/es/noticias/bordeaux-munster-champions-cup-domingo-entender-rugby-sol",
  "/news/real-madrid-olympiacos-discover-euroleague-first-time-sol": "/es/noticias/real-madrid-olympiacos-descubre-euroliga-primera-vez-sol",
  "/news/nfl-week-17-watching-solo-weekend-sol": "/es/noticias/nfl-semana-17-ver-partidos-solo-fin-de-semana-sol",
  "/news/real-madrid-laguna-tenerife-new-year-saturday-arrival-plan-sol": "/es/noticias/real-madrid-laguna-tenerife-plan-sabado-noche-ano-nuevo-sol",
  "/news/anadolu-efes-travelling-fans-madrid-trip-checklist-sol": "/es/noticias/aficion-anadolu-efes-viaje-madrid-preparativos-sol",
  "/news/three-kings-madrid-2027-traditions-adult-visitors-sol": "/es/noticias/cabalgata-reyes-madrid-2027-tradiciones-visitantes-sol",
  "/news/nfl-week-17-sunday-for-football-fans-sol": "/es/noticias/nfl-semana-17-domingo-para-aficionados-al-futbol-sol",
  "/news/real-madrid-laguna-tenerife-watch-tactics-quarter-by-quarter-sol": "/es/noticias/real-madrid-laguna-tenerife-tactica-cuarto-a-cuarto-sol",
  "/news/real-madrid-dubai-tonight-evening-for-two-sol": "/es/noticias/real-madrid-dubai-esta-noche-plan-en-pareja-sol",
  "/news/real-madrid-anadolu-efes-turkish-residents-students-sol": "/es/noticias/real-madrid-anadolu-efes-turcos-residentes-estudiantes-sol",
  "/news/three-kings-parade-madrid-2027-after-parade-sol": "/es/noticias/cabalgata-reyes-madrid-2027-despues-sol",
  "/news/nfl-week-17-sunday-mixed-fans-groups-sol": "/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol",
  "/news/laguna-tenerife-fans-madrid-real-madrid-acb-sol": "/es/noticias/aficion-laguna-tenerife-madrid-real-madrid-acb-sol",
  "/news/real-madrid-dubai-friends-predictions-night-sol": "/es/noticias/real-madrid-dubai-pronosticos-entre-amigos-sol",
  "/news/real-madrid-dubai-tomorrow-international-students-sol": "/es/noticias/real-madrid-dubai-manana-estudiantes-internacionales-sol",
  "/news/real-madrid-laguna-tenerife-after-game-arena-to-sol": "/es/noticias/real-madrid-laguna-tenerife-despues-partido-sol",
  "/news/nfl-week-17-saturday-beginners-guide-sol": "/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol",
  "/news/real-madrid-olympiacos-split-group-greek-fans-sol": "/es/noticias/real-madrid-olympiacos-grupo-dividido-aficion-griega-sol",
  "/news/champions-cup-round-3-irish-rugby-weekend-sol": "/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol",
  "/news/real-madrid-laguna-tenerife-basketball-meeting-point-sol": "/es/noticias/real-madrid-laguna-tenerife-punto-encuentro-sol",
  "/news/nfl-week-17-eagles-49ers-late-sunday-sol": "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol",
  "/news/real-madrid-anadolu-efes-sol-to-arena-metro": "/es/noticias/real-madrid-anadolu-efes-metro-sol-arena",
  "/news/real-madrid-dubai-visiting-fans-sol-guide": "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol",
  "/news/nfl-week-17-saturday-night-full-schedule-sol": "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol",
  "/news/real-madrid-olympiacos-watch-live-sol-without-ticket": "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol",
  "/news/real-madrid-dubai-sol-hotels-evening-plan": "/es/noticias/real-madrid-dubai-plan-noche-centro-sol",
  "/news/real-madrid-anadolu-efes-fans-meeting-point-sol": "/es/noticias/real-madrid-anadolu-efes-punto-encuentro-sol",
  "/news/nfl-week-16-49ers-chiefs-late-window-sol": "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol",
  "/news/real-madrid-dubai-watch-without-ticket-sol": "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol",
  "/news/nfl-week-17-early-sunday-games-19h-sol": "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol",
  "/news/real-madrid-olympiacos-after-the-game-sol": "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol",
  "/news/nfl-week-17-lions-bears-late-games-sol": "/es/noticias/nfl-semana-17-lions-bears-noche-sol",
  "/news/real-madrid-olympiacos-pre-game-sol-thursday": "/es/noticias/real-madrid-olympiacos-previa-jueves-sol",
  "/news/nfl-week-16-post-christmas-weekend-sol": "/es/noticias/nfl-semana-16-finde-tras-navidad-sol",
  "/news/nfl-week-17-new-year-sunday-sol": "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol",
  "/news/christmas-lights-plans-near-sol": "/es/noticias/planes-luces-navidad-junto-sol",
  "/news/tardeo-and-drinks-near-sol": "/es/noticias/tardeo-y-copas-junto-sol",
  "/news/weekend-matches-18-21-december-sol": "/es/noticias/partidos-finde-18-21-diciembre-sol",
  "/news/nfl-christmas-day-friday-25-december-sol": "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol",
  "/news/premier-league-boxing-day-saturday-26-december-sol": "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol",
  "/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol":
    "/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol",
  "/news/copa-del-rey-octavos-january-2027-sol": "/es/noticias/copa-del-rey-octavos-enero-2027-sol",
  "/news/virtus-bologna-real-madrid-tuesday-night-sol": "/es/noticias/virtus-bologna-real-madrid-martes-noche-sol",
  "/news/six-nations-2027-ireland-madrid-sol": "/es/noticias/seis-naciones-2027-irlanda-madrid-sol",
  "/news/st-patricks-day-2027-wednesday-sol": "/es/noticias/san-patricio-2027-miercoles-sol",
  "/news/real-madrid-valencia-basket-before-game-sol-to-arena": "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon",
  "/news/real-madrid-valencia-basket-after-game-arena-to-sol": "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol",
  "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol": "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol",
  "/news/nfl-week-15-saturday-night-double-sol": "/es/noticias/nfl-semana-15-noche-del-sabado-sol",
  "/news/leinster-sale-tonight-madrid-rugby-players-sol": "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol",
  "/news/nfl-week-14-americans-in-madrid-sunday-sol": "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol",
  "/news/real-madrid-dubai-first-euroleague-game-guide-sol": "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol",
  "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol": "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol",
  "/news/real-madrid-valencia-basket-copa-thursday-17-sol": "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol",
  "/news/nfl-week-15-sunday-plan-sol": "/es/noticias/nfl-semana-15-domingo-sol",
  "/news/barca-fans-madrid-basketball-clasico-sol":
    "/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol",
  "/news/real-madrid-barcelona-basketball-tonight-timeline-sol":
    "/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol",
  "/news/new-years-eve-sol-practical-guide": "/es/noticias/nochevieja-sol-guia-practica",
  "/news/erasmus-madrid-january-2027-welcome-guide-sol": "/es/noticias/guia-bienvenida-erasmus-enero-2027-madrid-sol",
  "/news/where-to-watch-nfl-madrid-sol": "/es/noticias/donde-ver-nfl-madrid-sol",
  "/news/nfl-meeting-point-sol": "/es/noticias/punto-encuentro-nfl-sol",
  "/news/before-after-bernabeu-nfl-sol": "/es/noticias/antes-despues-bernabeu-nfl-sol",
  "/news/sunday-football-sol-8-nov": "/es/noticias/futbol-domingo-sol-8-nov",
  "/news/four-bars-fan-weekend-sol": "/es/noticias/cuatro-bares-finde-sol",
  "/4-bars-one-fan-weekend": "/es/cuatro-bares-fin-de-semana",
  "/nfl-fans-saturday-oconnells": "/es/fin-de-semana-nfl-oconnells",
  "/nfl-sunday-8-nov-oconnells": "/es/nfl-domingo-8-nov-oconnells",
  "/this-door-stays-shut-until-1500": "/es/esta-puerta-abre-a-las-1500",
  "/usual-sunday-is-1400": "/es/el-domingo-habitual-es-1400",
  "/liverpool-1500-usual-lock-oconnells": "/es/liverpool-1500-cerrojo-habitual-oconnells",
  "/chelsea-1500-same-english-hour": "/es/chelsea-1500-misma-hora-inglesa",
  "/united-1730-after-the-pair-oconnells": "/es/united-1730-despues-del-par-oconnells",
  "/after-bernabeu-this-door-espoz-mina-7": "/es/despues-bernabeu-esta-puerta-espoz-mina-7",
  "/evening-nfl-then-atleti-barca-this-door": "/es/nfl-noche-luego-atleti-barca-esta-puerta",
};

/**
 * Multi-locale pages (en/es/de). When a path appears here, buildMetadata
 * emits all listed languages + x-default (EN). Overrides the ES-only pair.
 */
export const HREFLANG_GROUPS: Record<
  string,
  { en: string; es?: string; de?: string; ca?: string; nl?: string; no?: string; lt?: string; tr?: string; it?: string; fr?: string }
> = {
  /** Home EN/ES + German index /de (27 Oct 2026). */
  "/": {
    en: "/",
    es: "/es",
    de: "/de",
  },
  "/sports-bar-sol": {
    en: "/sports-bar-sol",
    es: "/es/sports-bar-sol",
  },
  "/news/psv-fans-three-bars-sol": {
    en: "/news/psv-fans-three-bars-sol",
    nl: "/news/psv-fans-drie-bars-sol",
  },
  "/news/viking-fans-three-bars-sol": {
    en: "/news/viking-fans-three-bars-sol",
    no: "/news/viking-fans-tre-barer-sol",
  },
  "/news/zalgiris-fans-three-bars-sol": {
    en: "/news/zalgiris-fans-three-bars-sol",
    lt: "/news/zalgiris-fans-trys-barai-sol",
  },
  "/news/lask-fans-madrid-meeting-point-sol": {
    en: "/news/lask-fans-madrid-meeting-point-sol",
    de: "/de/real-madrid-lask-treffpunkt-sol",
  },
  "/news/movistar-arena-bayern-fans-bar": {
    en: "/news/movistar-arena-bayern-fans-bar",
    de: "/de/real-madrid-bayern-basketball-treffpunkt-sol",
  },
  "/news/real-madrid-bayern-sol-goya-and-back": {
    en: "/news/real-madrid-bayern-sol-goya-and-back",
    de: "/de/real-madrid-bayern-hin-und-zurueck-sol-goya",
  },
  "/news/real-madrid-bayern-match-day-timing-sol": {
    en: "/news/real-madrid-bayern-match-day-timing-sol",
    de: "/de/real-madrid-bayern-spieltag-zeitplan-sol",
  },
  "/ca/getafe-inter-escaldes-punt-trobada-sol": {
    en: "/ca/getafe-inter-escaldes-punt-trobada-sol",
    es: "/es/noticias/getafe-inter-escaldes-jueves-sol",
    ca: "/ca/getafe-inter-escaldes-punt-trobada-sol",
  },
  "/news/atletico-madrid-fenerbahce-fans-meeting-point-sol": {
    en: "/news/atletico-madrid-fenerbahce-fans-meeting-point-sol",
    tr: "/tr/atletico-madrid-fenerbahce-bulusma-noktasi-sol",
  },
  /** Erasmus / Study Abroad enero 2027 por mercado de origen (26 dic 2026): en (US) + it + fr + de. */
  "/news/us-study-abroad-madrid-spring-2027-sol": {
    en: "/news/us-study-abroad-madrid-spring-2027-sol",
    it: "/it/erasmus-italia-madrid-gennaio-2027-sol",
    fr: "/fr/erasmus-france-madrid-janvier-2027-sol",
    de: "/de/erasmus-deutschland-oesterreich-madrid-januar-2027-sol",
  },
};

