import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fifth article for NFL Week 16 (T-5): Saturday night doubleheader near Sol (Sat 26 Dec 2026).
 * Kick-offs verified via Radar 21 Dec 2026 & nfl.com/schedules/2026/by-week/week-16, US Eastern (EST, UTC-5) + 6 h = Madrid (CET):
 *   Sat 26 Dec 2026 4:30 PM ET = 22:30 Madrid: Cincinnati Bengals at Indianapolis Colts (Lucas Oil Stadium, Indianapolis).
 *   Sat 26 Dec 2026 8:00 PM ET = Sun 27 Dec 02:00 Madrid: Washington Commanders at Minnesota Vikings (U.S. Bank Stadium).
 * Saturday opening hours at O'Connell St: 16:00-03:30 (lib/venue.ts HOURS).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 21 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK16_SATURDAY_NIGHT: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-saturday-night-sol",
    es: "/es/noticias/nfl-semana-16-sabado-noche-sol",
  },
  published: "2026-12-21T10:25:00+01:00",
  startDate: "2026-12-26T22:30:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16: Cincinnati Bengals at Indianapolis Colts",
  homeTeam: "Indianapolis Colts",
  awayTeam: "Cincinnati Bengals",
  venue: "Lucas Oil Stadium",
  venueLocality: "Indianapolis",
  copy: {
    en: {
      title: "NFL Week 16 Saturday night near Sol: Bengals–Colts 22:30 & Commanders–Vikings 02:00",
      description:
        "NFL Week 16 Saturday 26 December 2026 in Madrid time: Bengals at Colts at 22:30 and Commanders at Vikings at 02:00. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol, open until 03:30.",
      eyebrow: "NFL · Week 16 · Saturday 26 December 2026 · 22:30 & 02:00 Madrid",
      h1: "NFL Week 16 Saturday night near Sol: Bengals at Colts (22:30) and Commanders at Vikings (02:00)",
      lead:
        "Boxing Day evening in Madrid rolls straight into an NFL Week 16 Saturday doubleheader. Cincinnati Bengals at Indianapolis Colts kicks off at 22:30 Madrid time, followed by Washington Commanders at Minnesota Vikings at 02:00 in the early hours of Sunday. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point open on Saturday from 16:00 until 03:30, with both games live on our screens.",
      screeningName: "NFL Week 16 Saturday night doubleheader live on screen at O'Connell St",
      sections: [
        {
          title: "Saturday 26 December 2026 — US times converted to Madrid (CET)",
          list: [
            "16:00 — O'Connell St opens near Puerta del Sol",
            "22:30 Madrid (4:30 PM ET / 1:30 PM PT) — Cincinnati Bengals at Indianapolis Colts",
            "02:00 Madrid, early Sunday (8:00 PM ET / 5:00 PM PT) — Washington Commanders at Minnesota Vikings",
            "03:30 — Saturday night closing time",
          ],
          note: "Confirmed kick-off times from the NFL Week 16 schedule on nfl.com, converted from US Eastern (EST) to Madrid time (+6 hours).",
        },
        {
          title: "From afternoon football in Sol into late-night NFL",
          paras: [
            "Because Saturday 26 December is also Boxing Day across English football, the pub is lively from 16:00 right through the evening. Arriving before 22:00 lets your group settle in ahead of Bengals at Colts at 22:30 without rushing across the city.",
            "With Saturday closing at 03:30, you can stay right through the 02:00 kick-off of Commanders at Vikings instead of heading home at halftime.",
          ],
        },
        {
          title: "Visiting Madrid for Christmas weekend?",
          paras: [
            "If you are travelling from the United States or elsewhere in Europe over Christmas, Espoz y Mina 7 is less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol). And on Sunday 27 December we open again at 16:00 for six 19:00 games, Titans at Raiders (22:05) and 49ers at Chiefs (22:25).",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      links: [
        { href: "/news/nfl-week-16-saturday-tonight-live-sol", label: "NFL live tonight Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", label: "Christmas night Fri 25 Dec: Bills–Broncos 22:30 & Rams–Seahawks 02:15" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Sun 27 Dec late window: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/news/nfl-week-16-sunday-27-december-sol", label: "Sunday 27 Dec: 19:00 games to 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-post-christmas-weekend-sol", label: "Post-Christmas NFL weekend: Sat 26 & Sun 27 Dec" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "Christmas in Madrid: NFL Week 16 near Sol" },
        { href: "/nfl-madrid", label: "NFL in Madrid hub" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-16-sabado-noche-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol for Saturday night NFL Week 16 in Madrid",
    },
    es: {
      title: "NFL semana 16 sábado noche en Sol: Bengals–Colts 22:30 y Commanders–Vikings 02:00",
      description:
        "NFL semana 16 el sábado 26 de diciembre de 2026 en hora de Madrid: Bengals–Colts a las 22:30 y Commanders–Vikings a las 02:00. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol, abierto hasta las 03:30.",
      eyebrow: "NFL · Semana 16 · Sábado 26 de diciembre de 2026 · 22:30 y 02:00 Madrid",
      h1: "NFL semana 16 el sábado noche junto a Sol: Bengals–Colts (22:30) y Commanders–Vikings (02:00)",
      lead:
        "La tarde de Boxing Day en Madrid enlaza directamente con una doble sesión de la semana 16 de la NFL. El sábado 26 de diciembre arrancan Bengals en Colts a las 22:30 (hora de Madrid) y, ya en la madrugada del domingo, Commanders en Vikings a las 02:00. O'Connell St, en Espoz y Mina 7 y a menos de un minuto de Sol, es punto de encuentro abierto el sábado de 16:00 a 03:30 con ambos partidos en directo en nuestras pantallas.",
      screeningName: "Doble sesión de sábado noche de la NFL semana 16 en directo en O'Connell St",
      sections: [
        {
          title: "Sábado 26 de diciembre de 2026 — horarios de EE. UU. en hora de Madrid",
          list: [
            "16:00 — apertura de O'Connell St junto a la Puerta del Sol",
            "22:30 Madrid (4:30 PM ET / 1:30 PM PT) — Cincinnati Bengals en Indianapolis Colts",
            "02:00 Madrid, madrugada del domingo (8:00 PM ET / 5:00 PM PT) — Washington Commanders en Minnesota Vikings",
            "03:30 — hora de cierre del sábado noche",
          ],
          note: "Horarios confirmados del calendario de la semana 16 en nfl.com, convertidos de hora del Este (EST) a hora de Madrid (+6 horas).",
        },
        {
          title: "De la tarde de fútbol en Sol a la madrugada de NFL",
          paras: [
            "Al coincidir el sábado 26 de diciembre con la jornada de Boxing Day, el ambiente deportivo empieza desde las 16:00. Llegar antes de las 22:00 permite instalarte con tu grupo antes del inicio del Bengals–Colts a las 22:30 sin prisas.",
            "Con cierre los sábados a las 03:30, puedes seguir el inicio del Commanders–Vikings a las 02:00 con tranquilidad en pleno centro de Madrid.",
          ],
        },
        {
          title: "¿De viaje en Madrid el fin de semana de Navidad?",
          paras: [
            "Si estás de paso por Madrid estas fiestas, estamos en Espoz y Mina 7, a menos de un minuto a pie de la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías Sol). Y el domingo 27 de diciembre abrimos de nuevo a las 16:00 para seis partidos a las 19:00, Titans–Raiders (22:05) y 49ers–Chiefs (22:25).",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 en Sol",
      links: [
        { href: "/es/noticias/nfl-semana-16-sabado-hoy-directo-sol", label: "NFL hoy en directo sáb 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", label: "Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", label: "Domingo 27 dic: de las 19:00 a 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-finde-tras-navidad-sol", label: "Fin de semana tras Navidad: sáb 26 y dom 27 dic" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "Navidad en Madrid: NFL semana 16 en Sol" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: {
        href: "/news/nfl-week-16-saturday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol para el sábado noche de la NFL semana 16",
    },
  },
};
