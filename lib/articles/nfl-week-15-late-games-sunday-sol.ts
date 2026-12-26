import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Third article for NFL Week 15 (T-1/T-2): the Sunday 20 December late window (22:05 / 22:25)
 * plus the full weekend plan near Sol (Sat 19 at 23:00 / 02:20 and Sun 20 from 19:00).
 * Kick-offs re-verified on nfl.com https://www.nfl.com/schedules/2026/by-week/week-15 (read 18 Dec 2026 ~10:25 Madrid),
 * US Eastern (EST, UTC-5) + 6 h = Madrid (CET):
 *   Sat 19 Dec 5:00 PM ET = 23:00 Seahawks at Eagles; 8:20 PM ET = Sun 20 02:20 Bears at Bills (Sat open 16:00-03:30).
 *   Sun 20 Dec 1:00 PM ET = 19:00 Bengals at Panthers, Dolphins at Packers, Jaguars at Texans, Browns at Giants,
 *     Ravens at Steelers, Saints at Buccaneers, Colts at Titans, Falcons at Commanders.
 *   Sun 20 Dec 4:05 PM ET = 22:05 Jets at Cardinals.
 *   Sun 20 Dec 4:25 PM ET = 22:25 Cowboys at Rams, Broncos at Raiders (Sun open 16:00-03:00).
 * NOT listed (<60 min before 03:00 close): SNF Lions at Vikings Mon 21 02:20; MNF Patriots at Chiefs Tue 22 02:15.
 * JSON-LD: one Event for Dallas Cowboys at Los Angeles Rams (SoFi Stadium, Inglewood).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 18 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK15_LATE_GAMES: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-15-late-games-sunday-sol",
    es: "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol",
  },
  published: "2026-12-18T10:30:00+01:00",
  startDate: "2026-12-20T22:25:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 15: Dallas Cowboys at Los Angeles Rams",
  homeTeam: "Los Angeles Rams",
  awayTeam: "Dallas Cowboys",
  venue: "SoFi Stadium",
  venueLocality: "Inglewood",
  copy: {
    en: {
      title: "NFL Week 15 late games near Sol: Cowboys–Rams, Broncos–Raiders, Jets–Cardinals",
      description:
        "NFL Week 15 Sunday 20 December late window in Madrid time: Jets at Cardinals 22:05, Cowboys at Rams and Broncos at Raiders 22:25, after Saturday night 23:00/02:20. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol.",
      eyebrow: "NFL · Week 15 · Sunday 20 December 2026 · 22:05 / 22:25 Madrid",
      h1: "NFL Week 15 Sunday late window near Sol: Cowboys at Rams, Broncos at Raiders and Jets at Cardinals",
      lead:
        "The Sunday late window is when an NFL night in Madrid really settles in. On Sunday 20 December, Jets at Cardinals starts at 22:05 Madrid time, followed twenty minutes later by Cowboys at Rams and Broncos at Raiders at 22:25. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point open until 03:00 on Sunday, with the games live on our screens from the 19:00 slate right through the final whistle.",
      screeningName: "NFL Week 15 Sunday late games live on screen at O'Connell St",
      sections: [
        {
          title: "The late window, Sunday 20 December (Madrid time)",
          list: [
            "22:05 — New York Jets at Arizona Cardinals",
            "22:25 — Dallas Cowboys at Los Angeles Rams",
            "22:25 — Denver Broncos at Las Vegas Raiders",
            "03:00 — closing time on Sunday",
          ],
          note: "Kick-off times from the NFL Week 15 schedule on nfl.com (4:05 PM and 4:25 PM US Eastern), converted to Madrid time (Eastern + 6 hours). Check What's On on the day for any late change.",
        },
        {
          title: "How the whole Week 15 weekend lines up",
          paras: [
            "Week 15 starts early for Madrid fans on Saturday 19 December: we open at 16:00 and stay open until 03:30, so both Seahawks at Eagles at 23:00 and Bears at Bills at 02:20 (early Sunday) fit inside our Saturday night hours.",
            "On Sunday 20 December doors open at 16:00. The 19:00 window brings eight games — Bengals at Panthers, Dolphins at Packers, Jaguars at Texans, Browns at Giants, Ravens at Steelers, Saints at Buccaneers, Colts at Titans and Falcons at Commanders — before the night turns to the 22:05 and 22:25 kick-offs.",
          ],
        },
        {
          title: "When to arrive and how to walk from Sol",
          paras: [
            "If you are coming strictly for Cowboys at Rams, Broncos at Raiders or Jets at Cardinals, walking in between 21:15 and 21:45 lets you catch the fourth quarters of the 19:00 games and settle in before the 22:05 kick-off. If you want the full double-header, come straight from 18:30.",
            "From Puerta del Sol — Metro lines 1, 2 and 3, plus Cercanías — take Calle de Espoz y Mina off the south-east corner of the square. Number 7 is less than a minute from Sol on the right, with the red frontage and gold O'CONNELL ST lettering. Ask at the bar which screen has your game.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-15-tonight-weekend-plan-sol", label: "NFL Week 15 tonight & tomorrow near Sol (Sat 19 & Sun 20 Dec)" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-15-sunday-plan-sol", label: "NFL Week 15: the Sunday plan near Sol" },
        { href: "/news/nfl-week-15-saturday-night-double-sol", label: "NFL Week 15 Saturday night: Seahawks–Eagles and Bears–Bills" },
        { href: "/news/nfl-week-15-americans-in-madrid-sol", label: "Americans in Madrid for NFL Week 15: meeting point near Sol" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid, Sat 26 and Sun 27 Dec" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, fans' meeting point for the NFL Week 15 Sunday late games",
    },
    es: {
      title: "NFL semana 15, partidos de la noche en Sol: Rams–Cowboys, Raiders–Broncos y Cardinals–Jets",
      description:
        "Franja tardía del domingo 20 de diciembre en hora de Madrid: Cardinals–Jets 22:05, Rams–Cowboys y Raiders–Broncos 22:25, tras el sábado noche 23:00 y 02:20. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 15 · Domingo 20 de diciembre de 2026 · 22:05 / 22:25 Madrid",
      h1: "NFL semana 15, partidos de la noche junto a Sol: Rams–Cowboys, Raiders–Broncos y Cardinals–Jets",
      lead:
        "La franja de las diez de la noche es el momento en que un domingo de NFL en Madrid coge ritmo de verdad. El domingo 20 de diciembre, Cardinals–Jets arranca a las 22:05 hora de Madrid, y veinte minutos después llegan Rams–Cowboys y Raiders–Broncos a las 22:25. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro abierto hasta las 03:00 el domingo, con los partidos en directo en nuestras pantallas desde el bloque de las 19:00 hasta el final.",
      screeningName: "Partidos de la noche de la semana 15 de la NFL en directo en O'Connell St",
      sections: [
        {
          title: "Franja de la noche, domingo 20 de diciembre (hora de Madrid)",
          list: [
            "22:05 — Arizona Cardinals – New York Jets",
            "22:25 — Los Angeles Rams – Dallas Cowboys",
            "22:25 — Las Vegas Raiders – Denver Broncos",
            "03:00 — hora de cierre del domingo",
          ],
          note: "Horarios del calendario de la semana 15 en nfl.com (16:05 y 16:25 hora del Este de EE. UU.), pasados a hora de Madrid (+6 horas). Comprueba la Agenda el mismo día por si hubiera cambios.",
        },
        {
          title: "Cómo queda todo el fin de semana de la semana 15",
          paras: [
            "El fin de semana arranca el sábado 19 de diciembre: abrimos a las 16:00 y cerramos a las 03:30, así que tanto Eagles–Seahawks a las 23:00 como Bills–Bears a las 02:20 (madrugada del domingo) entran dentro de nuestro horario de sábado noche.",
            "El domingo 20 de diciembre abrimos a las 16:00. A las 19:00 hay ocho partidos — Panthers–Bengals, Packers–Dolphins, Texans–Jaguars, Giants–Browns, Steelers–Ravens, Buccaneers–Saints, Titans–Colts y Commanders–Falcons — antes de enlazar con la franja de las 22:05 y 22:25.",
          ],
        },
        {
          title: "Cuándo llegar y cómo venir desde Sol",
          paras: [
            "Si vienes solo a los partidos de las 22:05 y 22:25, acercarte entre las 21:15 y las 21:45 te permite ver los últimos cuartos del turno de las 19:00 antes del inicio de Rams–Cowboys, Raiders–Broncos y Cardinals–Jets. Si quieres la doble sesión entera, desde las 18:30 ya hay ambiente de NFL.",
            "Desde la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías), la calle de Espoz y Mina sale del extremo sur-este de la plaza. El número 7 está a menos de un minuto de Sol, con la fachada roja y las letras doradas O'CONNELL ST. Pregunta en la barra en qué pantalla está tu partido.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-15-hoy-y-manana-sol", label: "NFL semana 15 hoy y mañana en Sol (sáb 19 y dom 20 dic)" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-15-domingo-sol", label: "NFL semana 15: el plan del domingo en Sol" },
        { href: "/es/noticias/nfl-semana-15-noche-del-sabado-sol", label: "NFL semana 15, sábado noche: Eagles–Seahawks y Bills–Bears" },
        { href: "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol", label: "Estadounidenses en Madrid en la NFL semana 15: punto de encuentro en Sol" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid, sáb 26 y dom 27 dic" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-15-late-games-sunday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro para los partidos de la noche de la semana 15 de la NFL",
    },
  },
};
