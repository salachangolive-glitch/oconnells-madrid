import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Third article for NFL Week 16 (19 Dec 10:00, T-7 for Sat 26 / T-8 for Sun 27):
 * Sunday 27 December 2026 hour-by-hour guide near Puerta del Sol —
 * six 19:00 games, 22:05 Titans at Raiders, 22:25 49ers at Chiefs.
 * Kick-offs verified on nfl.com (by-week/week-16, EST + 6 h = CET):
 *   Sun 27 Dec 19:00: Buccaneers at Falcons, Panthers at Steelers, Browns at Ravens,
 *     Chargers at Dolphins, Cardinals at Saints, Patriots at Jets.
 *   Sun 27 Dec 22:05: Titans at Raiders.
 *   Sun 27 Dec 22:25: San Francisco 49ers at Kansas City Chiefs.
 * Sunday opening hours: 16:00–03:00. No 24/25 Dec hours invented.
 * Excluded (<60 min before close): SNF Jaguars at Cowboys Mon 28 02:20; MNF Giants at Lions Tue 29 02:15.
 * JSON-LD: one Event for San Francisco 49ers at Kansas City Chiefs (GEHA Field at Arrowhead Stadium, Kansas City).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 19 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK16_SUNDAY_27_DEC: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-sunday-27-december-sol",
    es: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol",
  },
  published: "2026-12-19T10:25:00+01:00",
  startDate: "2026-12-27T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16: San Francisco 49ers at Kansas City Chiefs",
  homeTeam: "Kansas City Chiefs",
  awayTeam: "San Francisco 49ers",
  venue: "GEHA Field at Arrowhead Stadium",
  venueLocality: "Kansas City",
  copy: {
    en: {
      title: "NFL Week 16 Sunday 27 Dec near Sol: 19:00 games to 49ers–Chiefs 22:25",
      description:
        "Sunday 27 December 2026 NFL schedule in Madrid time: six games at 19:00, Titans at Raiders (22:05) and 49ers at Chiefs (22:25). Live at O'Connell St, less than a minute from Sol, open 16:00–03:00.",
      eyebrow: "NFL Week 16 · Sunday 27 December 2026 · 19:00–22:25 Madrid",
      h1: "NFL Week 16 on Sunday 27 December near Sol: from 19:00 to 49ers–Chiefs at 22:25",
      lead:
        "Between Christmas and New Year, Sunday 27 December brings a full NFL evening in Madrid: six early games at 19:00, Tennessee Titans at Las Vegas Raiders at 22:05, and San Francisco 49ers at Kansas City Chiefs at 22:25. If you are in Madrid for the holiday week and want one fans' meeting point right in the centre, O'Connell St at Calle de Espoz y Mina 7 — less than a minute from Puerta del Sol — is open from 16:00 until 03:00 with live NFL on our screens.",
      screeningName: "NFL Week 16 Sunday 27 December live on screen at O'Connell St",
      sections: [
        {
          title: "19:00 Madrid — the six-game early window (1:00 PM ET)",
          list: [
            "Tampa Bay Buccaneers at Atlanta Falcons",
            "Carolina Panthers at Pittsburgh Steelers",
            "Cleveland Browns at Baltimore Ravens",
            "Los Angeles Chargers at Miami Dolphins",
            "Arizona Cardinals at New Orleans Saints",
            "New England Patriots at New York Jets",
          ],
          note: "All six games kick off at 19:00 Madrid time. Ask at the bar when you arrive which game is on each screen.",
        },
        {
          title: "22:05 and 22:25 Madrid — the late Sunday window",
          list: [
            "22:05 Madrid (4:05 PM ET) — Tennessee Titans at Las Vegas Raiders",
            "22:25 Madrid (4:25 PM ET) — San Francisco 49ers at Kansas City Chiefs",
          ],
          note: "Kick-offs verified on nfl.com (Week 16 regular season). Sunday hours run until 03:00, giving full coverage through the end of 49ers–Chiefs. Monday 02:20 and Tuesday 02:15 slots fall too close to closing.",
        },
        {
          title: "How to time your Sunday near Puerta del Sol",
          paras: [
            "We open at 16:00 on Sunday, so you can drop in after a walk around the centre and the Christmas lights near Sol well before the 19:00 kick-offs. If you are joining specifically for 49ers at Chiefs, coming in around 21:45 lets you catch the finish of the early slate and settle in before 22:25.",
            "From Puerta del Sol (Metro lines 1, 2 and 3, Cercanías Sol), turn onto Calle de Espoz y Mina and you are at number 7 in less than a minute.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More on NFL Week 16",
      links: [
        { href: "/news/nfl-week-16-sunday-arrival-plan-sol", label: "Sun 27 Dec arrival times & evening plan near Sol (19:00 to 49ers–Chiefs 22:25)" },
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", label: "Christmas night Fri 25 Dec: Bills–Broncos 22:30 & Rams–Seahawks 02:15" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Sun 27 Dec late window: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid" },
        { href: "/news/nfl-week-16-post-christmas-weekend-sol", label: "NFL Week 16 post-Christmas weekend (Sat 26 & Sun 27 Dec)" },
        { href: "/news/nfl-christmas-day-friday-25-december-sol", label: "NFL Christmas Day: Friday 25 December near Sol" },
        { href: "/nfl-madrid", label: "NFL bar Madrid (hub)" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub bar and live sports screens less than a minute from Puerta del Sol",
    },
    es: {
      title: "NFL semana 16 domingo 27 dic en Sol: de las 19:00 a 49ers–Chiefs 22:25",
      description:
        "Horarios NFL del domingo 27 de diciembre de 2026 en hora de Madrid: seis partidos a las 19:00, Titans–Raiders (22:05) y 49ers–Chiefs (22:25). En directo en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL semana 16 · domingo 27 de diciembre de 2026 · 19:00–22:25 Madrid",
      h1: "NFL semana 16 el domingo 27 de diciembre junto a Sol: de las 19:00 a 49ers–Chiefs (22:25)",
      lead:
        "Entre Navidad y Nochevieja, el domingo 27 de diciembre deja una tarde-noche completa de NFL en Madrid: seis partidos a las 19:00, Tennessee Titans en casa de Las Vegas Raiders a las 22:05 y San Francisco 49ers en Kansas City Chiefs a las 22:25. Si estás en Madrid esa semana y buscas un punto de encuentro en el centro, O'Connell St en la calle de Espoz y Mina 7 — a menos de un minuto de la Puerta del Sol — abre de 16:00 a 03:00 con la NFL en directo en nuestras pantallas.",
      screeningName: "NFL semana 16 domingo 27 de diciembre en directo en O'Connell St",
      sections: [
        {
          title: "19:00 Madrid — seis partidos en la primera franja (1:00 PM ET)",
          list: [
            "Tampa Bay Buccaneers at Atlanta Falcons",
            "Carolina Panthers at Pittsburgh Steelers",
            "Cleveland Browns at Baltimore Ravens",
            "Los Angeles Chargers at Miami Dolphins",
            "Arizona Cardinals at New Orleans Saints",
            "New England Patriots at New York Jets",
          ],
          note: "Los seis arrancan a las 19:00 hora de Madrid. Al llegar, pregunta en barra qué encuentro está puesto en cada pantalla.",
        },
        {
          title: "22:05 y 22:25 Madrid — la franja nocturna del domingo",
          list: [
            "22:05 Madrid (4:05 PM ET) — Tennessee Titans at Las Vegas Raiders",
            "22:25 Madrid (4:25 PM ET) — San Francisco 49ers at Kansas City Chiefs",
          ],
          note: "Horarios verificados en nfl.com (semana 16 de temporada regular). El domingo abrimos hasta las 03:00, con margen completo para todo el 49ers–Chiefs. Las madrugadas del lunes 02:20 y martes 02:15 quedan demasiado cerca del cierre.",
        },
        {
          title: "Cómo organizar el domingo junto a la Puerta del Sol",
          paras: [
            "Abrimos a las 16:00 el domingo, así que puedes pasar tras pasear por el centro y las luces navideñas junto a Sol antes de los saques de las 19:00. Si vienes expresamente al 49ers–Chiefs, llegar sobre las 21:45 te permite enganchar el final del primer turno y quedarte ya para las 22:25.",
            "Desde la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías Sol), entras en la calle de Espoz y Mina y estás en el número 7 en menos de un minuto.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16",
      links: [
        { href: "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol", label: "Domingo 27 dic: a qué hora llegar y plan de tarde-noche junto a Sol" },
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", label: "Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid" },
        { href: "/es/noticias/nfl-semana-16-finde-tras-navidad-sol", label: "Fin de semana tras Navidad (sáb 26 y dom 27 dic)" },
        { href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol", label: "NFL día de Navidad: viernes 25 de diciembre en Sol" },
        { href: "/es/nfl-madrid", label: "Bar NFL Madrid (guía)" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: {
        href: "/news/nfl-week-16-sunday-27-december-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Barra y pantallas de deportes en directo de O'Connell St a menos de un minuto de la Puerta del Sol",
    },
  },
};
