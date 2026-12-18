import { isVisibleThroughMadridYmd } from "@/lib/date-bound";
import { agendaBuildNow } from "@/lib/fixtures";

export type ComingUpLocaleCopy = {
  href: string;
  label: string;
  detail: string;
};

export type ComingUpItem = {
  id: string;
  /** Last calendar day (Madrid) the card stays on the home page. */
  hideAfterYmd: string;
  en: ComingUpLocaleCopy;
  es: ComingUpLocaleCopy;
};

/** T35: fan-capture news guides; hide each row after its match day (Madrid). */
export const HOME_COMING_UP: ComingUpItem[] = [
  {
    id: "ucl-psv",
    hideAfterYmd: "2026-11-24",
    en: {
      href: "/news/real-madrid-psv-tuesday-night-sol",
      label: "Real Madrid v PSV: Tuesday night near Sol",
      detail:
        "Real Madrid v PSV, UEFA Champions League, Tuesday 24 November, 21:00 (Bernabéu). O'Connell St, Espoz y Mina 7 — less than a minute from Sol. Meeting point before or after; first come, first served.",
    },
    es: {
      href: "/es/noticias/real-madrid-psv-martes-sol",
      label: "Real Madrid–PSV: martes por la noche junto a Sol",
      detail:
        "Real Madrid–PSV, Champions, martes 24 de noviembre, 21:00 (Bernabéu). O'Connell St, Espoz y Mina 7 — a menos de un minuto de Sol. Punto de encuentro antes o después; entrada por orden de llegada.",
    },
  },
  {
    id: "ucl-viking",
    hideAfterYmd: "2026-11-25",
    en: {
      href: "/news/atletico-viking-wednesday-night-sol",
      label: "Atlético v Viking FK: Wednesday night near Sol",
      detail:
        "Champions tonight: Atlético v Viking FK, Wednesday 25 November, 21:00 (Riyadh Air Metropolitano). Norwegian / Viking FK fans: meeting point at O'Connell St — not the NFL Minnesota Vikings.",
    },
    es: {
      href: "/es/noticias/atletico-viking-miercoles-sol",
      label: "Atlético–Viking FK: miércoles de Champions junto a Sol",
      detail:
        "Champions esta noche: Atlético–Viking FK, miércoles 25 de noviembre, 21:00 (Metropolitano). Afición del Viking FK: punto de encuentro en O'Connell St — no los Minnesota Vikings de la NFL.",
    },
  },
  {
    id: "euroleague-zalgiris",
    hideAfterYmd: "2026-11-25",
    en: {
      href: "/news/real-madrid-zalgiris-wednesday-night-sol",
      label: "Real Madrid v Žalgiris: Wednesday night near Sol",
      detail:
        "EuroLeague tonight: Real Madrid v Žalgiris, Wednesday 25 November, 20:45 (Movistar Arena). Lithuanian / Žalgiris fans: meeting point near Sol before or after.",
    },
    es: {
      href: "/news/real-madrid-zalgiris-wednesday-night-sol",
      label: "Real Madrid–Žalgiris: miércoles por la noche junto a Sol",
      detail:
        "Euroliga esta noche: Real Madrid–Žalgiris, miércoles 25 de noviembre, 20:45 (Movistar Arena). Afición Žalgiris: punto de encuentro junto a Sol.",
    },
  },
  {
    id: "laliga-barca-atletico-dec2",
    hideAfterYmd: "2026-12-02",
    en: {
      href: "/whats-on",
      label: "What's On — Barcelona v Atlético",
      detail:
        "Barcelona v Atlético de Madrid, Wednesday 2 December, 21:30. Live on our screens near Sol — see the full agenda.",
    },
    es: {
      href: "/es/whats-on",
      label: "Agenda — Barcelona–Atlético",
      detail:
        "Barcelona–Atlético de Madrid, miércoles 2 de diciembre, 21:30. En directo en nuestras pantallas junto a Sol — consulta la agenda.",
    },
  },
  {
    id: "uecl-getafe-escaldes-dec10",
    hideAfterYmd: "2026-12-09",
    en: {
      href: "/ca/getafe-inter-escaldes-punt-trobada-sol",
      label: "Getafe v Inter Club d'Escaldes · Thu 10 Dec",
      detail:
        "Getafe v Inter Club d'Escaldes, UEFA Conference League, Thursday 10 December, 18:45 (Coliseum). Meeting point and live on our screens near Sol — guide in Catalan.",
    },
    es: {
      href: "/es/noticias/getafe-inter-escaldes-jueves-sol",
      label: "Getafe–Inter Club d'Escaldes · jue 10 dic",
      detail:
        "Getafe–Inter Club d'Escaldes, UEFA Conference League, jueves 10 de diciembre, 18:45 (Coliseum). Punto de encuentro y en directo en nuestras pantallas junto a Sol.",
    },
  },
  {
    id: "sat-12-rugby-premier-dec12",
    hideAfterYmd: "2026-12-12",
    en: {
      href: "/news/saturday-12-december-rugby-premier-league-sol",
      label: "Saturday 12 Dec: rugby & Premier League",
      detail:
        "Saturday 12 December from 16:00: Liverpool v Leeds, Leinster v Sale Sharks and Man City v Chelsea at 18:30, Málaga v Barça — live on our screens near Sol.",
    },
    es: {
      href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol",
      label: "Sábado 12 dic: rugby y Premier",
      detail:
        "Sábado 12 de diciembre desde las 16:00: Liverpool–Leeds, Leinster–Sale Sharks y Man City–Chelsea a las 18:30, Málaga–Barça — en directo en nuestras pantallas junto a Sol.",
    },
  },
  {
    id: "nfl-week14-sun-dec13",
    hideAfterYmd: "2026-12-13",
    en: {
      href: "/news/nfl-week-14-sunday-plan-sol",
      label: "NFL Week 14 · Sunday 13 Dec",
      detail:
        "NFL Week 14, Sunday 13 December from 19:00 Madrid time — early window live on our screens near Sol.",
    },
    es: {
      href: "/es/noticias/nfl-semana-14-domingo-sol",
      label: "NFL semana 14 · dom 13 dic",
      detail:
        "NFL semana 14, domingo 13 de diciembre desde las 19:00 hora de Madrid — primera franja en nuestras pantallas junto a Sol.",
    },
  },
  {
    id: "rm-valencia-copa-thu-dec17",
    hideAfterYmd: "2026-12-17",
    en: {
      href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol",
      label: "Real Madrid double night · Thu 17 Dec",
      detail:
        "Real Madrid v Valencia Basket, EuroLeague, 20:45, then Real Ávila v Real Madrid, Copa del Rey, 21:00 — both live on our screens near Sol. Doors open from 18:00.",
    },
    es: {
      href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol",
      label: "Noche doble del Real Madrid · jue 17 dic",
      detail:
        "Real Madrid–Valencia Basket, Euroliga, 20:45, y Real Ávila–Real Madrid, Copa del Rey, 21:00 — los dos en directo en nuestras pantallas junto a Sol. Abrimos desde las 18:00.",
    },
  },
  {
    id: "organic-christmas-lights-dec18",
    hideAfterYmd: "2027-01-06",
    en: {
      href: "/news/christmas-lights-plans-near-sol",
      label: "Christmas lights at Sol",
      detail:
        "Walk the lights at Puerta del Sol, then drinks or sport at O'Connell St — Espoz y Mina 7, less than a minute from the square.",
    },
    es: {
      href: "/es/noticias/planes-luces-navidad-junto-sol",
      label: "Luces de Navidad en Sol",
      detail:
        "Pasea las luces de la Puerta del Sol y sigue con copas o deporte en O'Connell St — Espoz y Mina 7, a menos de un minuto de la plaza.",
    },
  },
  {
    id: "organic-weekend-matches-dec18",
    hideAfterYmd: "2026-12-21",
    en: {
      href: "/news/weekend-matches-18-21-december-sol",
      label: "Weekend matches 18–21 Dec",
      detail:
        "Friday 18 to Monday 21 December: LaLiga and Premier kick-offs we carry near Sol — Saturday stack from 16:00, Monday from 18:00.",
    },
    es: {
      href: "/es/noticias/partidos-finde-18-21-diciembre-sol",
      label: "Partidos del finde 18–21 dic",
      detail:
        "Del viernes 18 al lunes 21 de diciembre: saques de LaLiga y Premier que llevamos junto a Sol — sábado desde las 16:00, lunes desde las 18:00.",
    },
  },
  {
    id: "organic-nfl-christmas-dec25",
    hideAfterYmd: "2026-12-25",
    en: {
      href: "/news/nfl-christmas-day-friday-25-december-sol",
      label: "NFL Christmas Day · Fri 25 Dec",
      detail:
        "Christmas Day NFL: Packers at Bears 19:00 and Bills at Broncos 22:30 Madrid time — live on our screens near Sol. Doors from 16:00.",
    },
    es: {
      href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol",
      label: "NFL Navidad · vie 25 dic",
      detail:
        "NFL día de Navidad: Packers en Bears 19:00 y Bills en Broncos 22:30 hora Madrid — en nuestras pantallas junto a Sol. Puerta desde las 16:00.",
    },
  },
  {
    id: "organic-premier-boxing-dec26",
    hideAfterYmd: "2026-12-26",
    en: {
      href: "/news/premier-league-boxing-day-saturday-26-december-sol",
      label: "Premier Boxing Day · Sat 26 Dec",
      detail:
        "Boxing Day Premier: Hull v Liverpool 18:30 and Newcastle v Manchester City 21:00 Madrid time — doors from 16:00 near Sol.",
    },
    es: {
      href: "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol",
      label: "Premier Boxing Day · sáb 26 dic",
      detail:
        "Premier Boxing Day: Hull–Liverpool 18:30 y Newcastle–Manchester City 21:00 hora Madrid — puerta desde las 16:00 junto a Sol.",
    },
  },
];

export function getVisibleComingUp(
  locale: "en" | "es",
  now = agendaBuildNow(),
): Array<ComingUpLocaleCopy & { id: string; hideAfterYmd: string }> {
  return HOME_COMING_UP.filter((item) =>
    isVisibleThroughMadridYmd({ throughYmd: item.hideAfterYmd }, now),
  ).map((item) => ({
    id: item.id,
    hideAfterYmd: item.hideAfterYmd,
    ...item[locale],
  }));
}
