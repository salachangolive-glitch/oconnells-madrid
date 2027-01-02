import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Second article for NFL Week 16 (T-8/T-9): the post-Christmas NFL weekend (Sat 26 and Sun 27 Dec 2026)
 * near Sol — Saturday night double (Bengals at Colts 22:30, Commanders at Vikings 02:00) into
 * Sunday 27 Dec (six 19:00 games, Titans at Raiders 22:05, 49ers at Chiefs 22:25).
 * Kick-offs re-verified on nfl.com https://www.nfl.com/schedules/2026/by-week/week-16 (read 18 Dec 2026 ~10:25 Madrid),
 * US Eastern (EST, UTC-5) + 6 h = Madrid (CET):
 *   Sat 26 Dec 4:30 PM ET = 22:30 Bengals at Colts; 8:00 PM ET = Sun 27 02:00 Commanders at Vikings (Sat open 16:00-03:30).
 *   Sun 27 Dec 1:00 PM ET = 19:00 Buccaneers at Falcons, Panthers at Steelers, Browns at Ravens, Chargers at Dolphins,
 *     Cardinals at Saints, Patriots at Jets.
 *   Sun 27 Dec 4:05 PM ET = 22:05 Titans at Raiders; 4:25 PM ET = 22:25 49ers at Chiefs (Sun open 16:00-03:00).
 * No 24/25 Dec opening hours invented here. Excluded (<60 min before close or hours not fixed):
 *   Texans at Eagles Fri 25 02:15; Rams at Seahawks Sat 26 02:15; SNF Jaguars at Cowboys Mon 28 02:20;
 *   MNF Giants at Lions Tue 29 02:15.
 * JSON-LD: one Event for San Francisco 49ers at Kansas City Chiefs (GEHA Field at Arrowhead Stadium, Kansas City).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 18 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK16_POST_CHRISTMAS_WEEKEND: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-post-christmas-weekend-sol",
    es: "/es/noticias/nfl-semana-16-finde-tras-navidad-sol",
  },
  published: "2026-12-18T10:30:00+01:00",
  startDate: "2026-12-27T22:25:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16: San Francisco 49ers at Kansas City Chiefs",
  homeTeam: "Kansas City Chiefs",
  awayTeam: "San Francisco 49ers",
  venue: "GEHA Field at Arrowhead Stadium",
  venueLocality: "Kansas City",
  copy: {
    en: {
      title: "NFL Week 16 post-Christmas weekend near Sol: Sat 26 & Sun 27 Dec",
      description:
        "Post-Christmas NFL weekend in Madrid time: Sat 26 Dec Bengals at Colts 22:30 and Commanders at Vikings 02:00; Sun 27 Dec six 19:00 games, Titans at Raiders 22:05 and 49ers at Chiefs 22:25. Fans' meeting point at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL · Week 16 · Sat 26 & Sun 27 December 2026 · Madrid time",
      h1: "NFL Week 16 after Christmas: Saturday night double into 49ers at Chiefs near Sol",
      lead:
        "Once Christmas Day wraps up, Week 16 still has a full two-night NFL weekend in Madrid. Saturday 26 December brings Bengals at Colts at 22:30 and Commanders at Vikings at 02:00, and Sunday 27 December builds from six 19:00 games into Titans at Raiders at 22:05 and 49ers at Chiefs at 22:25. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point both days with every game live on our screens.",
      screeningName: "NFL Week 16 post-Christmas weekend live on screen at O'Connell St",
      sections: [
        {
          title: "Saturday 26 December — the late double (Madrid time)",
          list: [
            "16:00 — doors open",
            "22:30 — Cincinnati Bengals at Indianapolis Colts",
            "02:00 (early Sunday) — Washington Commanders at Minnesota Vikings",
            "03:30 — closing time on Saturday",
          ],
          note: "Both kick-offs fit inside our Saturday 16:00–03:30 hours. Times from nfl.com (4:30 PM and 8:00 PM US Eastern, converted to Madrid time +6 hours).",
        },
        {
          title: "Sunday 27 December — 19:00 slate and 49ers at Chiefs at 22:25",
          list: [
            "16:00 — doors open",
            "19:00 — Buccaneers at Falcons, Panthers at Steelers, Browns at Ravens, Chargers at Dolphins, Cardinals at Saints and Patriots at Jets",
            "22:05 — Tennessee Titans at Las Vegas Raiders",
            "22:25 — San Francisco 49ers at Kansas City Chiefs",
            "03:00 — closing time on Sunday",
          ],
          note: "Kick-off times from nfl.com (1:00 PM, 4:05 PM and 4:25 PM US Eastern), converted to Madrid time (+6 hours). Check What's On on the day in case of flex changes.",
        },
        {
          title: "Two nights in central Madrid, less than a minute from Sol",
          paras: [
            "The weekend between Christmas and New Year is one of the busiest weeks in central Madrid, with visitors and residents crossing Puerta del Sol all afternoon. Turning down Calle de Espoz y Mina to number 7 takes less than a minute from Sol — right by Metro lines 1, 2 and 3 and Cercanías.",
            "Whether you come for Bengals at Colts on Saturday night, the 19:00 AFC and NFC races on Sunday, or the 22:25 49ers at Chiefs headline, ask at the bar which screen is showing your matchup.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-16-sunday-arrival-plan-sol", label: "Sun 27 Dec arrival times & evening plan near Sol (19:00 to 49ers–Chiefs 22:25)" },
        { href: "/news/nfl-week-16-saturday-tonight-live-sol", label: "NFL live tonight Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", label: "Christmas night Fri 25 Dec: Bills–Broncos 22:30 & Rams–Seahawks 02:15" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Sun 27 Dec late window: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-sunday-27-december-sol", label: "NFL Week 16 Sunday 27 Dec near Sol: 19:00 games to 49ers–Chiefs 22:25" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid, Sat 26 and Sun 27 Dec" },
        { href: "/news/nfl-week-17-new-year-sunday-sol", label: "NFL Week 17: New Year's Sunday 3 January near Sol" },
        { href: "/news/nfl-week-15-late-games-sunday-sol", label: "NFL Week 15 late games: Cowboys–Rams and Broncos–Raiders" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-16-finde-tras-navidad-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, fans' meeting point for the NFL Week 16 post-Christmas weekend",
    },
    es: {
      title: "NFL semana 16, fin de semana tras Navidad en Sol: sáb 26 y dom 27 dic",
      description:
        "Fin de semana post-Navidad de la NFL en hora de Madrid: sáb 26 dic Colts–Bengals 22:30 y Vikings–Commanders 02:00; dom 27 dic seis partidos 19:00, Raiders–Titans 22:05 y Chiefs–49ers 22:25. Punto de encuentro en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 16 · Sáb 26 y dom 27 de diciembre de 2026 · Hora de Madrid",
      h1: "NFL semana 16 tras Navidad: doble turno el sábado y Chiefs–49ers el domingo junto a Sol",
      lead:
        "Pasado el día de Navidad, la semana 16 deja un fin de semana completo de NFL en Madrid. El sábado 26 de diciembre llegan Colts–Bengals a las 22:30 y Vikings–Commanders a las 02:00, y el domingo 27 de diciembre encadena seis partidos a las 19:00 con Raiders–Titans a las 22:05 y Chiefs–49ers a las 22:25. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro ambos días con los partidos en directo en nuestras pantallas.",
      screeningName: "Fin de semana post-Navidad de la semana 16 de la NFL en directo en O'Connell St",
      sections: [
        {
          title: "Sábado 26 de diciembre — doble sesión nocturna (hora de Madrid)",
          list: [
            "16:00 — apertura",
            "22:30 — Indianapolis Colts – Cincinnati Bengals",
            "02:00 (madrugada del domingo) — Minnesota Vikings – Washington Commanders",
            "03:30 — cierre del sábado",
          ],
          note: "Los dos partidos entran en nuestro horario habitual del sábado (16:00–03:30). Horarios de nfl.com (16:30 y 20:00 hora del Este de EE. UU., +6 horas en Madrid).",
        },
        {
          title: "Domingo 27 de diciembre — bloque de las 19:00 y Chiefs–49ers a las 22:25",
          list: [
            "16:00 — apertura",
            "19:00 — Falcons–Buccaneers, Steelers–Panthers, Ravens–Browns, Dolphins–Chargers, Saints–Cardinals y Jets–Patriots",
            "22:05 — Las Vegas Raiders – Tennessee Titans",
            "22:25 — Kansas City Chiefs – San Francisco 49ers",
            "03:00 — cierre del domingo",
          ],
          note: "Horarios de nfl.com (13:00, 16:05 y 16:25 hora del Este de EE. UU., +6 horas en Madrid). Consulta la Agenda el mismo día por si hubiera cambios.",
        },
        {
          title: "Dos noches en el centro, a menos de un minuto de Sol",
          paras: [
            "El fin de semana entre Navidad y Año Nuevo llena el centro de Madrid de viajeros y aficionados que pasan por la Puerta del Sol. Bajar por la calle de Espoz y Mina hasta el número 7 lleva menos de un minuto desde Sol, con conexión directa a las líneas 1, 2 y 3 de Metro y Cercanías.",
            "Tanto si vienes el sábado noche al Colts–Bengals como si te apuntas el domingo a los partidos de las 19:00 o al Chiefs–49ers de las 22:25, pregunta en la barra en qué pantalla está tu partido.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol", label: "Domingo 27 dic: a qué hora llegar y plan de tarde-noche junto a Sol" },
        { href: "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol", label: "NFL hoy en directo sáb 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", label: "Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", label: "NFL semana 16 domingo 27 dic en Sol: de las 19:00 a 49ers–Chiefs 22:25" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid, sáb 26 y dom 27 dic" },
        { href: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", label: "NFL semana 17: domingo de Año Nuevo 3 de enero en Sol" },
        { href: "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol", label: "NFL semana 15, partidos de la noche: Rams–Cowboys y Raiders–Broncos" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-16-post-christmas-weekend-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro del fin de semana post-Navidad de la semana 16 de la NFL",
    },
  },
};
