import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Sixth angle for NFL Week 14 Sunday (T-1): Americans in Madrid — students, expats and visitors —
 * every Sunday game converted from US time to Madrid time, and a place to watch with other fans.
 * Verified 2026-12-12 ~10:20 Madrid on nfl.com/schedules/2026/by-week/week-14:
 *  1:00 PM ET (19:00 Madrid): Buccaneers at Ravens, Saints at Panthers, Falcons at Browns, Titans at Lions,
 *  Bears at Dolphins, Broncos at Jets, Colts at Eagles, Texans at Commanders, Chiefs at Bengals.
 *  4:05 PM ET (22:05): Chargers at Raiders. 4:25 PM ET (22:25): Giants at Seahawks, Rams at 49ers.
 *  SNF Bills at Packers 8:20 PM ET = 02:20 Mon Madrid — mentioned only as outside our evening (Sunday close 03:00),
 *  not announced as a screening. Sunday hours 16:00–03:00 (HOURS.sun). Channel not named. No reservations wording.
 * Published 12 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK14_AMERICANS_IN_MADRID: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-14-americans-in-madrid-sunday-sol",
    es: "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol",
  },
  published: "2026-12-12T10:30:00+01:00",
  startDate: "2026-12-13T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 14: Kansas City Chiefs at Cincinnati Bengals",
  homeTeam: "Cincinnati Bengals",
  awayTeam: "Kansas City Chiefs",
  venue: "Paycor Stadium",
  venueLocality: "Cincinnati",
  copy: {
    en: {
      title: "American in Madrid? NFL Week 14 tomorrow, Sun 13 Dec, near Sol",
      description:
        "Studying, working or visiting Madrid from the US? NFL Week 14 is tomorrow, Sunday 13 December 2026: games at 19:00, 22:05 and 22:25 Madrid time. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Open 16:00–03:00.",
      eyebrow: "NFL Week 14 · Tomorrow, Sunday 13 December 2026 · Madrid time",
      h1: "Americans in Madrid: your NFL Sunday tomorrow, in Madrid time, near Sol",
      lead:
        "Study-abroad semester, a job in Madrid or a December trip — Sunday still means football. NFL Week 14 is tomorrow, and the time difference works in your favour: the 1:00 PM Eastern games start at 19:00 here, the late window at 22:05 and 22:25. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point with the games live on our screens. We open at 16:00.",
      screeningName: "NFL Week 14 Sunday games live on screen at O'Connell St",
      sections: [
        {
          title: "Your clock vs Madrid's clock",
          list: [
            "1:00 PM Eastern (10:00 AM Pacific) = 19:00 in Madrid",
            "4:05 PM Eastern (1:05 PM Pacific) = 22:05 in Madrid",
            "4:25 PM Eastern (1:25 PM Pacific) = 22:25 in Madrid",
          ],
          note: "Madrid is six hours ahead of the US East Coast and nine ahead of the West Coast. Kick-offs as listed on nfl.com (Week 14 schedule), checked this morning.",
        },
        {
          title: "19:00 — the early games",
          list: [
            "Buccaneers at Ravens",
            "Saints at Panthers",
            "Falcons at Browns",
            "Titans at Lions",
            "Bears at Dolphins",
            "Broncos at Jets",
            "Colts at Eagles",
            "Texans at Commanders",
            "Chiefs at Bengals",
          ],
        },
        {
          title: "22:05 and 22:25 — the late games",
          list: [
            "22:05 — Chargers at Raiders",
            "22:25 — Giants at Seahawks",
            "22:25 — Rams at 49ers",
          ],
          note: "Sunday Night Football (Bills at Packers) starts at 02:20 Madrid time on Monday. We close at 03:00 on Sunday, so plan your night around the 19:00 and late windows.",
        },
        {
          title: "Find other fans",
          paras: [
            "Wear your jersey and tell us at the bar which game you are here for — we will point you to the right screen. Nine games start together at 19:00, so the screens are shared between several fan groups; if your group is meeting up, arrive a little before kick-off.",
            "Bringing Spanish friends who have never watched the NFL? Our newcomer's guide explains the basics in a few minutes.",
          ],
        },
        {
          title: "Getting here and getting home",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) comes out onto Puerta del Sol. Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "Staying for the late games? Check the last Metro for your line before the fourth quarter.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14: Sunday plan near Sol" },
        { href: "/news/chiefs-bengals-fans-meeting-point-sol", label: "Chiefs and Bengals fans: Sunday meeting point" },
        { href: "/news/eagles-colts-fans-meeting-point-sol", label: "Colts at Eagles: fans' meeting point" },
        { href: "/news/nfl-week-14-late-games-sunday-sol", label: "Late games 22:05 and 22:25: fans' meeting point" },
        { href: "/news/nfl-week-14-first-nfl-sunday-guide-sol", label: "Your first NFL Sunday: newcomer's guide" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, fans' meeting point for Americans in Madrid on an NFL Sunday",
    },
    es: {
      title: "¿Estadounidense en Madrid? NFL semana 14 mañana, dom 13 dic, en Sol",
      description:
        "¿Estudias, trabajas o estás de visita en Madrid y eres de EE. UU.? La semana 14 de la NFL es mañana, domingo 13 de diciembre de 2026: partidos a las 19:00, 22:05 y 22:25 hora de Madrid. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Abierto de 16:00 a 03:00.",
      eyebrow: "NFL semana 14 · Mañana, domingo 13 de diciembre de 2026 · hora de Madrid",
      h1: "Estadounidenses en Madrid: vuestro domingo de NFL mañana, en hora de Madrid, junto a Sol",
      lead:
        "Semestre de intercambio, trabajo en Madrid o viaje de diciembre: el domingo sigue siendo día de NFL. La semana 14 es mañana y la diferencia horaria juega a favor: los partidos de las 13:00 de la Costa Este empiezan aquí a las 19:00, y la franja de la tarde a las 22:05 y 22:25. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro con los partidos en directo en nuestras pantallas. Abrimos a las 16:00.",
      screeningName: "Partidos de la semana 14 de la NFL en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Tu hora y la hora de Madrid",
          list: [
            "13:00 hora del Este (10:00 del Pacífico) = 19:00 en Madrid",
            "16:05 hora del Este (13:05 del Pacífico) = 22:05 en Madrid",
            "16:25 hora del Este (13:25 del Pacífico) = 22:25 en Madrid",
          ],
          note: "Madrid va seis horas por delante de la Costa Este de EE. UU. y nueve por delante de la Costa Oeste. Horarios según nfl.com (calendario de la semana 14), comprobados esta mañana.",
        },
        {
          title: "19:00 — la primera franja",
          list: [
            "Ravens–Buccaneers",
            "Panthers–Saints",
            "Browns–Falcons",
            "Lions–Titans",
            "Dolphins–Bears",
            "Jets–Broncos",
            "Eagles–Colts",
            "Commanders–Texans",
            "Bengals–Chiefs",
          ],
          note: "Equipo local primero.",
        },
        {
          title: "22:05 y 22:25 — los partidos de la noche",
          list: [
            "22:05 — Raiders–Chargers",
            "22:25 — Seahawks–Giants",
            "22:25 — 49ers–Rams",
          ],
          note: "El Sunday Night Football (Packers–Bills) empieza a las 02:20 hora de Madrid, ya en la madrugada del lunes. El domingo cerramos a las 03:00, así que organiza la noche con la franja de las 19:00 y la de la noche.",
        },
        {
          title: "Con otros aficionados",
          paras: [
            "Ven con tu camiseta y dinos en la barra qué partido vienes a ver: te indicamos la pantalla. A las 19:00 empiezan nueve partidos a la vez y las pantallas se reparten entre varias aficiones; si quedas con tu grupo, llegad un poco antes del inicio.",
            "¿Traes amigos españoles que nunca han visto la NFL? Nuestra guía para recién llegados explica lo básico en pocos minutos.",
          ],
        },
        {
          title: "Cómo llegar y cómo volver",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) sale a la Puerta del Sol. La calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "¿Te quedas a los partidos de la noche? Comprueba el último Metro de tu línea antes del último cuarto.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-14-domingo-sol", label: "NFL semana 14: el plan del domingo en Sol" },
        { href: "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol", label: "Afición de Chiefs y Bengals: punto de encuentro" },
        { href: "/es/noticias/aficion-eagles-colts-punto-encuentro-sol", label: "Afición de Eagles y Colts: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol", label: "Partidos de la noche 22:05 y 22:25: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol", label: "Tu primer domingo de NFL: guía para recién llegados" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-14-americans-in-madrid-sunday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro de estadounidenses en Madrid en un domingo de NFL",
    },
  },
};
