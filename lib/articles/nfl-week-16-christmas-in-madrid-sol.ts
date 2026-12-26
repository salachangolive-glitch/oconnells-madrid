import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * First article for NFL Week 16 (T-9): Americans spending Christmas in Madrid — the Christmas-week NFL plan near Sol.
 * Kick-offs verified on nfl.com https://www.nfl.com/schedules/2026/by-week/week-16 (read 16 Dec 2026 ~10:20 Madrid),
 * US Eastern (EST, UTC−5) + 6 h = Madrid (CET):
 *   Thu 24 8:15 PM ET Texans at Eagles = Fri 25 02:15 → Thursday night (close 03:00, last kick-off 02:00): NOT listed.
 *   Fri 25 1:00 PM ET Packers at Bears = 19:00; 4:30 PM ET Bills at Broncos = 22:30 → mentioned only as the
 *     repo agenda (lib/fixtures.ts, commit 1c194c3) already lists them; no Christmas Day opening hours stated here
 *     (no HOURS_EXCEPTIONS entry for 24/25 Dec; the DG decides the 24/25 Dec hours).
 *   Fri 25 8:15 PM ET Rams at Seahawks = Sat 26 02:15 → night of the 25th, hours not fixed: NOT listed.
 *   Sat 26 4:30 PM ET Bengals at Colts = 22:30; 8:00 PM ET Commanders at Vikings = Sun 27 02:00
 *     (Saturday night, open 16:00–03:30, last kick-off 02:30 → included).
 *   Sun 27 1:00 PM ET = 19:00: Buccaneers at Falcons, Panthers at Steelers, Browns at Ravens, Chargers at Dolphins,
 *     Cardinals at Saints, Patriots at Jets; 4:05 PM ET Titans at Raiders = 22:05; 4:25 PM ET 49ers at Chiefs = 22:25.
 *   Sun 27 8:20 PM ET SNF Jaguars at Cowboys = Mon 28 02:20 (Sunday close 03:00, last kick-off 02:00): NOT listed.
 *   Mon 28 8:15 PM ET MNF Giants at Lions = Tue 29 02:15 (Monday close 03:00): NOT listed.
 * Rule: isWithinVenueHours (lib/fixtures.ts). Hours lib/venue.ts HOURS (Sat 16:00–03:30, Sun 16:00–03:00).
 * JSON-LD: one Event for Bengals at Colts (Lucas Oil Stadium, Indianapolis), Sat 26 Dec 22:30 Madrid.
 * Channel not named. No prices, no reservations wording. O'Connell St only.
 * Published 16 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK16_CHRISTMAS_MADRID: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-christmas-in-madrid-sol",
    es: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol",
  },
  published: "2026-12-16T10:30:00+01:00",
  startDate: "2026-12-26T22:30:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16: Cincinnati Bengals at Indianapolis Colts",
  homeTeam: "Indianapolis Colts",
  awayTeam: "Cincinnati Bengals",
  venue: "Lucas Oil Stadium",
  venueLocality: "Indianapolis",
  copy: {
    en: {
      title: "Christmas in Madrid? NFL Week 16 in Madrid time, Sat 26 and Sun 27 Dec near Sol",
      description:
        "Spending Christmas in Madrid? NFL Week 16 in Madrid time: Bengals at Colts Sat 26 Dec 22:30, Commanders at Vikings 02:00, six games Sun 27 at 19:00, Titans at Raiders 22:05, 49ers at Chiefs 22:25. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol.",
      eyebrow: "NFL · Week 16 · Christmas week 2026 · Madrid time",
      h1: "Christmas away from home: NFL Week 16 near Sol, in Madrid time",
      lead:
        "Spending the holidays in Madrid — visiting family, studying, working or just travelling — and not ready to miss the NFL? Week 16 lands right on Christmas week, and Madrid is six hours ahead of US Eastern time. O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point for Americans and NFL fans in Madrid that week: Saturday 26 December from 16:00 with Bengals at Colts at 22:30, and the full Sunday 27 December slate from 19:00, live on our screens.",
      screeningName: "NFL Week 16 games live on screen at O'Connell St",
      sections: [
        {
          title: "Saturday 26 December, Madrid time",
          list: [
            "16:00 — we open",
            "22:30 — Bengals at Colts",
            "02:00 (early Sunday) — Commanders at Vikings",
            "03:30 — we close",
          ],
          note: "On Saturday we are open until 03:30, so the 02:00 kick-off fits into the night: you see the start of the game with us, the end may come after closing.",
        },
        {
          title: "Sunday 27 December, Madrid time",
          list: [
            "16:00 — we open",
            "19:00 — Buccaneers at Falcons, Panthers at Steelers, Browns at Ravens, Chargers at Dolphins, Cardinals at Saints and Patriots at Jets",
            "22:05 — Titans at Raiders",
            "22:25 — 49ers at Chiefs",
            "03:00 — we close",
          ],
          note: "Kick-off times from the NFL Week 16 schedule on nfl.com (checked 16 December), converted to Madrid time (US Eastern + 6 hours). Times can move — check again on the day. Six games start together at 19:00, so screens are shared: tell us at the bar which team you follow.",
        },
        {
          title: "Christmas Day games",
          paras: [
            "Week 16 also has games on Friday 25 December: Packers at Bears at 19:00 and Bills at Broncos at 22:30 Madrid time. Both are on our What's On agenda; check it again before you come on the day.",
          ],
        },
        {
          title: "Not on our list",
          paras: [
            "Some Week 16 games start too close to our closing time in Madrid, so we do not list them: Texans at Eagles (02:15 early on Friday 25), Rams at Seahawks (02:15 early on Saturday 26), Jaguars at Cowboys (02:20 early on Monday 28) and Giants at Lions (02:15 early on Tuesday 29). We only list a game when it kicks off at least an hour before we close.",
          ],
        },
        {
          title: "A fans' meeting point for Americans in Madrid",
          paras: [
            "Christmas abroad can feel quiet when the games back home are on in the middle of the night. In Madrid the Sunday early window starts at 19:00 and the late games at 22:05 and 22:25 — a normal evening out. Bring the jersey, meet other fans of your team, or just find a room where the NFL is on.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering. Sol station is served by Metro lines 1, 2 and 3 and by Cercanías trains.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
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
        { href: "/news/nfl-week-15-sunday-plan-sol", label: "NFL Week 15: Sunday plan near Sol" },
        { href: "/news/nfl-week-15-saturday-night-double-sol", label: "NFL Week 15 Saturday night: Seahawks–Eagles and Bears–Bills" },
        { href: "/news/nfl-week-16-post-christmas-weekend-sol", label: "NFL Week 16 post-Christmas weekend: Sat 26 & Sun 27 Dec" },
        { href: "/news/nfl-week-17-new-year-sunday-sol", label: "NFL Week 17: New Year's Sunday 3 January near Sol" },
        { href: "/news/christmas-eve-oconnells-sol", label: "Christmas Eve at O'Connell's" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, NFL fans' meeting point during Christmas week in Madrid",
    },
    es: {
      title: "¿Navidad en Madrid? NFL semana 16 en hora de Madrid, sáb 26 y dom 27 dic en Sol",
      description:
        "¿Pasas la Navidad en Madrid? NFL semana 16 en hora de Madrid: Colts–Bengals sáb 26 dic 22:30, Vikings–Commanders 02:00, seis partidos el dom 27 a las 19:00, Raiders–Titans 22:05 y Chiefs–49ers 22:25. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol.",
      eyebrow: "NFL · semana 16 · semana de Navidad 2026 · hora de Madrid",
      h1: "Navidad lejos de casa: la semana 16 de la NFL en Sol, en hora de Madrid",
      lead:
        "¿Pasas las fiestas en Madrid (con familia, de estudios, por trabajo o de viaje) y no quieres perderte la NFL? La semana 16 cae justo en la semana de Navidad, y Madrid va seis horas por delante de la hora del Este de EE. UU. O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro para estadounidenses y aficionados a la NFL en Madrid esa semana: el sábado 26 de diciembre desde las 16:00, con el Colts–Bengals a las 22:30, y el domingo 27 de diciembre con toda la jornada desde las 19:00, en directo en nuestras pantallas.",
      screeningName: "Partidos de la NFL de la semana 16 en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Sábado 26 de diciembre, hora de Madrid",
          list: [
            "16:00 — abrimos",
            "22:30 — Colts–Bengals",
            "02:00 (ya domingo) — Vikings–Commanders",
            "03:30 — cerramos",
          ],
          note: "El sábado abrimos hasta las 03:30, así que el partido de las 02:00 cabe en la noche: con nosotros ves el comienzo; el final puede llegar después del cierre.",
        },
        {
          title: "Domingo 27 de diciembre, hora de Madrid",
          list: [
            "16:00 — abrimos",
            "19:00 — Falcons–Buccaneers, Steelers–Panthers, Ravens–Browns, Dolphins–Chargers, Saints–Cardinals y Jets–Patriots",
            "22:05 — Raiders–Titans",
            "22:25 — Chiefs–49ers",
            "03:00 — cerramos",
          ],
          note: "Horas según el calendario de la semana 16 en nfl.com (consultado el 16 de diciembre), pasadas a hora de Madrid (hora del Este de EE. UU. + 6). Pueden cambiar: compruébalo el mismo día. A las 19:00 empiezan seis partidos a la vez, así que las pantallas se reparten: dinos en la barra de qué equipo eres.",
        },
        {
          title: "Los partidos del día de Navidad",
          paras: [
            "La semana 16 también tiene partidos el viernes 25 de diciembre: Bears–Packers a las 19:00 y Broncos–Bills a las 22:30 hora de Madrid. Los dos están en nuestra agenda; vuelve a consultarla antes de venir ese día.",
          ],
        },
        {
          title: "Lo que no está en nuestra lista",
          paras: [
            "Algunos partidos de la semana 16 empiezan demasiado cerca de nuestra hora de cierre en Madrid y no los anunciamos: Eagles–Texans (02:15 de la madrugada del viernes 25), Seahawks–Rams (02:15 de la madrugada del sábado 26), Cowboys–Jaguars (02:20 de la madrugada del lunes 28) y Lions–Giants (02:15 de la madrugada del martes 29). Solo anunciamos un partido si empieza al menos una hora antes del cierre.",
          ],
        },
        {
          title: "Punto de encuentro para estadounidenses en Madrid",
          paras: [
            "La Navidad fuera de casa se hace larga si los partidos de allí caen de madrugada. En Madrid la primera franja del domingo empieza a las 19:00 y la última a las 22:05 y a las 22:25: una tarde-noche normal. Trae la camiseta, conoce a otros aficionados de tu equipo o simplemente ven a ver la NFL en compañía.",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST. A la estación de Sol llegan las líneas 1, 2 y 3 de Metro y Cercanías.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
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
        { href: "/es/noticias/nfl-semana-15-domingo-sol", label: "NFL semana 15: el plan del domingo en Sol" },
        { href: "/es/noticias/nfl-semana-15-noche-del-sabado-sol", label: "NFL semana 15, sábado noche: Eagles–Seahawks y Bills–Bears" },
        { href: "/es/noticias/nfl-semana-16-finde-tras-navidad-sol", label: "NFL semana 16, fin de semana tras Navidad: sáb 26 y dom 27 dic" },
        { href: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", label: "NFL semana 17: domingo de Año Nuevo 3 de enero en Sol" },
        { href: "/es/noticias/nochebuena-oconnells-sol", label: "Nochebuena en O'Connell's" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-16-christmas-in-madrid-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro de la NFL en la semana de Navidad en Madrid",
    },
  },
};
