import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * First article for NFL Week 15 (T-9): the Sunday 20 December plan, plus Saturday 19 at 23:00.
 * Kick-offs verified on nfl.com https://www.nfl.com/schedules/2026/by-week/week-15 (read 11 Dec 2026 ~10:15 CET,
 * <time dateTime> UTC values), converted to Madrid (CET, UTC+1):
 *   Sat 19 Dec 22:00Z = 23:00 Seahawks at Eagles (Sat open until 03:30 → included).
 *   Sun 20 Dec 18:00Z = 19:00 Bengals at Panthers, Dolphins at Packers, Jaguars at Texans, Browns at Giants,
 *     Ravens at Steelers, Saints at Buccaneers, Colts at Titans, Falcons at Commanders.
 *   Sun 20 Dec 21:05Z = 22:05 Jets at Cardinals; 21:25Z = 22:25 Cowboys at Rams, Broncos at Raiders.
 * NOT included (closing slot or closed, owner rule: no event shown while closed): TNF 49ers at Chargers
 * Fri 18 02:15 (Thu close 03:00); Bears at Bills Sun 20 02:20 (Sat close 03:30); SNF Lions at Vikings
 * Mon 21 02:20 (Sun close 03:00); MNF Patriots at Chiefs Tue 22 02:15 (Mon close 03:00).
 * Radar /workspace/radar/eventos-madrid-2026-12-10.md: NFL J15 18–22 Dec VERIFICADO («ver nfl.com»).
 * Sunday hours 16:00–03:00, Saturday 16:00–03:30 (lib/venue.ts HOURS).
 * JSON-LD: one Event for the 19:00 Ravens at Steelers game (Acrisure Stadium, Pittsburgh).
 * Channel not named. No reservations wording. O'Connell St only.
 * Published 11 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK15_SUNDAY_PLAN: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-15-sunday-plan-sol",
    es: "/es/noticias/nfl-semana-15-domingo-sol",
  },
  published: "2026-12-11T10:30:00+01:00",
  startDate: "2026-12-20T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 15: Baltimore Ravens at Pittsburgh Steelers",
  homeTeam: "Pittsburgh Steelers",
  awayTeam: "Baltimore Ravens",
  venue: "Acrisure Stadium",
  venueLocality: "Pittsburgh",
  copy: {
    en: {
      title: "NFL Week 15, Sunday 20 Dec: 19:00, 22:05 and 22:25 near Sol",
      description:
        "NFL Week 15 in Madrid time: Sunday 20 December 2026, eight games at 19:00 incl. Ravens at Steelers, Jets at Cardinals 22:05, Cowboys at Rams and Broncos at Raiders 22:25 — plus Seahawks at Eagles Sat 23:00. Fans' meeting point at O'Connell St, by Sol.",
      eyebrow: "NFL · Week 15 · Sunday 20 December 2026 · 19:00 / 22:05 / 22:25 Madrid",
      h1: "NFL Week 15 near Sol: the Sunday 20 December plan, hour by hour",
      lead:
        "The last NFL Sunday before Christmas: Week 15 brings eight games at 19:00 Madrid time on Sunday 20 December, then Jets at Cardinals at 22:05 and Cowboys at Rams and Broncos at Raiders at 22:25. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point for the whole Sunday — open from 16:00 to 03:00, with the games live on our screens. And on Saturday night, Seahawks at Eagles kicks off at 23:00.",
      screeningName: "NFL Week 15 Sunday games live on screen at O'Connell St",
      sections: [
        {
          title: "Sunday 20 December, Madrid time",
          list: [
            "16:00 — we open",
            "19:00 — Bengals at Panthers, Dolphins at Packers, Jaguars at Texans, Browns at Giants, Ravens at Steelers, Saints at Buccaneers, Colts at Titans and Falcons at Commanders",
            "22:05 — Jets at Cardinals",
            "22:25 — Cowboys at Rams and Broncos at Raiders",
            "03:00 — we close",
          ],
          note: "Kick-off times from the NFL Week 15 schedule on nfl.com, converted to Madrid time (US Eastern + 6 hours). Times can move — check again on the day.",
        },
        {
          title: "Saturday 19 December: Seahawks at Eagles, 23:00",
          paras: [
            "Week 15 starts early for us: Seahawks at Eagles is on Saturday 19 December at 23:00 Madrid time. On Saturday we are open until 03:30, so the game fits into the night.",
          ],
        },
        {
          title: "Which game is on which screen",
          paras: [
            "Eight games start together at 19:00, so screens are shared. Ravens at Steelers is a division rivalry; tell us at the bar which team you follow and ask which game is on each screen.",
            "The late window is easier to follow: Jets at Cardinals from 22:05, then Cowboys at Rams and Broncos at Raiders from 22:25. Those games usually finish before our 03:00 close.",
          ],
        },
        {
          title: "A fans' meeting point for every team",
          paras: [
            "Whether you follow one of the twenty-two teams playing on Sunday or just want the NFL on in good company, Espoz y Mina 7 is easy to find for anyone who knows the centre. Arrive any time from 16:00.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-15-tonight-weekend-plan-sol", label: "NFL Week 15 tonight & tomorrow near Sol (Sat 19 & Sun 20 Dec)" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14: Sunday plan near Sol" },
        { href: "/news/nfl-week-15-saturday-night-double-sol", label: "NFL Week 15 Saturday night: Seahawks–Eagles and Bears–Bills" },
        { href: "/news/nfl-week-15-late-games-sunday-sol", label: "NFL Week 15 late games 22:05 & 22:25: Cowboys–Rams, Broncos–Raiders, Jets–Cardinals" },
        { href: "/news/nfl-week-15-americans-in-madrid-sol", label: "Americans in Madrid for NFL Week 15: meeting point near Sol" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid, Sat 26 and Sun 27 Dec" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-15-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on an NFL Sunday in December",
    },
    es: {
      title: "NFL semana 15, domingo 20 dic: 19:00, 22:05 y 22:25 en Sol",
      description:
        "NFL semana 15 en hora de Madrid: domingo 20 de diciembre de 2026, ocho partidos a las 19:00 con Steelers–Ravens, Cardinals–Jets a las 22:05, Rams–Cowboys y Raiders–Broncos a las 22:25, y Eagles–Seahawks el sábado a las 23:00. Punto de encuentro en O'Connell St, junto a Sol.",
      eyebrow: "NFL · semana 15 · domingo 20 de diciembre de 2026 · 19:00 / 22:05 / 22:25 Madrid",
      h1: "NFL semana 15 en Sol: el plan del domingo 20 de diciembre, hora a hora",
      lead:
        "El último domingo de NFL antes de Navidad: la semana 15 trae ocho partidos a las 19:00 hora de Madrid el domingo 20 de diciembre, y después Cardinals–Jets a las 22:05 y Rams–Cowboys y Raiders–Broncos a las 22:25. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro todo el domingo: abrimos de 16:00 a 03:00, con los partidos en directo en nuestras pantallas. Y el sábado por la noche, el Eagles–Seahawks empieza a las 23:00.",
      screeningName: "Partidos de la NFL del domingo (semana 15) en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Domingo 20 de diciembre, hora de Madrid",
          list: [
            "16:00 — abrimos",
            "19:00 — Panthers–Bengals, Packers–Dolphins, Texans–Jaguars, Giants–Browns, Steelers–Ravens, Buccaneers–Saints, Titans–Colts y Commanders–Falcons",
            "22:05 — Cardinals–Jets",
            "22:25 — Rams–Cowboys y Raiders–Broncos",
            "03:00 — cerramos",
          ],
          note: "Horas según el calendario de la semana 15 en nfl.com, pasadas a hora de Madrid (hora del Este de EE. UU. + 6). Pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Sábado 19 de diciembre: Eagles–Seahawks, 23:00",
          paras: [
            "La semana 15 empieza antes para nosotros: el Eagles–Seahawks es el sábado 19 de diciembre a las 23:00 hora de Madrid. El sábado abrimos hasta las 03:30, así que el partido cabe en la noche.",
          ],
        },
        {
          title: "Qué partido hay en cada pantalla",
          paras: [
            "A las 19:00 empiezan ocho partidos a la vez, así que las pantallas se reparten. El Steelers–Ravens es un duelo de división; dinos en la barra de qué equipo eres y pregunta qué partido hay en cada pantalla.",
            "La franja de la noche es más fácil de seguir: Cardinals–Jets desde las 22:05 y luego Rams–Cowboys y Raiders–Broncos desde las 22:25. Esos partidos suelen terminar antes de nuestro cierre de las 03:00.",
          ],
        },
        {
          title: "Punto de encuentro para todas las aficiones",
          paras: [
            "Sigas a uno de los veintidós equipos que juegan el domingo o solo quieras ver la NFL en compañía, Espoz y Mina 7 es fácil de encontrar para cualquiera que conozca el centro. Ven cuando quieras a partir de las 16:00.",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-15-hoy-y-manana-sol", label: "NFL semana 15 hoy y mañana en Sol (sáb 19 y dom 20 dic)" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-14-domingo-sol", label: "NFL semana 14: el plan del domingo en Sol" },
        { href: "/es/noticias/nfl-semana-15-noche-del-sabado-sol", label: "NFL semana 15, sábado noche: Eagles–Seahawks y Bills–Bears" },
        { href: "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol", label: "NFL semana 15, partidos de la noche: Rams–Cowboys, Raiders–Broncos y Cardinals–Jets" },
        { href: "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol", label: "Estadounidenses en Madrid en la NFL semana 15: punto de encuentro en Sol" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid, sáb 26 y dom 27 dic" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-15-sunday-plan-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en un domingo de NFL de diciembre",
    },
  },
};
