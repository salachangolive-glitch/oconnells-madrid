import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth angle for NFL Week 14 Sunday (T-2): newcomers' guide — your first NFL Sunday.
 * Basic rules, how long a game lasts, how to follow several games at once, fans' meeting point.
 * Sun 13 Dec 2026, Madrid time: 19:00 early window incl. Chiefs at Bengals (18:00Z);
 * 22:05 Chargers at Raiders (21:05Z); 22:25 Giants at Seahawks and Rams at 49ers (21:25Z).
 * Verified by Radar /workspace/radar/eventos-madrid-2026-12-10.md (nfl.com week-14).
 * Sunday hours 16:00–03:00 (lib/venue.ts HOURS.sun). SNF 02:20 Mon and MNF 02:15 Tue not mentioned (closing slot).
 * JSON-LD: one Event for the 19:00 Chiefs at Bengals game (Paycor Stadium, Cincinnati).
 * Channel not named. No reservations wording. O'Connell St only.
 * Published 11 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK14_FIRST_SUNDAY: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-14-first-nfl-sunday-guide-sol",
    es: "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol",
  },
  published: "2026-12-11T10:30:00+01:00",
  startDate: "2026-12-13T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 14: Kansas City Chiefs at Cincinnati Bengals",
  homeTeam: "Cincinnati Bengals",
  awayTeam: "Kansas City Chiefs",
  venue: "Paycor Stadium",
  venueLocality: "Cincinnati",
  copy: {
    en: {
      title: "Your first NFL Sunday, 13 Dec: a newcomer's guide near Sol",
      description:
        "New to the NFL? Week 14, Sunday 13 December 2026, Madrid time: 19:00 games incl. Chiefs at Bengals, then 22:05 and 22:25. The basics, how long it lasts and a fans' meeting point at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL · Week 14 · Sunday 13 December 2026 · 19:00 / 22:05 / 22:25 Madrid · first-timers",
      h1: "Your first NFL Sunday in Madrid: a newcomer's guide to Week 14 near Sol",
      lead:
        "Never watched a full NFL Sunday? Week 14 on Sunday 13 December is a good one to start with: a block of games at 19:00 Madrid time, including Chiefs at Bengals, then Chargers at Raiders at 22:05 and Giants at Seahawks and Rams at 49ers at 22:25. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point for the whole evening — open from 16:00 to 03:00, with the games live on our screens and people around who can explain what is going on.",
      screeningName: "NFL Week 14 Sunday games live on screen at O'Connell St",
      sections: [
        {
          title: "Sunday 13 December, Madrid time",
          list: [
            "16:00 — we open",
            "19:00 — early window, several games at once, including Chiefs at Bengals",
            "22:05 — Chargers at Raiders",
            "22:25 — Giants at Seahawks and Rams at 49ers",
            "03:00 — we close",
          ],
          note: "Kick-off times from the NFL Week 14 schedule on nfl.com, converted to Madrid time. Times can move — check again on the day.",
        },
        {
          title: "The rules in one minute",
          list: [
            "Each team gets four attempts (downs) to move the ball 10 yards; make it and the count starts again",
            "Touchdown — 6 points: the ball is carried or caught in the end zone",
            "After a touchdown: a kick for 1 extra point, or a play from close range for 2",
            "Field goal — 3 points: kicked between the posts",
            "Safety — 2 points: the defence tackles the ball carrier in his own end zone",
          ],
          note: "That is enough to follow a game. The rest you pick up by watching — or by asking the fan next to you.",
        },
        {
          title: "How long it lasts",
          paras: [
            "Four quarters of 15 minutes, but the clock stops often: incomplete passes, timeouts, reviews and the break at half-time. A game usually takes a little over three hours.",
            "So the 19:00 games finish around 22:00 — just as the late games are starting — and the 22:25 games end well before our 03:00 Sunday close.",
          ],
        },
        {
          title: "Following several games at once",
          paras: [
            "The NFL Sunday is built for channel-hopping: at 19:00 several games start together. Pick one team to follow and keep an eye on the others; the big moments are easy to spot from the reaction around the room.",
            "Tell us at the bar which team you want to see and ask which game is on each screen. If you have no team yet, Chiefs at Bengals is a good first game to sit down for.",
          ],
        },
        {
          title: "A meeting point, not an exam",
          paras: [
            "You do not need a jersey or any knowledge to come: plenty of people at an NFL Sunday in Madrid are watching for the first or second time, next to fans who have followed their team for years.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14: Sunday plan near Sol" },
        { href: "/news/chiefs-bengals-fans-meeting-point-sol", label: "Chiefs and Bengals fans' meeting point" },
        { href: "/news/nfl-week-14-late-games-sunday-sol", label: "Late games 22:05 and 22:25: fans' meeting point" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/eagles-colts-fans-meeting-point-sol", label: "Colts at Eagles: fans' meeting point" },
        { href: "/news/nfl-week-14-americans-in-madrid-sunday-sol", label: "Americans in Madrid: NFL Sunday in Madrid time" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on an NFL Sunday evening",
    },
    es: {
      title: "Tu primer domingo de NFL, 13 dic: guía para recién llegados en Sol",
      description:
        "¿Nuevo en la NFL? Semana 14, domingo 13 de diciembre de 2026, hora de Madrid: partidos de las 19:00 con Bengals–Chiefs, y luego 22:05 y 22:25. Lo básico, cuánto dura y punto de encuentro en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL · semana 14 · domingo 13 de diciembre de 2026 · 19:00 / 22:05 / 22:25 Madrid · primera vez",
      h1: "Tu primer domingo de NFL en Madrid: guía de la semana 14 para recién llegados, junto a Sol",
      lead:
        "¿Nunca has visto un domingo de NFL entero? La semana 14, el domingo 13 de diciembre, es buena para empezar: un bloque de partidos a las 19:00 hora de Madrid, con el Bengals–Chiefs, y después Raiders–Chargers a las 22:05 y Seahawks–Giants y 49ers–Rams a las 22:25. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro toda la tarde y la noche: abrimos de 16:00 a 03:00, con los partidos en directo en nuestras pantallas y gente alrededor que te puede explicar lo que pasa.",
      screeningName: "Partidos de la NFL del domingo (semana 14) en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Domingo 13 de diciembre, hora de Madrid",
          list: [
            "16:00 — abrimos",
            "19:00 — primera franja, varios partidos a la vez, entre ellos el Bengals–Chiefs",
            "22:05 — Raiders–Chargers",
            "22:25 — Seahawks–Giants y 49ers–Rams",
            "03:00 — cerramos",
          ],
          note: "Horas según el calendario de la semana 14 en nfl.com, pasadas a hora de Madrid. Pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Las reglas en un minuto",
          list: [
            "Cada equipo tiene cuatro intentos (downs) para avanzar 10 yardas; si lo consigue, la cuenta vuelve a empezar",
            "Touchdown — 6 puntos: llevar o recibir el balón en la zona de anotación",
            "Tras un touchdown: una patada por 1 punto extra, o una jugada desde cerca por 2",
            "Field goal — 3 puntos: patada entre los palos",
            "Safety — 2 puntos: la defensa placa al portador del balón en su propia zona de anotación",
          ],
          note: "Con eso basta para seguir un partido. Lo demás se aprende viéndolo o preguntando al aficionado de al lado.",
        },
        {
          title: "Cuánto dura",
          paras: [
            "Cuatro cuartos de 15 minutos, pero el reloj se para mucho: pases incompletos, tiempos muertos, revisiones y el descanso. Un partido suele durar algo más de tres horas.",
            "Así que los partidos de las 19:00 acaban hacia las 22:00, justo cuando empiezan los de la noche, y los de las 22:25 terminan bastante antes de nuestro cierre del domingo a las 03:00.",
          ],
        },
        {
          title: "Seguir varios partidos a la vez",
          paras: [
            "El domingo de NFL está pensado para ir saltando de partido en partido: a las 19:00 empiezan varios a la vez. Elige un equipo y echa un ojo a los demás; las jugadas grandes se notan enseguida por la reacción de la sala.",
            "Dinos en la barra qué equipo quieres ver y pregunta qué partido hay en cada pantalla. Si todavía no tienes equipo, el Bengals–Chiefs es un buen primer partido para sentarse a verlo.",
          ],
        },
        {
          title: "Un punto de encuentro, no un examen",
          paras: [
            "No hace falta camiseta ni saber nada para venir: en un domingo de NFL en Madrid mucha gente lo ve por primera o segunda vez, al lado de aficionados que siguen a su equipo desde hace años.",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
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
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/aficion-eagles-colts-punto-encuentro-sol", label: "Afición de Eagles y Colts: punto de encuentro" },
        { href: "/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol", label: "Estadounidenses en Madrid: el domingo de NFL en hora de Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-14-first-nfl-sunday-guide-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en una tarde de domingo de NFL",
    },
  },
};
