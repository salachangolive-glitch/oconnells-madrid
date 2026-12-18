import { isVisibleThroughMadridYmd } from "@/lib/date-bound";
import { agendaBuildNow, madridTodayYmd } from "@/lib/fixtures";
import { homeSpotlightHeadlineAt } from "@/lib/home-spotlight-headline";

/** Home cover spotlight: Thu 10 Dec 2026 – early Jan 2027 (Madrid), links only to published guides. */
export const HOME_SPOTLIGHT_HIDE_MS = Date.parse("2027-01-07T00:00:00+01:00");
export const HOME_SPOTLIGHT_SHOW_FROM_YMD = "2026-12-10";
export const HOME_SPOTLIGHT_LAST_YMD = "2027-01-06";

export type SpotlightRow = {
  /** Last day (Madrid) this row appears on the home spotlight. */
  throughYmd: string;
  en: { line: string; href: string; label: string };
  es: { line: string; href: string; label: string };
};

/** Confirmed kick-offs from agenda / official sources; no basket rows (separate blocks). */
export const HOME_SPOTLIGHT_ROWS: SpotlightRow[] = [
  {
    throughYmd: "2026-12-11",
    en: {
      line: "Fri 11 Dec · 21:00 — Elche v Sevilla (LaLiga)",
      href: "/news/elche-sevilla-friday-night-sol",
      label: "Friday LaLiga guide",
    },
    es: {
      line: "Vie 11 dic · 21:00 — Elche–Sevilla (LaLiga)",
      href: "/es/noticias/elche-sevilla-viernes-sol",
      label: "Guía LaLiga del viernes",
    },
  },
  {
    throughYmd: "2026-12-12",
    en: {
      line:
        "Sat 12 Dec · from 16:00 — Liverpool v Leeds, Leinster v Sale & Man City v Chelsea 18:30, Málaga v Barça 18:30",
      href: "/news/saturday-12-december-rugby-premier-league-sol",
      label: "Saturday hour by hour",
    },
    es: {
      line:
        "Sáb 12 dic · desde 16:00 — Liverpool–Leeds, Leinster–Sale y Man City–Chelsea 18:30, Málaga–Barça 18:30",
      href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol",
      label: "El sábado hora a hora",
    },
  },
  {
    throughYmd: "2026-12-13",
    en: {
      line: "Sun 13 Dec · from 19:00 — NFL Week 14 early window (Madrid time)",
      href: "/news/nfl-week-14-sunday-plan-sol",
      label: "NFL Sunday plan",
    },
    es: {
      line: "Dom 13 dic · desde 19:00 — NFL semana 14, primera franja (hora Madrid)",
      href: "/es/noticias/nfl-semana-14-domingo-sol",
      label: "Plan NFL del domingo",
    },
  },
  {
    throughYmd: "2026-12-13",
    en: {
      line: "Sun 13 Dec · 20:45 — AC Milan v Napoli (Serie A)",
      href: "/news/ac-milan-napoli-serie-a-sunday-sol",
      label: "Sunday Serie A guide",
    },
    es: {
      line: "Dom 13 dic · 20:45 — AC Milan–Napoli (Serie A)",
      href: "/es/noticias/ac-milan-napoli-serie-a-domingo-sol",
      label: "Guía Serie A del domingo",
    },
  },
  {
    throughYmd: "2026-12-13",
    en: {
      line: "Sun 13 Dec · 21:00 — Real Madrid v Osasuna (LaLiga)",
      href: "/whats-on",
      label: "What's On",
    },
    es: {
      line: "Dom 13 dic · 21:00 — Real Madrid–Osasuna (LaLiga)",
      href: "/es/whats-on",
      label: "Agenda",
    },
  },
  {
    throughYmd: "2026-12-16",
    en: {
      line: "Wed 16 Dec · 19:00–21:00 — Copa del Rey & Women's Champions League (Roma v Real Madrid 21:00)",
      href: "/whats-on",
      label: "Wednesday agenda",
    },
    es: {
      line: "Mié 16 dic · 19:00–21:00 — Copa del Rey y Champions femenina (Roma–Real Madrid 21:00)",
      href: "/es/whats-on",
      label: "Agenda del miércoles",
    },
  },
  {
    throughYmd: "2026-12-17",
    en: {
      line: "Thu 17 Dec · 20:45 & 21:00 — Real Madrid v Valencia Basket (EuroLeague) + Real Ávila v Real Madrid (Copa)",
      href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol",
      label: "Thursday night guide",
    },
    es: {
      line: "Jue 17 dic · 20:45 y 21:00 — Real Madrid–Valencia Basket (Euroliga) + Real Ávila–Real Madrid (Copa)",
      href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol",
      label: "Guía del jueves por la noche",
    },
  },
  {
    throughYmd: "2027-01-06",
    en: {
      line: "Christmas lights at Sol — carry on at Espoz y Mina 7",
      href: "/news/christmas-lights-plans-near-sol",
      label: "After the lights",
    },
    es: {
      line: "Luces de Navidad en Sol — seguir en Espoz y Mina 7",
      href: "/es/noticias/planes-luces-navidad-junto-sol",
      label: "Tras las luces",
    },
  },
  {
    throughYmd: "2026-12-31",
    en: {
      line: "Tardeo and drinks next to Puerta del Sol",
      href: "/news/tardeo-and-drinks-near-sol",
      label: "Tardeo near Sol",
    },
    es: {
      line: "Tardeo y copas junto a la Puerta del Sol",
      href: "/es/noticias/tardeo-y-copas-junto-sol",
      label: "Tardeo en Sol",
    },
  },
  {
    throughYmd: "2026-12-21",
    en: {
      line: "Fri 18 – Mon 21 Dec — LaLiga and Premier on our screens",
      href: "/news/weekend-matches-18-21-december-sol",
      label: "Weekend matches",
    },
    es: {
      line: "Vie 18 – lun 21 dic — LaLiga y Premier en pantalla",
      href: "/es/noticias/partidos-finde-18-21-diciembre-sol",
      label: "Partidos del finde",
    },
  },
  {
    throughYmd: "2026-12-25",
    en: {
      line: "Fri 25 Dec · 19:00 & 22:30 — NFL Christmas Day",
      href: "/news/nfl-christmas-day-friday-25-december-sol",
      label: "NFL Christmas Day",
    },
    es: {
      line: "Vie 25 dic · 19:00 y 22:30 — NFL día de Navidad",
      href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol",
      label: "NFL en Navidad",
    },
  },
  {
    throughYmd: "2026-12-26",
    en: {
      line: "Sat 26 Dec · 18:30 & 21:00 — Premier League Boxing Day",
      href: "/news/premier-league-boxing-day-saturday-26-december-sol",
      label: "Boxing Day Premier",
    },
    es: {
      line: "Sáb 26 dic · 18:30 y 21:00 — Premier League Boxing Day",
      href: "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol",
      label: "Premier Boxing Day",
    },
  },
];

export function homeSpotlightActive(nowMs = Date.now()): boolean {
  return nowMs < HOME_SPOTLIGHT_HIDE_MS;
}

/** H2 / aria-label at build time (Europe/Madrid via agendaBuildNow). */
export function homeSpotlightHeadline(locale: "en" | "es", now = agendaBuildNow()): string {
  return homeSpotlightHeadlineAt(locale, now);
}

export function getVisibleSpotlightRows(
  locale: "en" | "es",
  now = agendaBuildNow(),
): Array<{ line: string; href: string; label: string; throughYmd: string }> {
  const today = madridTodayYmd(now);
  if (today < HOME_SPOTLIGHT_SHOW_FROM_YMD || today > HOME_SPOTLIGHT_LAST_YMD) return [];
  return HOME_SPOTLIGHT_ROWS.filter((r) =>
    isVisibleThroughMadridYmd({ throughYmd: r.throughYmd }, now),
  ).map((r) => ({ ...r[locale], throughYmd: r.throughYmd }));
}

export const HOME_SPOTLIGHT_GATE_SCRIPT = `(function(){var t=Date.now(),on=t<${HOME_SPOTLIGHT_HIDE_MS};var e=document.querySelectorAll("[data-home-spotlight-dec10-17='2026']");for(var i=0;i<e.length;i++){if(on){e[i].style.display="";e[i].removeAttribute("hidden")}else{e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;