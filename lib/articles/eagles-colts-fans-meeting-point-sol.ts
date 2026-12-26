import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fifth angle for NFL Week 14 Sunday: Indianapolis Colts at Philadelphia Eagles,
 * fans' meeting point. Sun 13 Dec 2026, 19:00 Europe/Madrid (18:00Z, 1:00 PM ET).
 * Verified 2026-12-11 ~17:20 Madrid on nfl.com/schedules/2026/by-week/week-14
 * ("Colts at Eagles, Sunday, December 13th, 1:00 PM"; late games Chargers at Raiders 4:05 PM,
 * Giants at Seahawks and Rams at 49ers 4:25 PM ET = 22:05 / 22:25 Madrid).
 * Stadium: Lincoln Financial Field, Philadelphia (Eagles home). SNF 02:20 Mon not announced
 * (Sunday close 03:00). Sunday hours 16:00–03:00 (HOURS.sun). Channel not named.
 * No reservations wording. Published 11 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const EAGLES_COLTS_FANS_SUNDAY: MatchArticleData = {
  paths: {
    en: "/news/eagles-colts-fans-meeting-point-sol",
    es: "/es/noticias/aficion-eagles-colts-punto-encuentro-sol",
  },
  published: "2026-12-11T17:30:00+01:00",
  startDate: "2026-12-13T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 14: Indianapolis Colts at Philadelphia Eagles",
  homeTeam: "Philadelphia Eagles",
  awayTeam: "Indianapolis Colts",
  venue: "Lincoln Financial Field",
  venueLocality: "Philadelphia",
  copy: {
    en: {
      title: "Colts at Eagles, Sun 13 Dec 19:00: Eagles and Colts fans meet near Sol",
      description:
        "Indianapolis Colts at Philadelphia Eagles, NFL Week 14, Sunday 13 December 2026, 19:00 Madrid time. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Open 16:00–03:00.",
      eyebrow: "NFL Week 14 · Sunday 13 December 2026 · 19:00 Madrid",
      h1: "Eagles and Colts fans in Madrid: a Sunday meeting point near Sol",
      lead:
        "The Indianapolis Colts visit the Philadelphia Eagles on Sunday 13 December, kick-off 19:00 Madrid time (1:00 PM in Philadelphia). Living in Madrid, studying here or over for the weekend? O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point for Eagles and Colts supporters, with the game live on our screens.",
      screeningName: "Colts at Eagles live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Indianapolis Colts at Philadelphia Eagles, NFL regular season, Week 14",
            "Sunday 13 December 2026, 19:00 Madrid time (1:00 PM Eastern)",
            "Lincoln Financial Field, Philadelphia",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Kick-off as listed on nfl.com (Week 14 schedule). Times can move — check again on the day.",
        },
        {
          title: "Find your people",
          paras: [
            "Watching your team six time zones from home is better with other fans. Wear the midnight green or the Colts blue, tell us at the bar you are here for Colts at Eagles, and we will point you to the screen with the game.",
            "It is one of nine games that start together at 19:00 Madrid time — Chiefs at Bengals among them — so the screens are shared between several fan groups. If you are meeting friends, come in a little before 19:00 so everyone has found each other for kick-off.",
          ],
        },
        {
          title: "Sunday timeline (Madrid time)",
          list: [
            "16:00 — we open",
            "19:00 — Colts at Eagles and the rest of the early games",
            "Around 22:00 — early games usually finish, depending on stoppages",
            "22:05 — Chargers at Raiders; 22:25 — Giants at Seahawks and Rams at 49ers",
            "03:00 — we close",
          ],
        },
        {
          title: "Getting here from Sol",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) comes out onto Puerta del Sol. Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "If you take the Metro home after the late games, check the last train for your line.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14: Sunday plan near Sol" },
        { href: "/news/chiefs-bengals-fans-meeting-point-sol", label: "Chiefs and Bengals fans: Sunday meeting point" },
        { href: "/news/nfl-week-14-late-games-sunday-sol", label: "Late games 22:05 and 22:25: fans' meeting point" },
        { href: "/news/nfl-week-14-first-nfl-sunday-guide-sol", label: "Your first NFL Sunday: newcomer's guide" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-14-americans-in-madrid-sunday-sol", label: "Americans in Madrid: NFL Sunday in Madrid time" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/aficion-eagles-colts-punto-encuentro-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, meeting point for Eagles and Colts fans on an NFL Sunday",
    },
    es: {
      title: "Eagles–Colts, dom 13 dic 19:00: punto de encuentro de las aficiones en Sol",
      description:
        "Philadelphia Eagles–Indianapolis Colts, NFL semana 14, domingo 13 de diciembre de 2026, 19:00 hora de Madrid. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Abierto de 16:00 a 03:00.",
      eyebrow: "NFL semana 14 · domingo 13 de diciembre de 2026 · 19:00 Madrid",
      h1: "Afición de Eagles y Colts en Madrid: punto de encuentro el domingo junto a Sol",
      lead:
        "Los Indianapolis Colts visitan a los Philadelphia Eagles el domingo 13 de diciembre, a las 19:00 hora de Madrid (13:00 en Filadelfia). ¿Vives en Madrid, estudias aquí o vienes a pasar el fin de semana? O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro para la afición de los Eagles y de los Colts, con el partido en directo en nuestras pantallas.",
      screeningName: "Eagles–Colts en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Philadelphia Eagles–Indianapolis Colts (los Colts juegan fuera), NFL temporada regular, semana 14",
            "Domingo 13 de diciembre de 2026, 19:00 hora de Madrid (13:00 hora del Este de EE. UU.)",
            "Lincoln Financial Field, Filadelfia",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Hora según nfl.com (calendario de la semana 14). Los horarios pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Con tu gente",
          paras: [
            "Ver a tu equipo a seis husos horarios de casa se disfruta más con otros aficionados. Ven con el verde de los Eagles o el azul de los Colts, dinos en la barra que vienes por el Eagles–Colts y te indicamos la pantalla del partido.",
            "Es uno de los nueve partidos que empiezan a la vez a las 19:00 hora de Madrid, entre ellos el Bengals–Chiefs, así que las pantallas se reparten entre varias aficiones. Si quedas con amigos, venid un poco antes de las 19:00 para estar todos juntos al empezar.",
          ],
        },
        {
          title: "El domingo, hora a hora (hora de Madrid)",
          list: [
            "16:00 — abrimos",
            "19:00 — Eagles–Colts y el resto de la primera franja",
            "Hacia las 22:00 — suelen terminar los partidos de la primera franja, según las interrupciones",
            "22:05 — Raiders–Chargers; 22:25 — Seahawks–Giants y 49ers–Rams",
            "03:00 — cerramos",
          ],
        },
        {
          title: "Cómo llegar desde Sol",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) sale a la Puerta del Sol. La calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "Si vuelves a casa en Metro después de los partidos de la noche, comprueba el último tren de tu línea.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-14-domingo-sol", label: "NFL semana 14: el plan del domingo en Sol" },
        { href: "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol", label: "Afición de Chiefs y Bengals: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol", label: "Partidos de la noche 22:05 y 22:25: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol", label: "Tu primer domingo de NFL: guía para recién llegados" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol", label: "Estadounidenses en Madrid: el domingo de NFL en hora de Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/eagles-colts-fans-meeting-point-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro de la afición de Eagles y Colts en un domingo de NFL",
    },
  },
};
