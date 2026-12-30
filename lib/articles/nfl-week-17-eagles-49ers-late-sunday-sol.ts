import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * NFL Week 17 Sunday 3 January 2027 late window & Sunday Night Football near Sol (T-7 for Sat 2 Jan / T-8 for Sun 3 Jan):
 * Raiders at Cardinals (22:05), Lions at Bears & Eagles at 49ers (22:25), Broncos at Patriots (Mon 4 Jan 02:20 Madrid).
 * Verified: Radar 24 Dec 2026 (nfl.com/schedules/2026/by-week/week-17 — corrected Eagles–49ers to Sun 3 Jan 22:25 & confirmed Broncos–Patriots Mon 4 Jan 02:20).
 * Sunday hours 16:00–03:00. Channels not named.
 * Published 26 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK17_EAGLES_49ERS_LATE_SUNDAY_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-17-eagles-49ers-late-sunday-sol",
    es: "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol",
  },
  published: "2026-12-26T10:00:00+01:00",
  startDate: "2027-01-03T22:25:00+01:00",
  sport: "American Football",
  sportsEventName: "NFL Week 17: Eagles at 49ers, Lions at Bears & Broncos at Patriots",
  homeTeam: "San Francisco 49ers",
  awayTeam: "Philadelphia Eagles",
  venue: "O'Connell St Irish Pub",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "NFL Week 17 Sun 3 Jan: Eagles–49ers 22:25 & Broncos–Patriots 02:20 near Sol",
      description:
        "Confirmed NFL Week 17 late Sunday schedule in Madrid (Sun 3 Jan 2027): Raiders–Cardinals 22:05, Lions–Bears & Eagles–49ers 22:25, Broncos–Patriots 02:20 live at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL Week 17 · Sunday 3 January 2027 · 22:05, 22:25 & 02:20 Madrid",
      h1: "NFL Week 17 Sunday night in Madrid (3 Jan 2027): Eagles at 49ers 22:25 & Broncos at Patriots 02:20 near Sol",
      lead:
        "NFL Week 17 wraps up New Year's weekend on Sunday 3 January 2027 with a loaded late window in Madrid time: Raiders at Cardinals at 22:05, both Lions at Bears and Eagles at 49ers at 22:25, and Broncos at Patriots kicking off at 02:20 on Monday morning. O'Connell St, at Calle de Espoz y Mina 7, less than a minute from Puerta del Sol, is open from 16:00 to 03:00 as a fans' meeting point with live NFL on screen.",
      screeningName: "NFL Week 17 Eagles at 49ers & late Sunday games live at O'Connell St",
      sections: [
        {
          title: "Confirmed Sunday night kick-offs (Madrid time)",
          list: [
            "19:00 Madrid (13:00 ET) — Early slate: Rams–Buccaneers, Saints–Falcons, Seahawks–Panthers, Colts–Browns, Giants–Cowboys, Bills–Dolphins, Vikings–Jets, Steelers–Titans",
            "22:05 Madrid (16:05 ET) — Las Vegas Raiders at Arizona Cardinals",
            "22:25 Madrid (16:25 ET) — Detroit Lions at Chicago Bears & Philadelphia Eagles at San Francisco 49ers",
            "02:20 Madrid (Mon 4 Jan, 20:20 ET) — Denver Broncos at New England Patriots",
          ],
          note: "All 16 Week 17 kick-off times verified by Radar on 24 December 2026 via nfl.com (including the confirmed 22:25 slot for Eagles at 49ers and 02:20 for Broncos at Patriots). Live on our screens.",
        },
        {
          title: "Why Sunday 3 January works well in central Madrid",
          paras: [
            "The 22:25 kick-off for Eagles at 49ers and Lions at Bears lands right after a normal Madrid dinner, while the 19:00 slate runs through the early evening.",
            "Because we stay open until 03:00 on Sundays, you can watch the full 22:25 window and catch the opening of Broncos at Patriots at 02:20.",
          ],
        },
        {
          title: "How to find our fans' meeting point",
          paras: [
            "O'Connell St is at Calle de Espoz y Mina 7, less than a minute from Puerta del Sol. Reach Sol directly on Metro lines 1, 2 and 3 or Cercanías, walk south-east into Espoz y Mina, and you are at our door.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-17-saturday-beginners-guide-sol", label: "New to the NFL? Saturday 2 Jan beginners' guide near Sol" },
        { href: "/news/nfl-week-17-saturday-night-full-schedule-sol", label: "NFL Week 17 full schedule & Sat 2 Jan night near Sol" },
        { href: "/news/nfl-week-17-new-year-sunday-sol", label: "NFL Week 17: New Year's Sunday 3 Jan near Sol" },
        { href: "/news/nfl-week-17-early-sunday-games-19h-sol", label: "Early window 19:00: Sunday 3 Jan games" },
        { href: "/nfl-madrid", label: "NFL in Madrid near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, a fans' meeting point for NFL Week 17 Sunday night games in Madrid",
    },
    es: {
      title: "NFL semana 17 dom 3 ene: Eagles–49ers 22:25 y Broncos–Patriots 02:20 en Sol",
      description:
        "Horarios confirmados del domingo noche NFL semana 17 en Madrid (dom 3 ene 2027): Raiders–Cardinals 22:05, Lions–Bears y Eagles–49ers 22:25, Broncos–Patriots 02:20 en directo en O'Connell St junto a Sol.",
      eyebrow: "NFL Semana 17 · Domingo 3 de enero de 2027 · 22:05, 22:25 y 02:20 Madrid",
      h1: "NFL semana 17 domingo noche en Madrid (3 ene 2027): Eagles–49ers 22:25 y Broncos–Patriots 02:20 junto a Sol",
      lead:
        "La semana 17 de la NFL cierra el fin de semana de Año Nuevo el domingo 3 de enero de 2027 con una gran franja nocturna en hora de Madrid: Raiders–Cardinals a las 22:05, Lions–Bears y Eagles–49ers a las 22:25, y Broncos–Patriots a las 02:20 de la madrugada del lunes. O'Connell St, en Calle de Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, abre de 16:00 a 03:00 como punto de encuentro con la NFL en directo.",
      screeningName: "NFL semana 17 Eagles–49ers y partidos de la noche del domingo en O'Connell St",
      sections: [
        {
          title: "Horarios confirmados del domingo noche (hora de Madrid)",
          list: [
            "19:00 Madrid (13:00 ET) — Primera franja: Rams–Buccaneers, Saints–Falcons, Seahawks–Panthers, Colts–Browns, Giants–Cowboys, Bills–Dolphins, Vikings–Jets y Steelers–Titans",
            "22:05 Madrid (16:05 ET) — Las Vegas Raiders en Arizona Cardinals",
            "22:25 Madrid (16:25 ET) — Detroit Lions en Chicago Bears y Philadelphia Eagles en San Francisco 49ers",
            "02:20 Madrid (lun 4 ene, 20:20 ET) — Denver Broncos en New England Patriots",
          ],
          note: "Los 16 partidos de la semana 17 están verificados por Radar el 24 de diciembre de 2026 en nfl.com (incluyendo Eagles–49ers a las 22:25 y Broncos–Patriots a las 02:20). En directo en nuestras pantallas.",
        },
        {
          title: "Plan de domingo 3 de enero en el centro de Madrid",
          paras: [
            "La franja de las 22:25 con Eagles–49ers y Lions–Bears encaja perfecta tras cenar por el centro, después de toda la tarde con la sesión de las 19:00.",
            "Los domingos abrimos hasta las 03:00, así que puedes ver entera la franja de las 22:25 y el arranque del Broncos–Patriots a las 02:20.",
          ],
        },
        {
          title: "Cómo llegar al punto de encuentro",
          paras: [
            "O'Connell St está en Calle de Espoz y Mina 7, a menos de un minuto de la Puerta del Sol. Llegas directo a Sol en Metro líneas 1, 2 y 3 o Cercanías.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol", label: "¿Nuevo en la NFL? Guía para principiantes del sábado 2 ene junto a Sol" },
        { href: "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol", label: "NFL semana 17: horarios confirmados y noche del sáb 2 ene" },
        { href: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", label: "NFL semana 17: domingo 3 de enero junto a Sol" },
        { href: "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol", label: "Primera franja 19:00: partidos del domingo 3 ene" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid junto a Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-17-eagles-49ers-late-sunday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol, punto de encuentro para el domingo noche de NFL semana 17 en Madrid",
    },
  },
};
