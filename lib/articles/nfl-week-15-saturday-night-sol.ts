import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Second article for NFL Week 15 (T-4): the Saturday-night double in Madrid time.
 * Verified on nfl.com https://www.nfl.com/schedules/2026/by-week/week-15 (read 15 Dec 2026 ~10:15 CET,
 * times in US Eastern, EST = UTC-5 → Madrid CET = ET + 6 h):
 *   Seahawks at Eagles, Sat 19 Dec 5:00 PM ET = Sat 23:00 Madrid (Sat open 16:00–03:30 → included).
 *   Bears at Bills, Sat 19 Dec 8:20 PM ET = Sun 20 Dec 02:20 Madrid (Saturday night; close 03:30;
 *   last kick-off Fri–Sat nights 02:30 under isWithinVenueHours / 60-min rule → included).
 * NOT announced as screenings (kick-off less than 60 min before close, repo rule isWithinVenueHours):
 *   TNF 49ers at Chargers Thu 17 8:15 PM ET = Fri 18 02:15 (Thu close 03:00);
 *   SNF Lions at Vikings Sun 20 8:20 PM ET = Mon 21 02:20 (Sun close 03:00);
 *   MNF Patriots at Chiefs Mon 21 8:15 PM ET = Tue 22 02:15 (Mon close 03:00).
 * Sunday 20 Dec games already covered by nfl-week-15-sunday-plan-sol (not repeated).
 * JSON-LD: one Event for Seahawks at Eagles (Lincoln Financial Field, Philadelphia).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 15 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK15_SATURDAY_NIGHT: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-15-saturday-night-double-sol",
    es: "/es/noticias/nfl-semana-15-noche-del-sabado-sol",
  },
  published: "2026-12-15T10:30:00+01:00",
  startDate: "2026-12-19T23:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 15: Seattle Seahawks at Philadelphia Eagles",
  homeTeam: "Philadelphia Eagles",
  awayTeam: "Seattle Seahawks",
  venue: "Lincoln Financial Field",
  venueLocality: "Philadelphia",
  copy: {
    en: {
      title: "NFL Week 15 Saturday night near Sol: Seahawks–Eagles 23:00, Bears–Bills 02:20",
      description:
        "NFL Week 15 in Madrid time on Saturday 19 December 2026: Seahawks at Eagles at 23:00, then Bears at Bills at 02:20. O'Connell St is open until 03:30 on Saturday — a fans' meeting point at Espoz y Mina 7, less than a minute from Sol.",
      eyebrow: "NFL · Week 15 · Saturday 19 December 2026 · 23:00 / 02:20 Madrid",
      h1: "NFL Week 15 on Saturday night: two games in Madrid time, near Sol",
      lead:
        "Week 15 brings the NFL to Saturday night in Madrid. Seahawks at Eagles kicks off at 23:00 Madrid time on Saturday 19 December, and Bears at Bills follows at 02:20 in the early hours of Sunday. On Saturday O'Connell St at Espoz y Mina 7, less than a minute from Sol, is open from 16:00 until 03:30, with the games live on our screens — a fans' meeting point for a late night of football.",
      screeningName: "NFL Week 15 Saturday games live on screen at O'Connell St",
      sections: [
        {
          title: "Saturday 19 December, Madrid time",
          list: [
            "16:00 — we open",
            "23:00 — Seattle Seahawks at Philadelphia Eagles",
            "02:20 (early Sunday) — Chicago Bears at Buffalo Bills",
            "03:30 — we close",
          ],
          note: "Kick-off times from the NFL Week 15 schedule on nfl.com (5:00 PM and 8:20 PM US Eastern), converted to Madrid time (Eastern + 6 hours). Times can move — check again on the day.",
        },
        {
          title: "Seahawks at Eagles, 23:00",
          paras: [
            "The first game of the night starts at a friendly hour for Madrid: 23:00, after dinner. An NFL game usually runs a little over three hours, so it fits comfortably inside our Saturday opening hours.",
          ],
        },
        {
          title: "Bears at Bills, 02:20",
          paras: [
            "The second game kicks off at 02:20 Madrid time, which is still Saturday night for us. We stay open until 03:30, so you can catch kick-off and the start of the game with us before we close.",
          ],
        },
        {
          title: "The other night games of Week 15",
          paras: [
            "Thursday night (49ers at Chargers), Sunday night (Lions at Vikings) and Monday night (Patriots at Chiefs) all start between 02:15 and 02:20 Madrid time, too close to our 03:00 closing on those nights, so they are not on our schedule. The full Sunday 20 December plan — games at 19:00, 22:05 and 22:25 — is in our Sunday guide.",
          ],
        },
        {
          title: "A fans' meeting point for any team",
          paras: [
            "Seahawks, Eagles, Bears or Bills — or just an American in Madrid looking for football on a Saturday night: tell us at the bar which team you follow.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-15-tonight-weekend-plan-sol", label: "NFL Week 15 tonight & tomorrow near Sol (Sat 19 & Sun 20 Dec)" },
        { href: "/news/nfl-week-15-sunday-plan-sol", label: "NFL Week 15: Sunday plan near Sol" },
        { href: "/news/nfl-week-15-late-games-sunday-sol", label: "NFL Week 15 late games 22:05 & 22:25: Cowboys–Rams, Broncos–Raiders, Jets–Cardinals" },
        { href: "/news/nfl-week-15-americans-in-madrid-sol", label: "Americans in Madrid for NFL Week 15: meeting point near Sol" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid, Sat 26 and Sun 27 Dec" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-15-noche-del-sabado-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on an NFL Saturday night in December",
    },
    es: {
      title: "NFL semana 15, sábado noche en Sol: Eagles–Seahawks 23:00, Bills–Bears 02:20",
      description:
        "NFL semana 15 en hora de Madrid el sábado 19 de diciembre de 2026: Eagles–Seahawks a las 23:00 y Bills–Bears a las 02:20. O'Connell St abre el sábado hasta las 03:30: punto de encuentro en Espoz y Mina 7, a menos de un minuto de Sol.",
      eyebrow: "NFL · semana 15 · sábado 19 de diciembre de 2026 · 23:00 / 02:20 Madrid",
      h1: "NFL semana 15 el sábado por la noche: dos partidos en hora de Madrid, junto a Sol",
      lead:
        "La semana 15 trae la NFL al sábado por la noche en Madrid. El Eagles–Seahawks empieza a las 23:00 hora de Madrid el sábado 19 de diciembre, y el Bills–Bears llega a las 02:20, ya de madrugada. El sábado O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, abre de 16:00 a 03:30 con los partidos en directo en nuestras pantallas: punto de encuentro para una noche larga de fútbol americano.",
      screeningName: "Partidos de la NFL del sábado (semana 15) en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Sábado 19 de diciembre, hora de Madrid",
          list: [
            "16:00 — abrimos",
            "23:00 — Philadelphia Eagles–Seattle Seahawks",
            "02:20 (madrugada del domingo) — Buffalo Bills–Chicago Bears",
            "03:30 — cerramos",
          ],
          note: "Horarios del calendario de la semana 15 en nfl.com (5:00 PM y 8:20 PM hora del Este de EE. UU.), pasados a hora de Madrid (+6 horas). Pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Eagles–Seahawks, 23:00",
          paras: [
            "El primer partido de la noche empieza a una hora cómoda para Madrid: las 23:00, después de cenar. Un partido de la NFL suele durar algo más de tres horas, así que entra de sobra en nuestro horario del sábado.",
          ],
        },
        {
          title: "Bills–Bears, 02:20",
          paras: [
            "El segundo partido arranca a las 02:20 hora de Madrid, que para nosotros sigue siendo la noche del sábado. Abrimos hasta las 03:30, así que puedes ver el inicio del partido con nosotros antes del cierre.",
          ],
        },
        {
          title: "Los otros partidos nocturnos de la semana 15",
          paras: [
            "El del jueves por la noche (Chargers–49ers), el del domingo por la noche (Vikings–Lions) y el del lunes por la noche (Chiefs–Patriots) empiezan entre las 02:15 y las 02:20 hora de Madrid, demasiado cerca de nuestro cierre de las 03:00 esas noches, así que no están en nuestra agenda. El plan completo del domingo 20 de diciembre, con partidos a las 19:00, 22:05 y 22:25, está en nuestra guía del domingo.",
          ],
        },
        {
          title: "Punto de encuentro para cualquier equipo",
          paras: [
            "Seahawks, Eagles, Bears o Bills, o simplemente un estadounidense en Madrid con ganas de fútbol americano un sábado por la noche: dinos en la barra de qué equipo eres.",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-15-hoy-y-manana-sol", label: "NFL semana 15 hoy y mañana en Sol (sáb 19 y dom 20 dic)" },
        { href: "/es/noticias/nfl-semana-15-domingo-sol", label: "NFL semana 15: el plan del domingo en Sol" },
        { href: "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol", label: "NFL semana 15, partidos de la noche: Rams–Cowboys, Raiders–Broncos y Cardinals–Jets" },
        { href: "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol", label: "Estadounidenses en Madrid en la NFL semana 15: punto de encuentro en Sol" },
        { href: "/es/nfl-madrid", label: "La NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid, sáb 26 y dom 27 dic" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-15-saturday-night-double-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en un sábado por la noche de NFL en diciembre",
    },
  },
};
