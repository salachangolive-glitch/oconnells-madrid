import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fifth angle for Leinster v Sale Sharks, Investec Champions Cup round 2 (T-1):
 * practical Saturday timeline — when to arrive, getting here from Sol station / Metro,
 * and the Saturday night after the match (open until 03:30).
 * Sat 12 Dec 2026, 18:30 Europe/Madrid (17:30Z), Laya Arena, Dublin.
 * Verified by Radar /workspace/radar/eventos-madrid-2026-12-10.md (epcrugby.com id 293332, 17:30Z).
 * Saturday hours 16:00–03:30 (lib/venue.ts HOURS.sat) — nothing announced before 16:00.
 * Transport facts from lib/venue.ts / location page: Sol L1/L2/L3 + Cercanías, Sevilla L2.
 * Channel not named. No reservations wording. O'Connell St only, no other bars.
 * Published 11 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const LEINSTER_SALE_ARRIVAL_AND_AFTER: MatchArticleData = {
  paths: {
    en: "/news/leinster-sale-saturday-arrival-and-after-sol",
    es: "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol",
  },
  published: "2026-12-11T10:30:00+01:00",
  startDate: "2026-12-12T18:30:00+01:00",
  sport: "Rugby union",
  sportsEventName: "Leinster v Sale Sharks (Investec Champions Cup)",
  homeTeam: "Leinster",
  awayTeam: "Sale Sharks",
  venue: "Laya Arena",
  venueLocality: "Dublin",
  copy: {
    en: {
      title: "Leinster v Sale, Saturday 18:30: when to arrive, how to get here and after the match",
      description:
        "Leinster v Sale Sharks, Champions Cup, Saturday 12 December 2026, 18:30 Madrid time. Doors 16:00 at O'Connell St, Espoz y Mina 7, less than a minute from Sol — and open until 03:30 after the final whistle.",
      eyebrow: "Investec Champions Cup · Saturday 12 December 2026 · 18:30 Madrid · arrival and after",
      h1: "Leinster v Sale on Saturday: when to arrive, how to get here from Sol, and the night after",
      lead:
        "Leinster host Sale Sharks in the Champions Cup on Saturday 12 December, kick-off 18:30 Madrid time. If you are watching in Madrid, here is the practical side: we open at 16:00, O'Connell St is at Espoz y Mina 7, less than a minute from Sol, and on Saturday we stay open until 03:30 — so the evening does not have to end with the final whistle. A fans' meeting point for both sets of supporters, with the match live on our screens.",
      screeningName: "Leinster v Sale Sharks live on screen at O'Connell St",
      sections: [
        {
          title: "Saturday at a glance (Madrid time)",
          list: [
            "16:00 — we open",
            "18:30 — Leinster v Sale Sharks kicks off (17:30 in Dublin and Manchester)",
            "Around 20:15 or a little later — final whistle, depending on stoppages",
            "03:30 — we close",
          ],
          note: "Date, kick-off and venue as listed by EPC Rugby (epcrugby.com, Champions Cup matches). Times can move — check again on the day.",
        },
        {
          title: "When to arrive",
          paras: [
            "Any time from 16:00. If you are meeting a group, aim to be here a while before 18:30 so everyone has found each other and has a drink in hand for kick-off.",
            "Other sport is on during Saturday evening too. Tell us at the bar you are here for Leinster v Sale and ask which screen has the rugby.",
          ],
        },
        {
          title: "Getting here from Sol",
          list: [
            "Metro or train to Sol station (Metro lines 1, 2 and 3, and Cercanías)",
            "Sevilla (Metro line 2) is one stop away and also a short walk",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south",
            "Number 7 has a red facade with gold O'CONNELL ST. lettering",
          ],
          note: "Meeting someone who does not know Madrid? \"O'Connell St, Espoz y Mina 7, just off Sol\" is all they need.",
        },
        {
          title: "After the final whistle",
          paras: [
            "On Saturday we are open until 03:30. Stay for the post-match talk, watch the highlights come in, or head out into the centre and come back later — we are a few steps from the square all night.",
            "Leinster blue or Sale shirts, everyone is welcome: an Irish pub in the middle of Madrid on a Champions Cup Saturday.",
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
        { href: "/news/leinster-sale-first-rugby-match-guide-sol", label: "First rugby match? Leinster v Sale explained" },
        { href: "/news/champions-cup-saturday-leinster-munster-sol", label: "Champions Cup Saturday: Leinster 18:30, Munster 21:00" },
        { href: "/news/leinster-sale-tonight-madrid-rugby-players-sol", label: "Play rugby in Madrid? Leinster v Sale tonight" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub on Calle de Espoz y Mina, next to Puerta del Sol, on a rugby Saturday",
    },
    es: {
      title: "Leinster–Sale, sábado 18:30: a qué hora llegar, cómo venir y después del partido",
      description:
        "Leinster–Sale Sharks, Champions Cup, sábado 12 de diciembre de 2026, 18:30 hora de Madrid. Abrimos a las 16:00 en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol, y seguimos abiertos hasta las 03:30.",
      eyebrow: "Investec Champions Cup · sábado 12 de diciembre de 2026 · 18:30 Madrid · llegada y después",
      h1: "Leinster–Sale el sábado: a qué hora llegar, cómo venir desde Sol y la noche de después",
      lead:
        "Leinster recibe a Sale Sharks en la Champions Cup el sábado 12 de diciembre, a las 18:30 hora de Madrid. Si lo vas a ver en Madrid, esto es lo práctico: abrimos a las 16:00, O'Connell St está en Espoz y Mina 7, a menos de un minuto de Sol, y el sábado seguimos abiertos hasta las 03:30, así que la tarde no tiene por qué acabar con el pitido final. Punto de encuentro para las dos aficiones, con el partido en directo en nuestras pantallas.",
      screeningName: "Leinster–Sale Sharks en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El sábado de un vistazo (hora de Madrid)",
          list: [
            "16:00 — abrimos",
            "18:30 — empieza el Leinster–Sale Sharks (17:30 en Dublín y en Mánchester)",
            "Hacia las 20:15 o algo después — pitido final, según las interrupciones",
            "03:30 — cerramos",
          ],
          note: "Fecha, hora y estadio según EPC Rugby (epcrugby.com, partidos de la Champions Cup). Los horarios pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "A qué hora llegar",
          paras: [
            "Cuando quieras a partir de las 16:00. Si quedas con un grupo, conviene venir un rato antes de las 18:30 para que todo el mundo se haya encontrado y tenga algo en la mano al empezar.",
            "El sábado por la tarde también hay otros deportes. Dinos en la barra que vienes por el Leinster–Sale y pregunta en qué pantalla está el rugby.",
          ],
        },
        {
          title: "Cómo llegar desde Sol",
          list: [
            "Metro o tren hasta la estación de Sol (Metro líneas 1, 2 y 3, y Cercanías)",
            "Sevilla (Metro línea 2) está a una parada y también a un paseo corto",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur",
            "El número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
          note: "¿Quedas con alguien que no conoce Madrid? Con «O'Connell St, Espoz y Mina 7, al lado de Sol» le basta.",
        },
        {
          title: "Después del pitido final",
          paras: [
            "El sábado estamos abiertos hasta las 03:30. Quédate a comentar el partido, mira los resúmenes o sal a dar una vuelta por el centro y vuelve más tarde: estamos a dos pasos de la plaza toda la noche.",
            "Con el azul de Leinster o la camiseta de Sale, todo el mundo es bienvenido: un pub irlandés en pleno centro de Madrid en un sábado de Champions Cup.",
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
        { href: "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol", label: "¿Primer partido de rugby? Leinster–Sale explicado" },
        { href: "/es/noticias/champions-cup-sabado-leinster-munster-sol", label: "Sábado de Champions Cup: Leinster 18:30 y Munster 21:00" },
        { href: "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol", label: "¿Juegas al rugby en Madrid? Leinster–Sale esta noche" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/leinster-sale-saturday-arrival-and-after-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés en la calle de Espoz y Mina, junto a la Puerta del Sol, en un sábado de rugby",
    },
  },
};
