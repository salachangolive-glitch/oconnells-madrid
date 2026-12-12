import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * NFL Week 14 Sunday plan — Sun 13 Dec 2026, Madrid time.
 * Verified 2026-12-08 ~10:15 Madrid on https://www.nfl.com/schedules/2026/by-week/week-14
 * (dateTime values): 18:00Z ×9 (1:00 PM ET) = 19:00 Madrid incl. Chiefs at Bengals;
 * 21:05Z Chargers at Raiders = 22:05; 21:25Z Giants at Seahawks + Rams at 49ers = 22:25;
 * SNF Bills at Packers 2026-12-14T01:20Z = 02:20 Mon (inside Sun hours, not promised in full).
 * Sunday hours 16:00–03:00 (lib/venue.ts HOURS.sun). Channel not named. No other bars.
 * JSON-LD: one Event for the 19:00 window (Chiefs at Bengals, Paycor Stadium).
 */
export const NFL_WEEK14_SUNDAY: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-14-sunday-plan-sol",
    es: "/es/noticias/nfl-semana-14-domingo-sol",
  },
  published: "2026-12-08T10:00:00+01:00",
  startDate: "2026-12-13T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 14: Kansas City Chiefs at Cincinnati Bengals",
  homeTeam: "Cincinnati Bengals",
  awayTeam: "Kansas City Chiefs",
  venue: "Paycor Stadium",
  venueLocality: "Cincinnati",
  meetingFold: {
    en: {
      address: ADDRESS.full,
      mapsLabel: "Open directions (Google Maps)",
      fcfs: "No reservations — first come, first served.",
      solProximity: "Less than a minute on foot from Puerta del Sol.",
      mapsUrl: GBP_MAPS_CID_URL,
    },
    es: {
      address: ADDRESS.full,
      mapsLabel: "Cómo llegar",
      fcfs: "Por orden de llegada. Sin reservas.",
      solProximity: "A menos de un minuto de Sol (Puerta del Sol).",
      mapsUrl: GBP_MAPS_CID_URL,
    },
  },
  copy: {
    en: {
      title: "NFL Week 14, Sun 13 Dec: 19:00, 22:05 and 22:25 near Sol",
      description:
        "NFL Week 14 on Sunday 13 December 2026, Madrid time: 19:00 window incl. Bengals v Chiefs, 22:05 Raiders v Chargers, 22:25 Seahawks v Giants and 49ers v Rams. Live on our screens at O'Connell St, by Sol.",
      eyebrow: "NFL · Week 14 · Sunday 13 December 2026 · Madrid time",
      h1: "NFL Week 14 Sunday near Sol: your evening plan, kick-off by kick-off",
      lead:
        "Week 14 lands on Sunday 13 December with three kick-off windows that all fit a Madrid evening: 19:00, 22:05 and 22:25. O'Connell St, an Irish pub at Espoz y Mina 7 less than a minute from Sol, opens at 16:00 on Sunday and closes at 03:00 — a fans' meeting point for the whole NFL Sunday, live on our screens.",
      screeningName: "NFL Week 14 Sunday live on screen at O'Connell St",
      sections: [
        {
          title: "Sunday 13 December, Madrid time",
          list: [
            "16:00 — we open. Time to get settled before the first window.",
            "19:00 — early games: Buccaneers at Ravens, Saints at Panthers, Falcons at Browns, Titans at Lions, Bears at Dolphins, Broncos at Jets, Colts at Eagles, Texans at Commanders and Chiefs at Bengals",
            "22:05 — Chargers at Raiders",
            "22:25 — Giants at Seahawks and Rams at 49ers",
            "03:00 — we close",
          ],
          note: "Kick-off times from the NFL Week 14 schedule on nfl.com, converted to Madrid time (US Eastern + 6 hours). Times can move — check again on the day.",
        },
        {
          title: "Which game is on which screen",
          paras: [
            "Nine games start together at 19:00, so screens are shared. Chiefs at Bengals is one of them; tell us at the bar which team you follow and ask which game is on each screen.",
            "The late window is easier to follow: Chargers at Raiders from 22:05, then Giants at Seahawks and Rams at 49ers from 22:25. Those games usually finish before our 03:00 close.",
          ],
        },
        {
          title: "Sunday Night Football",
          paras: [
            "Bills at Packers kicks off at 02:20 on Monday morning Madrid time. We close at 03:00 on Sunday nights, so this is not a full-game plan here — the first part only, if you are still with us.",
          ],
        },
        {
          title: "Plan the evening",
          paras: [
            "Arrive any time from 16:00. A group of friends wanting to sit together for the 19:00 games should arrive a little early: there are no reservations, first come, first served.",
            "More NFL notes are on our NFL in Madrid page.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol", label: "Afición de Chiefs y Bengals: punto de encuentro" },
        { href: "/news/chiefs-bengals-fans-meeting-point-sol", label: "Chiefs and Bengals fans: Sunday meeting point" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-14-late-games-sunday-sol", label: "Late games 22:05 and 22:25: fans' meeting point" },
        { href: "/news/nfl-week-14-first-nfl-sunday-guide-sol", label: "Your first NFL Sunday: newcomer's guide" },
        { href: "/news/eagles-colts-fans-meeting-point-sol", label: "Colts at Eagles: fans' meeting point" },
        { href: "/news/nfl-week-14-americans-in-madrid-sunday-sol", label: "Americans in Madrid: NFL Sunday in Madrid time" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-14-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Sports screens inside O'Connell St Irish pub near Puerta del Sol on an NFL Sunday",
    },
    es: {
      title: "NFL semana 14, dom 13 dic: 19:00, 22:05 y 22:25 junto a Sol",
      description:
        "NFL semana 14, domingo 13 de diciembre de 2026, hora de Madrid: franja de las 19:00 con Bengals–Chiefs, 22:05 Raiders–Chargers y 22:25 Seahawks–Giants y 49ers–Rams. En directo en nuestras pantallas en O'Connell St.",
      eyebrow: "NFL · semana 14 · domingo 13 de diciembre de 2026 · hora de Madrid",
      h1: "NFL semana 14 junto a Sol: el plan del domingo, partido a partido",
      lead:
        "La semana 14 llega el domingo 13 de diciembre con tres franjas que encajan en una tarde-noche en Madrid: 19:00, 22:05 y 22:25. O'Connell St, pub irlandés en Espoz y Mina 7 a menos de un minuto de Sol, abre el domingo a las 16:00 y cierra a las 03:00: punto de encuentro para todo el domingo de NFL, en directo en nuestras pantallas.",
      screeningName: "NFL semana 14 en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Domingo 13 de diciembre, hora de Madrid",
          list: [
            "16:00 — abrimos. Tiempo para acomodarse antes de la primera franja.",
            "19:00 — primera franja: Ravens–Buccaneers, Panthers–Saints, Browns–Falcons, Lions–Titans, Dolphins–Bears, Jets–Broncos, Eagles–Colts, Commanders–Texans y Bengals–Chiefs",
            "22:05 — Raiders–Chargers",
            "22:25 — Seahawks–Giants y 49ers–Rams",
            "03:00 — cerramos",
          ],
          note: "Horas según el calendario de la semana 14 en nfl.com, pasadas a hora de Madrid (hora del Este de EE. UU. + 6). Pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Qué partido va en cada pantalla",
          paras: [
            "A las 19:00 empiezan nueve partidos a la vez, así que las pantallas se reparten. Bengals–Chiefs es uno de ellos; dinos en barra de qué equipo eres y pregunta qué partido va en cada pantalla.",
            "La franja tardía es más fácil de seguir: Raiders–Chargers desde las 22:05 y después Seahawks–Giants y 49ers–Rams desde las 22:25. Esos partidos suelen terminar antes de nuestro cierre a las 03:00.",
          ],
        },
        {
          title: "Sunday Night Football",
          paras: [
            "Packers–Bills empieza a las 02:20 de la madrugada del lunes, hora de Madrid. El domingo cerramos a las 03:00, así que aquí no es un plan para verlo entero: solo el principio, si sigues con nosotros.",
          ],
        },
        {
          title: "Organiza la tarde",
          paras: [
            "Ven cuando quieras desde las 16:00. Si sois un grupo y queréis sentaros juntos para la franja de las 19:00, conviene llegar algo antes: no hay reservas, por orden de llegada.",
            "Más notas de NFL en nuestra página de NFL en Madrid.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol", label: "Partidos de la noche 22:05 y 22:25: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol", label: "Tu primer domingo de NFL: guía para recién llegados" },
        { href: "/es/noticias/aficion-eagles-colts-punto-encuentro-sol", label: "Afición de Eagles y Colts: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol", label: "Estadounidenses en Madrid: el domingo de NFL en hora de Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-14-sunday-plan-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas deportivas en O'Connell St, pub irlandés junto a Sol, un domingo de NFL",
    },
  },
};
