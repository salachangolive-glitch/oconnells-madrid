import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * Second angle for NFL Week 14 Sunday: Kansas City Chiefs at Cincinnati Bengals,
 * fans' meeting point. Sun 13 Dec 2026, 19:00 Europe/Madrid (18:00Z, 1:00 PM ET), Paycor Stadium.
 * Verified on nfl.com week-14 (2026-12-08) and Radar eventos-madrid-2026-12-08.md
 * (correction: Bengals–Chiefs at 19:00, not 22:25). Sunday hours 16:00–03:00 (HOURS.sun).
 * Channel not named. Published 9 Dec 2026 (T-4), routine «OC eventos importantes con antelación».
 */
export const CHIEFS_BENGALS_FANS_SUNDAY: MatchArticleData = {
  paths: {
    en: "/news/chiefs-bengals-fans-meeting-point-sol",
    es: "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol",
  },
  published: "2026-12-09T10:30:00+01:00",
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
      title: "Chiefs at Bengals, Sun 13 Dec 19:00: fans meet near Sol",
      description:
        "Kansas City Chiefs at Cincinnati Bengals, NFL Week 14, Sunday 13 December 2026, 19:00 Madrid time. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Open 16:00.",
      eyebrow: "NFL Week 14 · Sunday 13 December 2026 · 19:00 Madrid",
      h1: "Chiefs and Bengals fans in Madrid: a Sunday meeting point near Sol",
      lead:
        "The Kansas City Chiefs visit the Cincinnati Bengals on Sunday 13 December, kick-off 19:00 Madrid time (1:00 PM in Cincinnati). Whether you are in red or in orange and black, O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point for the game, live on our screens.",
      screeningName: "Chiefs at Bengals live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Kansas City Chiefs at Cincinnati Bengals, NFL regular season, Week 14",
            "Sunday 13 December 2026, 19:00 Madrid time (1:00 PM Eastern)",
            "Paycor Stadium, Cincinnati",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Kick-off as listed on nfl.com (Week 14 schedule). Times can move — check again on the day.",
        },
        {
          title: "Sharing the 19:00 window",
          paras: [
            "Chiefs at Bengals is one of nine games that start together at 19:00 Madrid time, so screens are shared. Tell us at the bar you are here for the Chiefs or the Bengals and ask which screen has the game.",
            "We open at 16:00 on Sunday. There are no reservations — first come, first served — so a group of fans who want to sit together should come in a little before 19:00.",
          ],
        },
        {
          title: "Getting here from Sol",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) comes out onto Puerta del Sol.",
            "From the square, find Calle de Espoz y Mina, which leaves the east end of Puerta del Sol heading south, and walk down to number 7: a red facade with gold O'CONNELL ST. lettering. The Google Maps button above takes you to the right door.",
          ],
        },
        {
          title: "After the game",
          paras: [
            "The late window follows straight on: Chargers at Raiders at 22:05, then Giants at Seahawks and Rams at 49ers at 22:25. We close at 03:00 on Sunday night.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14: Sunday plan near Sol" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-14-late-games-sunday-sol", label: "Late games 22:05 and 22:25: fans' meeting point" },
        { href: "/news/nfl-week-14-first-nfl-sunday-guide-sol", label: "Your first NFL Sunday: newcomer's guide" },
        { href: "/news/eagles-colts-fans-meeting-point-sol", label: "Colts at Eagles: fans' meeting point" },
        { href: "/news/nfl-week-14-americans-in-madrid-sunday-sol", label: "Americans in Madrid: NFL Sunday in Madrid time" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, meeting point for Chiefs and Bengals fans",
    },
    es: {
      title: "Chiefs–Bengals, dom 13 dic 19:00: afición NFL en Sol",
      description:
        "Cincinnati Bengals–Kansas City Chiefs, NFL semana 14, domingo 13 de diciembre de 2026, 19:00 hora de Madrid. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Abrimos 16:00.",
      eyebrow: "NFL semana 14 · domingo 13 de diciembre de 2026 · 19:00 Madrid",
      h1: "Afición de los Chiefs y los Bengals en Madrid: punto de encuentro el domingo junto a Sol",
      lead:
        "Los Kansas City Chiefs visitan a los Cincinnati Bengals el domingo 13 de diciembre, a las 19:00 hora de Madrid (13:00 en Cincinnati). Vengas de rojo o de naranja y negro, O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro para el partido, en directo en nuestras pantallas.",
      screeningName: "Bengals–Chiefs en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Cincinnati Bengals–Kansas City Chiefs, NFL temporada regular, semana 14",
            "Domingo 13 de diciembre de 2026, 19:00 hora de Madrid (13:00 hora del Este)",
            "Paycor Stadium, Cincinnati",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Hora según nfl.com (calendario de la semana 14). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "La franja de las 19:00",
          paras: [
            "Bengals–Chiefs es uno de los nueve partidos que empiezan a la vez a las 19:00 hora de Madrid, así que las pantallas se reparten. Dinos en barra si vienes por los Chiefs o por los Bengals y pregunta en qué pantalla va.",
            "El domingo abrimos a las 16:00. No hay reservas, por orden de llegada: si sois un grupo y queréis sentaros juntos, venid un poco antes de las 19:00.",
          ],
        },
        {
          title: "Cómo llegar desde Sol",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) sale a la Puerta del Sol.",
            "Desde la plaza, busca la Calle de Espoz y Mina, que sale del extremo este de la Puerta del Sol hacia el sur, y baja hasta el número 7: fachada roja con el rótulo dorado O'CONNELL ST. El botón de Google Maps de arriba te lleva a la puerta correcta.",
          ],
        },
        {
          title: "Después del partido",
          paras: [
            "La franja tardía llega justo después: Raiders–Chargers a las 22:05 y Seahawks–Giants y 49ers–Rams a las 22:25. El domingo cerramos a las 03:00.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-14-domingo-sol", label: "NFL semana 14: el plan del domingo" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol", label: "Partidos de la noche 22:05 y 22:25: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol", label: "Tu primer domingo de NFL: guía para recién llegados" },
        { href: "/es/noticias/aficion-eagles-colts-punto-encuentro-sol", label: "Afición de Eagles y Colts: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol", label: "Estadounidenses en Madrid: el domingo de NFL en hora de Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/chiefs-bengals-fans-meeting-point-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a Sol, punto de encuentro para la afición de Chiefs y Bengals",
    },
  },
};
