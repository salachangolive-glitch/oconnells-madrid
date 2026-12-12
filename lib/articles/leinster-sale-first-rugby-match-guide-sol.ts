import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth angle for Leinster v Sale Sharks, Investec Champions Cup round 2 (T-2):
 * a first-timer's guide for people who have never watched a rugby match
 * (Madrid residents, Spanish friends of Irish/English fans, visitors).
 * Sat 12 Dec 2026, 18:30 Europe/Madrid (17:30Z), Laya Arena, Dublin.
 * Verified by Radar /workspace/radar/eventos-madrid-2026-12-10.md (epcrugby.com id 293332, 17:30Z).
 * Saturday hours 16:00–03:30 (lib/venue.ts HOURS.sat) — nothing announced before 16:00.
 * Only general rugby union rules (match length, scoring); no form, results or predictions.
 * Channel not named. No reservations wording. O'Connell St only, no other bars.
 * Published 10 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const LEINSTER_SALE_FIRST_RUGBY_GUIDE: MatchArticleData = {
  paths: {
    en: "/news/leinster-sale-first-rugby-match-guide-sol",
    es: "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol",
  },
  published: "2026-12-10T17:30:00+01:00",
  startDate: "2026-12-12T18:30:00+01:00",
  sport: "Rugby union",
  sportsEventName: "Leinster v Sale Sharks (Investec Champions Cup)",
  homeTeam: "Leinster",
  awayTeam: "Sale Sharks",
  venue: "Laya Arena",
  venueLocality: "Dublin",
  copy: {
    en: {
      title: "First rugby match? Leinster v Sale explained, Sat 18:30 near Sol",
      description:
        "Never watched rugby? A quick guide to Leinster v Sale Sharks, Champions Cup, Saturday 12 December 2026, 18:30 Madrid time — how long it lasts and how scoring works. Fans' meeting point at O'Connell St, less than a minute from Sol.",
      eyebrow: "Investec Champions Cup · Saturday 12 December 2026 · 18:30 Madrid · first-timer's guide",
      h1: "Your first rugby match: Leinster v Sale Sharks explained, Saturday near Sol",
      lead:
        "Friends dragging you along to watch Leinster v Sale Sharks on Saturday 12 December, kick-off 18:30 Madrid time, and you have never seen a rugby match? Five minutes with this guide and you will follow it. Watch it with us at O'Connell St, Espoz y Mina 7, less than a minute from Sol — a fans' meeting point open from 16:00, with the match live on our screens.",
      screeningName: "Leinster v Sale Sharks live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Leinster v Sale Sharks, Investec Champions Cup, round 2",
            "Saturday 12 December 2026, 18:30 Madrid time (17:30 in Dublin and Manchester)",
            "Laya Arena, Dublin",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Date, kick-off and venue as listed by EPC Rugby (epcrugby.com, Champions Cup matches). Times can move — check again on the day.",
        },
        {
          title: "Who is playing",
          paras: [
            "The Champions Cup is European club rugby's top competition. Leinster are the Dublin side, in blue; Sale Sharks come from Greater Manchester in England. Expect Irish voices around you cheering for Leinster and English ones for Sale — it is a friendly, mixed crowd.",
          ],
        },
        {
          title: "How long it lasts",
          list: [
            "Two halves of 40 minutes, with a short break in between",
            "The clock stops for injuries and reviews, so the whole thing usually takes close to two hours",
            "From an 18:30 kick-off, the final whistle normally comes some time after 20:15 Madrid time",
          ],
        },
        {
          title: "How the score works",
          list: [
            "Try — 5 points: the ball is grounded over the opponents' line",
            "Conversion — 2 points: the kick at goal after a try",
            "Penalty kick at goal — 3 points",
            "Drop goal — 3 points: kicked through the posts during open play",
          ],
          note: "The ball can only be passed backwards or sideways by hand; kicks can go forwards.",
        },
        {
          title: "Three things to watch",
          paras: [
            "The scrum: eight players from each side bind together and push for the ball after a minor infringement. The lineout: when the ball goes out of play, players are lifted to catch the throw-in. The breakdown: after a tackle both teams compete for the ball on the ground — most referee whistles happen here.",
            "Not sure what just happened? Ask the person next to you. Rugby fans tend to enjoy explaining it, and the referee's decisions are a big part of the conversation at the bar.",
          ],
        },
        {
          title: "Saturday at O'Connell St",
          paras: [
            "We open at 16:00 on Saturday and stay open until 03:30, so there is time before kick-off and no rush after the final whistle. Other games are on that evening too: tell us at the bar you are here for the rugby and ask which screen has it.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/leinster-sale-champions-cup-saturday-sol", label: "Leinster v Sale: Irish rugby Saturday near Sol" },
        { href: "/news/saturday-12-december-rugby-premier-league-sol", label: "Saturday 12 December hour by hour: rugby and Premier League" },
        { href: "/news/sale-sharks-fans-madrid-meeting-point-sol", label: "Sale Sharks fans: meeting point near Sol" },
        { href: "/news/leinster-sale-saturday-arrival-and-after-sol", label: "Saturday: when to arrive and after the match" },
        { href: "/news/champions-cup-saturday-leinster-munster-sol", label: "Champions Cup Saturday: Leinster 18:30, Munster 21:00" },
        { href: "/news/leinster-sale-tonight-madrid-rugby-players-sol", label: "Play rugby in Madrid? Leinster v Sale tonight" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a Champions Cup rugby Saturday",
    },
    es: {
      title: "¿Primer partido de rugby? Leinster–Sale explicado, sáb 18:30 en Sol",
      description:
        "¿Nunca has visto rugby? Guía rápida del Leinster–Sale Sharks, Champions Cup, sábado 12 de diciembre de 2026, 18:30 hora de Madrid: cuánto dura y cómo se puntúa. Punto de encuentro en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "Investec Champions Cup · sábado 12 de diciembre de 2026 · 18:30 Madrid · guía para principiantes",
      h1: "Tu primer partido de rugby: el Leinster–Sale Sharks explicado, el sábado junto a Sol",
      lead:
        "¿Tus amigos irlandeses o ingleses te llevan a ver el Leinster–Sale Sharks el sábado 12 de diciembre, a las 18:30 hora de Madrid, y nunca has visto un partido de rugby? Con cinco minutos de esta guía lo seguirás sin problema. Velo con nosotros en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol: un punto de encuentro abierto desde las 16:00, con el partido en directo en nuestras pantallas.",
      screeningName: "Leinster–Sale Sharks en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Leinster–Sale Sharks, Investec Champions Cup, jornada 2",
            "Sábado 12 de diciembre de 2026, 18:30 hora de Madrid (17:30 en Dublín y Mánchester)",
            "Laya Arena, Dublín",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Fecha, hora y estadio según EPC Rugby (epcrugby.com, partidos de la Champions Cup). Los horarios pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Quién juega",
          paras: [
            "La Champions Cup es la gran competición europea de clubes de rugby. Leinster es el equipo de Dublín, de azul; Sale Sharks viene de la zona de Mánchester, en Inglaterra. Oirás acento irlandés animando a Leinster e inglés con Sale: un ambiente mezclado y cordial.",
          ],
        },
        {
          title: "Cuánto dura",
          list: [
            "Dos partes de 40 minutos, con un descanso corto entre ambas",
            "El reloj se para por lesiones y revisiones, así que en total suele durar cerca de dos horas",
            "Con el inicio a las 18:30, el final suele llegar pasadas las 20:15 hora de Madrid",
          ],
        },
        {
          title: "Cómo se puntúa",
          list: [
            "Ensayo (try), 5 puntos: apoyar el balón detrás de la línea rival",
            "Transformación, 2 puntos: la patada a palos después de un ensayo",
            "Golpe de castigo a palos, 3 puntos",
            "Drop, 3 puntos: patada a palos en pleno juego, tras botar el balón",
          ],
          note: "Con la mano el balón solo se pasa hacia atrás o en horizontal; con el pie sí puede ir hacia delante.",
        },
        {
          title: "Tres cosas en las que fijarte",
          paras: [
            "La melé: ocho jugadores de cada equipo se agarran y empujan para ganar el balón tras una falta leve. La touche: cuando el balón sale del campo, se eleva a jugadores para atrapar el saque. El ruck: tras un placaje, los dos equipos pelean el balón en el suelo; ahí pita el árbitro la mayoría de las veces.",
            "¿No sabes qué acaba de pasar? Pregunta a quien tengas al lado. A la gente del rugby le suele gustar explicarlo, y las decisiones del árbitro dan mucha conversación en la barra.",
          ],
        },
        {
          title: "El sábado en O'Connell St",
          paras: [
            "El sábado abrimos a las 16:00 y seguimos abiertos hasta las 03:30: hay tiempo antes del partido y ninguna prisa después. Esa tarde hay más partidos: dinos en la barra que vienes por el rugby y pregunta en qué pantalla está.",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/leinster-sale-champions-cup-sabado-sol", label: "Leinster–Sale: sábado de rugby irlandés en Sol" },
        { href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol", label: "El sábado 12 de diciembre hora a hora: rugby y Premier" },
        { href: "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol", label: "Afición de Sale Sharks: punto de encuentro en Sol" },
        { href: "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol", label: "Sábado: a qué hora llegar y después del partido" },
        { href: "/es/noticias/champions-cup-sabado-leinster-munster-sol", label: "Sábado de Champions Cup: Leinster 18:30 y Munster 21:00" },
        { href: "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol", label: "¿Juegas al rugby en Madrid? Leinster–Sale esta noche" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/leinster-sale-first-rugby-match-guide-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en un sábado de rugby de Champions Cup",
    },
  },
};
