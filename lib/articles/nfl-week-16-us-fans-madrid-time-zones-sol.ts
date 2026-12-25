import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Sixth article for NFL Week 16 (T-4 for Sat 26 / T-5 for Sun 27): US-to-Madrid time zone guide
 * for visiting American fans, focused on the late Saturday, Sunday and early Monday kick-offs.
 * Kick-offs verified via Radar 22 Dec 2026 (nfl.com/schedules REG16), US Eastern (EST, UTC-5) + 6 h = Madrid (CET), Pacific + 9 h:
 *   Sat 26 Dec 22:30 Madrid: Bengals at Colts. Sun 27 Dec 02:00: Commanders at Vikings.
 *   Sun 27 Dec 19:00: six early games. 22:05: Titans at Raiders. 22:25: 49ers at Chiefs.
 *   Mon 28 Dec 02:20: Jaguars at Cowboys (Sunday night in US time).
 * Opening hours (lib/venue.ts HOURS): Sat 16:00-03:30, Sun 16:00-03:00. No 24/25 Dec hours invented.
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 22 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK16_US_TIME_ZONES: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-us-fans-madrid-time-zones-sol",
    es: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol",
  },
  published: "2026-12-22T10:25:00+01:00",
  startDate: "2026-12-27T22:25:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16: San Francisco 49ers at Kansas City Chiefs",
  homeTeam: "Kansas City Chiefs",
  awayTeam: "San Francisco 49ers",
  venue: "GEHA Field at Arrowhead Stadium",
  venueLocality: "Kansas City",
  copy: {
    en: {
      title: "NFL Week 16 for US fans in Madrid: ET/PT to Madrid time near Sol",
      description:
        "Spending Christmas week in Madrid? NFL Week 16 kick-offs converted from ET and PT to Madrid time: Sat 22:30, Sun 02:00, 19:00, 22:05, 22:25 and Mon 02:20. Fans' meeting point at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL · Week 16 · 26–28 December 2026 · US time to Madrid time",
      h1: "NFL Week 16 for American fans in Madrid: your ET/PT to Madrid kick-off guide near Sol",
      lead:
        "Madrid runs six hours ahead of US Eastern time and nine hours ahead of Pacific time, so the NFL Week 16 games you would normally watch in the afternoon at home land in the evening and late night here. If you are visiting Madrid over Christmas week, O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point open on Saturday from 16:00 to 03:30 and on Sunday from 16:00 to 03:00, with the games live on our screens.",
      screeningName: "NFL Week 16 live on screen for visiting American fans at O'Connell St",
      sections: [
        {
          title: "Quick rule: Eastern + 6 hours, Pacific + 9 hours",
          paras: [
            "From late October to late March, Madrid is on Central European Time (CET, UTC+1). US Eastern Standard Time is UTC-5 and Pacific Standard Time is UTC-8. Add six hours to an Eastern kick-off, or nine hours to a Pacific one, and you have Madrid time.",
          ],
        },
        {
          title: "Week 16 late kick-offs in Madrid time",
          list: [
            "Sat 26 Dec, 22:30 Madrid (4:30 PM ET / 1:30 PM PT) — Cincinnati Bengals at Indianapolis Colts",
            "Sun 27 Dec, 02:00 Madrid (Sat 8:00 PM ET / 5:00 PM PT) — Washington Commanders at Minnesota Vikings",
            "Sun 27 Dec, 19:00 Madrid (1:00 PM ET / 10:00 AM PT) — six early games",
            "Sun 27 Dec, 22:05 Madrid (4:05 PM ET / 1:05 PM PT) — Tennessee Titans at Las Vegas Raiders",
            "Sun 27 Dec, 22:25 Madrid (4:25 PM ET / 1:25 PM PT) — San Francisco 49ers at Kansas City Chiefs",
            "Mon 28 Dec, 02:20 Madrid (Sun 8:20 PM ET / 5:20 PM PT) — Jacksonville Jaguars at Dallas Cowboys",
          ],
          note: "Confirmed kick-off times from the NFL Week 16 schedule on nfl.com, converted to Madrid time.",
        },
        {
          title: "Saturday night: Bengals–Colts and Commanders–Vikings",
          paras: [
            "Bengals at Colts starts at 22:30 on Saturday, and Commanders at Vikings follows at 02:00. With Saturday closing at 03:30, you can catch the full first game and the opening stretch of the second without leaving the centre of Madrid.",
          ],
        },
        {
          title: "Sunday 27 December: from 19:00 to the late window",
          paras: [
            "We open at 16:00 on Sunday. The six early games start at 19:00, then Titans at Raiders at 22:05 and 49ers at Chiefs at 22:25. Sunday closing is 03:00, which leaves time for the late window to finish.",
            "Jaguars at Cowboys kicks off at 02:20 Madrid time, already early Monday here. That is only 40 minutes before Sunday closing at 03:00, so plan to see just the opening part of that game with us.",
          ],
        },
        {
          title: "Getting here from your hotel",
          paras: [
            "Espoz y Mina 7 is less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol), so it is easy to reach from most central hotels and late-night taxis pass right by.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      links: [
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", label: "Christmas night Fri 25 Dec: Bills–Broncos 22:30 & Rams–Seahawks 02:15" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Sun 27 Dec late window: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-sunday-27-december-sol", label: "Sunday 27 Dec: 19:00 games to 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-post-christmas-weekend-sol", label: "Post-Christmas NFL weekend: Sat 26 & Sun 27 Dec" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "Christmas in Madrid: NFL Week 16 near Sol" },
        { href: "/nfl-madrid", label: "NFL in Madrid hub" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Leer en español", lang: "es" },
      alt: "O'Connell St Irish pub near Puerta del Sol for NFL Week 16 with visiting American fans in Madrid",
    },
    es: {
      title: "NFL semana 16 para aficionados de EE. UU. en Madrid: horarios ET/PT en Sol",
      description:
        "¿Pasas la semana de Navidad en Madrid? Horarios de la NFL semana 16 de ET y PT a hora de Madrid: sáb 22:30, dom 02:00, 19:00, 22:05, 22:25 y lun 02:20. Punto de encuentro en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 16 · 26–28 de diciembre de 2026 · de hora de EE. UU. a hora de Madrid",
      h1: "NFL semana 16 para aficionados estadounidenses en Madrid: guía de horarios ET/PT junto a Sol",
      lead:
        "Madrid va seis horas por delante de la hora del Este de EE. UU. y nueve por delante de la del Pacífico, así que los partidos de la semana 16 de la NFL que en casa se ven por la tarde aquí caen por la tarde-noche y la madrugada. Si visitas Madrid en la semana de Navidad, O'Connell St, en Espoz y Mina 7 y a menos de un minuto de Sol, es punto de encuentro abierto el sábado de 16:00 a 03:30 y el domingo de 16:00 a 03:00, con los partidos en directo en nuestras pantallas.",
      screeningName: "NFL semana 16 en directo para aficionados estadounidenses en O'Connell St",
      sections: [
        {
          title: "Regla rápida: Este + 6 horas, Pacífico + 9 horas",
          paras: [
            "De finales de octubre a finales de marzo, Madrid está en hora central europea (CET, UTC+1). La hora estándar del Este de EE. UU. es UTC-5 y la del Pacífico, UTC-8. Suma seis horas a un horario del Este, o nueve a uno del Pacífico, y tendrás la hora de Madrid.",
          ],
        },
        {
          title: "Horarios nocturnos de la semana 16 en hora de Madrid",
          list: [
            "Sáb 26 dic, 22:30 Madrid (4:30 PM ET / 1:30 PM PT) — Cincinnati Bengals en Indianapolis Colts",
            "Dom 27 dic, 02:00 Madrid (sáb 8:00 PM ET / 5:00 PM PT) — Washington Commanders en Minnesota Vikings",
            "Dom 27 dic, 19:00 Madrid (1:00 PM ET / 10:00 AM PT) — seis partidos de la primera franja",
            "Dom 27 dic, 22:05 Madrid (4:05 PM ET / 1:05 PM PT) — Tennessee Titans en Las Vegas Raiders",
            "Dom 27 dic, 22:25 Madrid (4:25 PM ET / 1:25 PM PT) — San Francisco 49ers en Kansas City Chiefs",
            "Lun 28 dic, 02:20 Madrid (dom 8:20 PM ET / 5:20 PM PT) — Jacksonville Jaguars en Dallas Cowboys",
          ],
          note: "Horarios confirmados del calendario de la semana 16 en nfl.com, convertidos a hora de Madrid.",
        },
        {
          title: "Sábado noche: Bengals–Colts y Commanders–Vikings",
          paras: [
            "El Bengals–Colts empieza a las 22:30 del sábado y el Commanders–Vikings sigue a las 02:00. Con cierre el sábado a las 03:30, puedes ver entero el primero y el arranque del segundo sin salir del centro de Madrid.",
          ],
        },
        {
          title: "Domingo 27 de diciembre: de las 19:00 a la franja nocturna",
          paras: [
            "El domingo abrimos a las 16:00. Los seis partidos de la primera franja empiezan a las 19:00, y después llegan Titans–Raiders a las 22:05 y 49ers–Chiefs a las 22:25. El cierre del domingo es a las 03:00, con margen para terminar la franja nocturna.",
            "El Jaguars–Cowboys arranca a las 02:20 hora de Madrid, ya de madrugada del lunes. Quedan solo 40 minutos hasta el cierre del domingo a las 03:00, así que con nosotros verás solo el inicio de ese partido.",
          ],
        },
        {
          title: "Cómo llegar desde tu hotel",
          paras: [
            "Espoz y Mina 7 está a menos de un minuto a pie de la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías Sol), fácil de alcanzar desde la mayoría de hoteles del centro y con taxis de madrugada pasando por la puerta.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 en Sol",
      links: [
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", label: "Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", label: "Domingo 27 dic: de las 19:00 a 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-finde-tras-navidad-sol", label: "Fin de semana tras Navidad: sáb 26 y dom 27 dic" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "Navidad en Madrid: NFL semana 16 en Sol" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "Read in English", lang: "en" },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol para la NFL semana 16 con aficionados estadounidenses en Madrid",
    },
  },
};
