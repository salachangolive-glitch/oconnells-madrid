import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Twelfth article for NFL Week 16 (T-1 for Saturday 26 December 2026):
 * Arrival times, evening pacing and how to get to/from O'Connell St for Saturday night NFL near Sol.
 * Kick-offs verified via Radar 24 Dec 2026 (eventos-madrid-2026-12-24.md, nfl.com/schedules REG16):
 *   Sat 26 Dec 2026 22:30 CET (4:30 PM ET / 1:30 PM PT): Cincinnati Bengals at Indianapolis Colts (Lucas Oil Stadium, Indianapolis).
 *   Sun 27 Dec 2026 02:00 CET (Sat 8:00 PM ET / 5:00 PM PT): Washington Commanders at Minnesota Vikings (U.S. Bank Stadium, Minneapolis).
 *   Sun 27 Dec 2026: 19:00 early window, 22:05 Titans at Raiders, 22:25 49ers at Chiefs; Mon 28 Dec 02:20 Jaguars at Cowboys.
 * Opening hours (lib/venue.ts): Sat 16:00-03:30, Sun 16:00-03:00.
 * Copy rules verified. O'Connell St only.
 * Published 25 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK16_SATURDAY_ARRIVAL_PLAN_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-saturday-arrival-plan-sol",
    es: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol",
  },
  published: "2026-12-25T17:15:00+01:00",
  startDate: "2026-12-26T22:30:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16 Saturday Night: Bengals at Colts & Commanders at Vikings",
  homeTeam: "Indianapolis Colts",
  awayTeam: "Cincinnati Bengals",
  venue: "Lucas Oil Stadium",
  venueLocality: "Indianapolis",
  copy: {
    en: {
      title: "NFL Saturday 26 Dec near Sol: arrival times & night plan",
      description:
        "Saturday 26 December 2026 NFL in central Madrid: when to arrive at O'Connell St, less than a minute from Sol, for Bengals at Colts (22:30) and Commanders at Vikings (02:00). Open 16:00–03:30.",
      eyebrow: "NFL · Week 16 · Saturday 26 December 2026 · 22:30 & 02:00 Madrid",
      h1: "NFL Saturday 26 December near Sol: arrival times & evening plan for Bengals–Colts and Commanders–Vikings",
      lead:
        "Saturday 26 December brings a full day of holiday atmosphere around Puerta del Sol followed by an NFL Week 16 Saturday doubleheader live on screen. Cincinnati Bengals at Indianapolis Colts kicks off at 22:30 Madrid time, and Washington Commanders at Minnesota Vikings follows at 02:00 on Sunday morning. O'Connell St at Calle de Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point open Saturday from 16:00 to 03:30.",
      screeningName: "NFL Week 16 Saturday night doubleheader live on screen at O'Connell St",
      sections: [
        {
          title: "When to arrive on Saturday 26 December",
          list: [
            "16:00 — Doors open at O'Connell St (Saturday hours 16:00–03:30), with live afternoon sport running through the early evening",
            "21:30–22:00 — Ideal window to walk in after dinner or a stroll around Sol and Plaza Mayor ahead of Bengals at Colts",
            "22:30 CET (4:30 PM ET / 1:30 PM PT) — Kick-off: Cincinnati Bengals at Indianapolis Colts",
            "01:15–01:45 — Comfortable arrival window if you are joining just for the late-night game",
            "02:00 CET (Sat 8:00 PM ET / 5:00 PM PT) — Kick-off: Washington Commanders at Minnesota Vikings, live inside Saturday opening hours",
            "03:30 — Saturday night close",
          ],
          note: "NFL Week 16 kick-off times verified via Radar on 24 December 2026 (nfl.com/schedules), converted to Madrid CET.",
        },
        {
          title: "Fitting Saturday night NFL into a central Madrid evening",
          paras: [
            "Saturday 26 December is one of the busiest walking evenings of Christmas week in central Madrid. Because O'Connell St sits just off Puerta del Sol on Calle de Espoz y Mina 7, you can finish an early dinner around Huertas, Plaza Mayor or Gran Vía and reach the door in a few minutes on foot before the 22:30 kick-off.",
            "Both games are shown live on our screens without rushing out between windows. Supporters staying on for Commanders at Vikings at 02:00 have the full Saturday night stretch right through to 03:30.",
          ],
        },
        {
          title: "Getting here and heading back after 02:00",
          list: [
            "By Metro: Sol station (Lines 1, 2 and 3) — walk out onto Calle de Carretas and turn into Calle de Espoz y Mina 7, less than a minute from Sol",
            "By Cercanías: Sol station (Lines C-3 and C-4) opens directly onto the square",
            "On foot: 3–5 minutes from Plaza Mayor, Calle Arenal, Sevilla or Carrera de San Jerónimo",
            "Late-night return after 02:00: Metro closes at 01:30, with night buses (búhos) departing from Plaza de Cibeles and taxis running along Carrera de San Jerónimo and Puerta del Sol",
          ],
        },
        {
          title: "Looking ahead to Sunday 27 December",
          paras: [
            "NFL Week 16 continues on Sunday 27 December when O'Connell St opens at 16:00 (open until 03:00): the early Sunday slate starts at 19:00 CET, followed by Tennessee Titans at Las Vegas Raiders (22:05), San Francisco 49ers at Kansas City Chiefs (22:25) and Jacksonville Jaguars at Dallas Cowboys at 02:20 on Monday morning.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      links: [
        { href: "/news/nfl-week-16-saturday-tonight-live-sol", label: "NFL live tonight Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-week-16-post-christmas-weekend-sol", label: "Post-Christmas NFL weekend (26–28 Dec) near Sol" },
        { href: "/news/nfl-week-16-sunday-27-december-sol", label: "Sunday 27 Dec NFL schedule in Madrid time" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Sun 27 Dec late window: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/nfl-madrid", label: "NFL in Madrid at O'Connell St" },
        { href: "/whats-on", label: "What's On — live sport this week" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol, fans' meeting point for Saturday 26 December NFL in Madrid",
    },
    es: {
      title: "NFL sábado 26 dic junto a Sol: llegada y plan de noche",
      description:
        "NFL sábado 26 de diciembre de 2026 en el centro de Madrid: a qué hora llegar a O'Connell St, a menos de un minuto de Sol, para Bengals–Colts (22:30) y Commanders–Vikings (02:00). Abierto 16:00–03:30.",
      eyebrow: "NFL · Semana 16 · Sábado 26 de diciembre de 2026 · 22:30 y 02:00 Madrid",
      h1: "NFL sábado 26 de diciembre junto a Sol: a qué hora llegar y plan de noche para Bengals–Colts y Commanders–Vikings",
      lead:
        "El sábado 26 de diciembre combina el ambiente navideño del centro de Madrid con la doble cita nocturna de la semana 16 de la NFL en directo. Cincinnati Bengals at Indianapolis Colts arranca a las 22:30 (hora de Madrid) y Washington Commanders at Minnesota Vikings toma el relevo a las 02:00 de la madrugada del domingo. O'Connell St, en Calle de Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro para la afición y abre el sábado de 16:00 a 03:30.",
      screeningName: "Doble jornada nocturna NFL semana 16 en directo en O'Connell St",
      sections: [
        {
          title: "A qué hora llegar el sábado 26 de diciembre",
          list: [
            "16:00 — Apertura de puertas en O'Connell St (horario de sábado 16:00–03:30), con deporte en directo durante toda la tarde",
            "21:30–22:00 — Franja cómoda para acercarse tras cenar o pasear por Sol y Plaza Mayor antes de Bengals–Colts",
            "22:30 CET (16:30 ET / 13:30 PT) — Inicio: Cincinnati Bengals at Indianapolis Colts",
            "01:15–01:45 — Buen momento para llegar si vienes directo al segundo encuentro de la madrugada",
            "02:00 CET (sáb 20:00 ET / 17:00 PT) — Inicio: Washington Commanders at Minnesota Vikings, dentro del horario de apertura del sábado",
            "03:30 — Cierre del sábado",
          ],
          note: "Horarios de la semana 16 de la NFL verificados por Radar el 24 de diciembre de 2026 (nfl.com/schedules), convertidos a hora de Madrid (CET).",
        },
        {
          title: "Cómo encajar la NFL del sábado en una noche por el centro",
          paras: [
            "El sábado 26 de diciembre es una de las tardes-noches más animadas de Navidad en el centro de Madrid. Al estar en Calle de Espoz y Mina 7, a menos de un minuto de Sol, puedes terminar una cena temprana por Huertas, Plaza Mayor o Gran Vía y llegar caminando en pocos minutos antes del inicio a las 22:30.",
            "Los dos partidos se siguen en directo en nuestras pantallas sin prisas entre franjas. Quienes se queden para Commanders–Vikings a las 02:00 cuentan con el tramo completo de la noche del sábado hasta las 03:30.",
          ],
        },
        {
          title: "Cómo llegar y volver tras las 02:00",
          list: [
            "En Metro: estación de Sol (Líneas 1, 2 y 3) — sal hacia Calle de Carretas y gira hacia Calle de Espoz y Mina 7, a menos de un minuto de Sol",
            "En Cercanías: estación de Sol (Líneas C-3 y C-4), con salida directa a la plaza",
            "A pie: a 3–5 minutos desde Plaza Mayor, Calle Arenal, Sevilla o Carrera de San Jerónimo",
            "Vuelta de madrugada tras las 02:00: el Metro cierra a la 01:30; dispones de autobuses nocturnos (búhos) desde Plaza de Cibeles y taxis en Carrera de San Jerónimo y Puerta del Sol",
          ],
        },
        {
          title: "Qué sigue el domingo 27 de diciembre",
          paras: [
            "La semana 16 de la NFL continúa el domingo 27 de diciembre desde la apertura a las 16:00 (abierto hasta las 03:00): primera franja a las 19:00 CET, Tennessee Titans at Las Vegas Raiders (22:05), San Francisco 49ers at Kansas City Chiefs (22:25) y Jacksonville Jaguars at Dallas Cowboys a las 02:20 de la madrugada del lunes.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 en Sol",
      links: [
        { href: "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol", label: "NFL hoy en directo sáb 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-semana-16-fin-de-semana-navidad-sol", label: "Fin de semana post-Navidad NFL (26–28 dic) en Sol" },
        { href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", label: "Horarios NFL domingo 27 dic en hora de Madrid" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid en O'Connell St" },
        { href: "/es/whats-on", label: "Agenda — deporte en directo esta semana" },
      ],
      other: {
        href: "/news/nfl-week-16-saturday-arrival-plan-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol, punto de encuentro para la NFL del sábado 26 de diciembre en Madrid",
    },
  },
};
