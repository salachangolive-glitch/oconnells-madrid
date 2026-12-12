import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Third angle for NFL Week 14 Sunday (T-3): the late window, West Coast games, fans' meeting point.
 * Sun 13 Dec 2026, Madrid time: 22:05 Chargers at Raiders (21:05Z); 22:25 Giants at Seahawks
 * and Rams at 49ers (21:25Z). Early window 19:00 incl. Chiefs at Bengals.
 * Verified by Radar /workspace/radar/eventos-madrid-2026-12-10.md (nfl.com week-14).
 * Sunday hours 16:00–03:00 (lib/venue.ts HOURS.sun). SNF 02:20 Mon not promised here.
 * JSON-LD: one Event for the 22:05 game (Chargers at Raiders, Allegiant Stadium, Las Vegas).
 * Channel not named. No reservations wording. O'Connell St only.
 * Published 10 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK14_LATE_GAMES: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-14-late-games-sunday-sol",
    es: "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol",
  },
  published: "2026-12-10T10:30:00+01:00",
  startDate: "2026-12-13T22:05:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 14: Los Angeles Chargers at Las Vegas Raiders",
  homeTeam: "Las Vegas Raiders",
  awayTeam: "Los Angeles Chargers",
  venue: "Allegiant Stadium",
  venueLocality: "Las Vegas",
  copy: {
    en: {
      title: "NFL late games, Sun 13 Dec: 22:05 and 22:25 near Sol",
      description:
        "NFL Week 14 late window, Sunday 13 December 2026, Madrid time: Chargers at Raiders 22:05, Giants at Seahawks and Rams at 49ers 22:25. Fans' meeting point at O'Connell St, by Sol, open until 03:00.",
      eyebrow: "NFL · Week 14 · Sunday 13 December 2026 · late window 22:05 / 22:25 Madrid",
      h1: "Raiders, Chargers, Seahawks, Giants, 49ers and Rams fans: the late NFL window near Sol",
      lead:
        "The West Coast games are the late shift of NFL Week 14 in Madrid: Chargers at Raiders kicks off at 22:05, and Giants at Seahawks and Rams at 49ers at 22:25, on Sunday 13 December. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point for the late games, live on our screens — and on Sunday we are open until 03:00.",
      screeningName: "NFL Week 14 late games live on screen at O'Connell St",
      sections: [
        {
          title: "The late games, Madrid time",
          list: [
            "22:05 — Los Angeles Chargers at Las Vegas Raiders",
            "22:25 — New York Giants at Seattle Seahawks",
            "22:25 — Los Angeles Rams at San Francisco 49ers",
            "Earlier: the 19:00 window, including Chiefs at Bengals",
            "Sunday hours: 16:00–03:00",
          ],
          note: "Kick-off times from the NFL Week 14 schedule on nfl.com, converted to Madrid time. Times can move — check again on the day.",
        },
        {
          title: "Lunchtime in California, Sunday night in Madrid",
          paras: [
            "A 22:05 or 22:25 kick-off in Madrid is 13:05 or 13:25 on the US West Coast. Fewer games share the screens than in the 19:00 window, so the late slot is the easy one to follow if your team plays out west.",
          ],
        },
        {
          title: "Two division games",
          paras: [
            "Two of the three late games are division rivalries: Chargers v Raiders in the AFC West and Rams v 49ers in the NFC West. In Giants at Seahawks, an East Coast team travels west. Tell us at the bar which team you follow and ask which game is on each screen.",
          ],
        },
        {
          title: "Getting here and getting home",
          paras: [
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "Games usually run around three hours on the clock, so the late games are expected to finish before our 03:00 close — overtime can stretch that. Sol station is at Puerta del Sol; if you take the Metro home, check the last train for your line.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14: the whole Sunday, kick-off by kick-off" },
        { href: "/news/chiefs-bengals-fans-meeting-point-sol", label: "Chiefs and Bengals fans: Sunday meeting point" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-14-first-nfl-sunday-guide-sol", label: "Your first NFL Sunday: newcomer's guide" },
        { href: "/news/eagles-colts-fans-meeting-point-sol", label: "Colts at Eagles: fans' meeting point" },
        { href: "/news/nfl-week-14-americans-in-madrid-sunday-sol", label: "Americans in Madrid: NFL Sunday in Madrid time" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Sports screens inside O'Connell St Irish pub near Puerta del Sol on an NFL Sunday night",
    },
    es: {
      title: "NFL, los partidos de la noche del dom 13 dic: 22:05 y 22:25 en Sol",
      description:
        "NFL semana 14, franja de la noche, domingo 13 de diciembre de 2026, hora de Madrid: Raiders–Chargers 22:05, Seahawks–Giants y 49ers–Rams 22:25. Punto de encuentro en O'Connell St, junto a Sol, hasta las 03:00.",
      eyebrow: "NFL · semana 14 · domingo 13 de diciembre de 2026 · franja de la noche 22:05 / 22:25 Madrid",
      h1: "Afición de Raiders, Chargers, Seahawks, Giants, 49ers y Rams: la franja de la noche de la NFL en Sol",
      lead:
        "Los partidos de la Costa Oeste son el turno de noche de la semana 14 de la NFL en Madrid: el Raiders–Chargers empieza a las 22:05, y el Seahawks–Giants y el 49ers–Rams a las 22:25, el domingo 13 de diciembre. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es un punto de encuentro para los partidos de la noche, en directo en nuestras pantallas; y el domingo abrimos hasta las 03:00.",
      screeningName: "NFL semana 14, partidos de la noche en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Los partidos de la noche, hora de Madrid",
          list: [
            "22:05 — Las Vegas Raiders–Los Angeles Chargers",
            "22:25 — Seattle Seahawks–New York Giants",
            "22:25 — San Francisco 49ers–Los Angeles Rams",
            "Antes: la franja de las 19:00, con el Bengals–Chiefs",
            "Horario del domingo: de 16:00 a 03:00",
          ],
          note: "Horarios según el calendario de la semana 14 en nfl.com, pasados a hora de Madrid. Los horarios pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Mediodía en California, noche de domingo en Madrid",
          paras: [
            "Un partido a las 22:05 o a las 22:25 en Madrid empieza a las 13:05 o a las 13:25 en la Costa Oeste de Estados Unidos. Hay menos partidos repartiéndose las pantallas que en la franja de las 19:00, así que es la franja más fácil de seguir si tu equipo juega en el oeste.",
          ],
        },
        {
          title: "Dos partidos de división",
          paras: [
            "Dos de los tres partidos de la noche son rivalidades de división: Raiders–Chargers en la AFC Oeste y 49ers–Rams en la NFC Oeste. En el Seahawks–Giants, un equipo de la costa este viaja al oeste. Dinos en la barra de qué equipo eres y pregunta qué partido va en cada pantalla.",
          ],
        },
        {
          title: "Cómo llegar y cómo volver",
          paras: [
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "Un partido suele durar unas tres horas de reloj, así que los de la noche deberían terminar antes de nuestro cierre de las 03:00, aunque una prórroga puede alargarlo. La estación de Sol está en la misma Puerta del Sol: si vuelves en metro, mira a qué hora pasa el último de tu línea.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-14-domingo-sol", label: "NFL semana 14: el domingo completo, franja a franja" },
        { href: "/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol", label: "Afición de Chiefs y Bengals: punto de encuentro" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol", label: "Tu primer domingo de NFL: guía para recién llegados" },
        { href: "/es/noticias/aficion-eagles-colts-punto-encuentro-sol", label: "Afición de Eagles y Colts: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol", label: "Estadounidenses en Madrid: el domingo de NFL en hora de Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-14-late-games-sunday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas de deporte en O'Connell St, pub irlandés junto a la Puerta del Sol, en una noche de domingo de NFL",
    },
  },
};
