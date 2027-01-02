import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * T-1 evening plan for NFL Week 16 Sunday 27 December 2026 (26 Dec 17:00 pass):
 * When to arrive, how to reach O'Connell St from Puerta del Sol and Metro,
 * and how the Sunday 16:00-03:00 evening flows from the 19:00 six-game slate
 * through Titans at Raiders (22:05) and 49ers at Chiefs (22:25).
 * Kick-offs verified via Radar (eventos-madrid-2026-12-24.md / nfl.com REG16):
 *   Sun 27 Dec 19:00: Buccaneers at Falcons, Panthers at Steelers, Browns at Ravens,
 *     Chargers at Dolphins, Cardinals at Saints, Patriots at Jets.
 *   Sun 27 Dec 22:05: Tennessee Titans at Las Vegas Raiders.
 *   Sun 27 Dec 22:25: San Francisco 49ers at Kansas City Chiefs.
 * Sunday opening hours: 16:00-03:00. Monday 28 Dec 02:20 (Jaguars at Cowboys)
 * falls too close to 03:00 closing and is not scheduled as a full-game screening.
 * No channel names, no prices, no reservations wording, no forbidden copy.
 */
export const NFL_WEEK16_SUNDAY_ARRIVAL_PLAN_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-sunday-arrival-plan-sol",
    es: "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol",
  },
  published: "2026-12-26T17:15:00+01:00",
  startDate: "2026-12-27T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16: San Francisco 49ers at Kansas City Chiefs",
  homeTeam: "Kansas City Chiefs",
  awayTeam: "San Francisco 49ers",
  venue: "GEHA Field at Arrowhead Stadium",
  venueLocality: "Kansas City",
  copy: {
    en: {
      title: "NFL Sun 27 Dec near Sol: arrival times & evening plan (19:00 to 49ers–Chiefs 22:25)",
      description:
        "Sunday 27 December 2026 NFL arrival guide near Puerta del Sol: open from 16:00 for the 19:00 slate, Titans–Raiders (22:05) and 49ers–Chiefs (22:25) live at O'Connell St.",
      eyebrow: "NFL Week 16 · Sunday 27 December 2026 · 19:00 & 22:25 Madrid",
      h1: "NFL Sunday 27 December near Sol: when to arrive and how to plan the evening",
      lead:
        "Tomorrow, Sunday 27 December, brings a full double-window NFL evening in central Madrid: six games kicking off at 19:00 CET, followed by Tennessee Titans at Las Vegas Raiders (22:05) and San Francisco 49ers at Kansas City Chiefs (22:25). O'Connell St at Calle de Espoz y Mina 7 — less than a minute from Puerta del Sol — opens at 16:00 and stays open until 03:00 as a central fans' meeting point with live NFL on our screens.",
      screeningName: "NFL Week 16 Sunday 27 December arrival & evening plan at O'Connell St",
      sections: [
        {
          title: "Recommended arrival times on Sunday 27 December",
          list: [
            "16:00 — Doors open on Calle de Espoz y Mina 7 (Sunday hours: 16:00–03:00)",
            "18:15–18:45 — Ideal arrival window before the six 19:00 CET early games kick off",
            "19:00 — Early window: Buccaneers at Falcons, Panthers at Steelers, Browns at Ravens, Chargers at Dolphins, Cardinals at Saints, Patriots at Jets",
            "21:30–22:00 — Arriving for the late window gives you time to settle in before Titans at Raiders (22:05) and 49ers at Chiefs (22:25)",
          ],
          note: "All kick-off times are verified in Madrid time (CET). Ask at the bar when you arrive which game is showing on each screen.",
        },
        {
          title: "Two ways to structure your Sunday near Sol",
          paras: [
            "If you want the full Sunday NFL stretch, drop in around 18:30 after a stroll through central Madrid: you catch the entire 19:00 slate and roll straight into Titans at Raiders (22:05) and 49ers at Chiefs (22:25) without switching venues.",
            "If you are having dinner around Huertas, Plaza Mayor or Gran Vía first, you can walk over between 21:30 and 22:00 for the late window. With Sunday hours running until 03:00, 49ers at Chiefs plays through to the final snap. Note that Monday morning's 02:20 kick-off (Jaguars at Cowboys) starts too close to our 03:00 closing.",
          ],
        },
        {
          title: "Getting to O'Connell St and heading home after 49ers–Chiefs",
          list: [
            "By Metro: Sol station (Lines 1, 2 and 3) — exit toward Calle de Carretas and turn into Calle de Espoz y Mina 7, less than a minute from Sol",
            "By Cercanías: Sol station (Lines C-3 and C-4) brings you right onto Puerta del Sol",
            "On foot: 3–5 minutes from Plaza Mayor, Sevilla, Calle Arenal or Carrera de San Jerónimo",
            "Heading back after the late window: Metro runs until 01:30, and after that night buses (búhos) depart from Plaza de Cibeles with taxis along Carrera de San Jerónimo and Sol",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      other: {
        href: "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol",
        label: "Leer esta guía en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol, fans' meeting point for Sunday 27 December NFL in Madrid",
      links: [
        { href: "/news/nfl-week-16-sunday-27-december-sol", label: "Sunday 27 Dec hour by hour: 19:00 games to 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Late window Sun 27 Dec: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "ET/PT to Madrid time-zone guide for US fans" },
        { href: "/news/nfl-week-16-saturday-tonight-live-sol", label: "Tonight Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/nfl-madrid", label: "Watch NFL live in Madrid — full guide" },
        { href: "/whats-on", label: "What's On at O'Connell St" },
      ],
    },
    es: {
      title: "NFL dom 27 dic junto a Sol: a qué hora llegar y plan de tarde-noche (19:00 y 49ers–Chiefs 22:25)",
      description:
        "Guía de llegada para la NFL el domingo 27 de diciembre de 2026 junto a Sol: apertura a las 16:00, partidos de las 19:00, Titans–Raiders (22:05) y 49ers–Chiefs (22:25) en directo.",
      eyebrow: "NFL Semana 16 · Domingo 27 de diciembre de 2026 · 19:00 y 22:25 Madrid",
      h1: "NFL domingo 27 de diciembre junto a Sol: a qué hora llegar y cómo organizar la tarde-noche",
      lead:
        "Mañana, domingo 27 de diciembre, vuelve una jornada completa de NFL en el centro de Madrid: seis partidos a las 19:00, seguidos de Tennessee Titans–Las Vegas Raiders (22:05) y San Francisco 49ers–Kansas City Chiefs (22:25). O'Connell St, en Calle de Espoz y Mina 7 — a menos de un minuto de la Puerta del Sol —, abre a las 16:00 y cierra a las 03:00 como punto de encuentro con la NFL en directo en nuestras pantallas.",
      screeningName: "NFL Semana 16 domingo 27 de diciembre: llegada y plan en O'Connell St",
      sections: [
        {
          title: "Horas recomendadas de llegada el domingo 27 de diciembre",
          list: [
            "16:00 — Apertura en Calle de Espoz y Mina 7 (horario de domingo: 16:00–03:00)",
            "18:15–18:45 — Buen margen para llegar antes de los seis partidos de las 19:00",
            "19:00 — Primera franja: Buccaneers–Falcons, Panthers–Steelers, Browns–Ravens, Chargers–Dolphins, Cardinals–Saints y Patriots–Jets",
            "21:30–22:00 — Margen cómodo si vienes directo a la segunda franja: Titans–Raiders (22:05) y 49ers–Chiefs (22:25)",
          ],
          note: "Todos los horarios están verificados en hora de Madrid (CET). Al llegar, pregunta en barra qué partido va en cada pantalla.",
        },
        {
          title: "Dos formas de organizar el domingo junto a Sol",
          paras: [
            "Si buscas la tarde completa de NFL, llegar sobre las 18:30 tras un paseo por el centro te permite ver toda la franja de las 19:00 y enlazar sin cambiar de sitio con Titans–Raiders (22:05) y 49ers–Chiefs (22:25).",
            "Si prefieres cenar antes por Huertas, Plaza Mayor o Gran Vía, puedes acercarte a pie entre las 21:30 y las 22:00 para el turno nocturno. Con el cierre a las 03:00, el 49ers–Chiefs se sigue entero hasta el final. El partido de la madrugada del lunes a las 02:20 (Jaguars–Cowboys) coincide ya demasiado cerca del cierre de las 03:00.",
          ],
        },
        {
          title: "Cómo llegar a O'Connell St y volver tras el 49ers–Chiefs",
          list: [
            "En Metro: estación de Sol (líneas 1, 2 y 3) — salida hacia Calle de Carretas y giro a Calle de Espoz y Mina 7, a menos de un minuto de Sol",
            "En Cercanías: estación de Sol (líneas C-3 y C-4), directamente en la Puerta del Sol",
            "A pie: 3–5 minutos desde Plaza Mayor, Sevilla, Calle Arenal o Carrera de San Jerónimo",
            "Regreso tras el turno nocturno: el Metro cierra a la 01:30; después salen autobuses nocturnos (búhos) desde Cibeles y hay taxis en Carrera de San Jerónimo y Sol",
          ],
        },
      ],
      find: "Dónde encontrarnos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 junto a Sol",
      other: {
        href: "/news/nfl-week-16-sunday-arrival-plan-sol",
        label: "Read this guide in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol, punto de encuentro para la NFL del domingo 27 de diciembre en Madrid",
      links: [
        { href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", label: "Domingo 27 dic hora a hora: de las 19:00 al 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Horarios ET/PT en hora de Madrid para aficionados de EE. UU." },
        { href: "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol", label: "Hoy sáb 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/nfl-madrid", label: "Ver la NFL en directo en Madrid — guía completa" },
        { href: "/es/whats-on", label: "Agenda deportiva en O'Connell St" },
      ],
    },
  },
};
