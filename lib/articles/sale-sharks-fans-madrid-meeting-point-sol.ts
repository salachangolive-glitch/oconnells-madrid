import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Second angle for Leinster v Sale Sharks, Investec Champions Cup round 2 (T-2):
 * Sale Sharks supporters (and English rugby fans) living in or visiting Madrid.
 * Sat 12 Dec 2026, 18:30 Europe/Madrid (17:30Z), Laya Arena, Dublin.
 * Verified by Radar /workspace/radar/eventos-madrid-2026-12-10.md (epcrugby.com id 293332, 17:30Z).
 * Same-day Premier MW15 from the same Radar file: Liverpool v Leeds 16:00, Man City v Chelsea 18:30.
 * Saturday hours 16:00–03:30 (lib/venue.ts HOURS.sat) — nothing announced before 16:00.
 * Channel not named. No reservations wording. O'Connell St only, no other bars.
 * Published 10 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const SALE_SHARKS_FANS_SATURDAY: MatchArticleData = {
  paths: {
    en: "/news/sale-sharks-fans-madrid-meeting-point-sol",
    es: "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol",
  },
  published: "2026-12-10T10:30:00+01:00",
  startDate: "2026-12-12T18:30:00+01:00",
  sport: "Rugby union",
  sportsEventName: "Leinster v Sale Sharks (Investec Champions Cup)",
  homeTeam: "Leinster",
  awayTeam: "Sale Sharks",
  venue: "Laya Arena",
  venueLocality: "Dublin",
  copy: {
    en: {
      title: "Sale Sharks fans in Madrid: Leinster v Sale, Sat 18:30 near Sol",
      description:
        "Leinster v Sale Sharks, Champions Cup, Saturday 12 December 2026, 18:30 Madrid time. A fans' meeting point for Sale supporters at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Doors 16:00.",
      eyebrow: "Investec Champions Cup · Saturday 12 December 2026 · 18:30 Madrid · for Sale Sharks supporters",
      h1: "Sale Sharks supporters in Madrid: a Saturday meeting point near Sol for Leinster v Sale",
      lead:
        "Sale Sharks go to Dublin to face Leinster in the Champions Cup on Saturday 12 December, kick-off 18:30 Madrid time (17:30 in Dublin and in Manchester). Following Sale from Madrid, or here for the weekend? O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point for both sets of supporters — open from 16:00, with the match live on our screens.",
      screeningName: "Leinster v Sale Sharks live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Leinster v Sale Sharks, Investec Champions Cup, round 2",
            "Saturday 12 December 2026, 18:30 Madrid time (17:30 UK and Ireland)",
            "Laya Arena, Dublin — an away game for Sale",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Date, kick-off and venue as listed by EPC Rugby (epcrugby.com, Champions Cup matches). Times can move — check again on the day.",
        },
        {
          title: "An away day, watched together",
          paras: [
            "Living abroad usually means following away games on a small screen. Here you can watch with other rugby people instead: Sale shirts and Leinster blue in the same Irish pub, with the kind of mixed crowd a Champions Cup Saturday brings.",
            "Arranging to meet other Sale fans? \"O'Connell St, Espoz y Mina 7, just off Sol\" is easy to find for anyone who knows the centre.",
          ],
        },
        {
          title: "18:30 is a Manchester evening",
          paras: [
            "Manchester City v Chelsea in the Premier League kicks off at the same time, 18:30 Madrid. Several games, several screens: tell us at the bar you are here for the rugby and ask which screen has it.",
          ],
        },
        {
          title: "Before kick-off",
          paras: [
            "We open at 16:00 on Saturday. That leaves time for a walk around the centre and a pint before 18:30 — and if you want some football first, Liverpool v Leeds starts at 16:00.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
        {
          title: "After the final whistle",
          paras: [
            "On Saturday we stay open until 03:30, so whatever the result there is no rush: stay for the post-match chat or carry on with the rest of the evening in the centre.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/leinster-sale-champions-cup-saturday-sol", label: "Leinster v Sale: Irish rugby Saturday near Sol" },
        { href: "/news/saturday-12-december-rugby-premier-league-sol", label: "Saturday 12 December hour by hour: rugby and Premier League" },
        { href: "/news/leinster-sale-first-rugby-match-guide-sol", label: "First rugby match? Leinster v Sale explained" },
        { href: "/news/leinster-sale-saturday-arrival-and-after-sol", label: "Saturday: when to arrive and after the match" },
        { href: "/news/champions-cup-saturday-leinster-munster-sol", label: "Champions Cup Saturday: Leinster 18:30, Munster 21:00" },
        { href: "/news/leinster-sale-tonight-madrid-rugby-players-sol", label: "Play rugby in Madrid? Leinster v Sale tonight" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch sport in Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a Champions Cup rugby Saturday",
    },
    es: {
      title: "Afición de Sale Sharks en Madrid: Leinster–Sale, sáb 18:30 en Sol",
      description:
        "Leinster–Sale Sharks, Champions Cup, sábado 12 de diciembre de 2026, 18:30 hora de Madrid. Punto de encuentro para la afición de Sale en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Abrimos a las 16:00.",
      eyebrow: "Investec Champions Cup · sábado 12 de diciembre de 2026 · 18:30 Madrid · afición de Sale Sharks",
      h1: "Afición de Sale Sharks en Madrid: punto de encuentro junto a Sol para el Leinster–Sale",
      lead:
        "Sale Sharks visita Dublín para jugar contra Leinster en la Champions Cup el sábado 12 de diciembre, a las 18:30 hora de Madrid (17:30 en Dublín y en Mánchester). ¿Sigues a Sale desde Madrid o estás aquí de fin de semana? O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es un punto de encuentro para las dos aficiones: abrimos a las 16:00 y el partido va en directo en nuestras pantallas.",
      screeningName: "Leinster–Sale Sharks en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Leinster–Sale Sharks, Investec Champions Cup, jornada 2",
            "Sábado 12 de diciembre de 2026, 18:30 hora de Madrid (17:30 en Reino Unido e Irlanda)",
            "Laya Arena, Dublín; Sale juega fuera de casa",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Fecha, hora y estadio según EPC Rugby (epcrugby.com, partidos de la Champions Cup). Los horarios pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Un partido fuera, visto en compañía",
          paras: [
            "Vivir fuera suele significar seguir los partidos a domicilio en una pantalla pequeña. Aquí puedes verlo con más gente de rugby: camisetas de Sale y el azul de Leinster en el mismo pub irlandés, con el ambiente mezclado de un sábado de Champions Cup.",
            "¿Has quedado con otros aficionados de Sale? «O'Connell St, Espoz y Mina 7, al lado de Sol» es fácil de encontrar para cualquiera que conozca el centro.",
          ],
        },
        {
          title: "Las 18:30, una tarde muy de Mánchester",
          paras: [
            "A la misma hora, 18:30 en Madrid, empieza el Manchester City–Chelsea de la Premier League. Varios partidos, varias pantallas: dinos en la barra que vienes por el rugby y pregunta en qué pantalla está.",
          ],
        },
        {
          title: "Antes del partido",
          paras: [
            "El sábado abrimos a las 16:00. Da tiempo a dar un paseo por el centro y tomar algo antes de las 18:30; y si quieres fútbol antes, el Liverpool–Leeds empieza a las 16:00.",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
        },
        {
          title: "Después del pitido final",
          paras: [
            "El sábado seguimos abiertos hasta las 03:30, así que, gane quien gane, no hay prisa: quédate a comentar el partido o sigue la noche por el centro.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/leinster-sale-champions-cup-sabado-sol", label: "Leinster–Sale: sábado de rugby irlandés en Sol" },
        { href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol", label: "El sábado 12 de diciembre hora a hora: rugby y Premier" },
        { href: "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol", label: "¿Primer partido de rugby? Leinster–Sale explicado" },
        { href: "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol", label: "Sábado: a qué hora llegar y después del partido" },
        { href: "/es/noticias/champions-cup-sabado-leinster-munster-sol", label: "Sábado de Champions Cup: Leinster 18:30 y Munster 21:00" },
        { href: "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol", label: "¿Juegas al rugby en Madrid? Leinster–Sale esta noche" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver deporte en Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/sale-sharks-fans-madrid-meeting-point-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en un sábado de rugby de Champions Cup",
    },
  },
};
