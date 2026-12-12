import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Barcelona v Manchester City, UEFA Champions League MD6:
 * Tue 8 Dec 2026, 21:00 Europe/Madrid, Camp Nou.
 * Kick-off from lib/fixtures 2026-12-08-barcelona-mancity (UEFA 2049644,
 * read 2026-12-08); channel not named. Live screening at O'Connell St (Tuesday).
 */
export const BARCELONA_MANCHESTER_CITY: MatchArticleData = {
  paths: {
    en: "/news/barcelona-manchester-city-tuesday-night-sol",
    es: "/es/noticias/barcelona-manchester-city-martes-sol",
  },
  published: "2026-12-08T08:00:00+01:00",
  startDate: "2026-12-08T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "FC Barcelona v Manchester City (UEFA Champions League)",
  homeTeam: "Barcelona",
  awayTeam: "Manchester City",
  venue: "Camp Nou",
  venueLocality: "Barcelona",
  copy: {
    en: {
      title:
        "Barcelona v Man City, Tue 8 Dec 21:00: Champions League live near Sol",
      description:
        "Barcelona v Manchester City, UEFA Champions League, Tuesday 8 December 2026, 21:00 Madrid time at Camp Nou. Watch live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol.",
      eyebrow: "UEFA Champions League · Tuesday 8 December 2026 · 21:00 · matchday 6",
      h1: "Barcelona v Manchester City: Tuesday Champions League on our screens in Sol",
      lead:
        "Barça host Manchester City at Camp Nou on Tuesday 8 December at 21:00 Madrid time. You do not need to leave the centre to follow it: O'Connell St, an Irish pub at Calle de Espoz y Mina 7 by Puerta del Sol, shows the match live on our screens from kick-off.",
      screeningName: "Barcelona v Manchester City live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "FC Barcelona v Manchester City, UEFA Champions League, league phase, matchday 6",
            "Tuesday 8 December 2026, 21:00 Madrid time",
            "Camp Nou, Barcelona",
            "TV channel: not named on our What's On listing",
          ],
          note: "Kick-off and venue as on the UEFA match page (uefa.com/uefachampionsleague/match/2049644/). Times can move — check again on the day.",
        },
        {
          title: "Watch it in Sol before and after 21:00",
          paras: [
            "Tuesday European nights suit a late kick-off in the centre: settle in at Espoz y Mina 7 with time for food or a pint before Barcelona and City walk out in Catalonia.",
            "When the match ends, the same room stays open for the post-match chat. Published opening hours are on our Location page.",
          ],
          note: "This guide is only for Barcelona v Manchester City. Other UEFA fixtures this week are listed separately on What's On.",
        },
        {
          title: "Screens and sound",
          paras: [
            "O'Connell St is one independent room near Sol — not a stadium feed on the street. If another game overlaps, ask at the bar which signal is on each screen.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/whats-on", label: "What's On" },
        { href: "/champions-league", label: "Champions League in Madrid" },
        { href: "/watch-football-madrid", label: "Watch football in Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/barcelona-manchester-city-martes-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub sports screens by Puerta del Sol on a Champions League Tuesday",
    },
    es: {
      title:
        "Barcelona–Man City, mar 8 dic 21:00: Champions en directo en Sol",
      description:
        "Barcelona–Manchester City, Champions League, martes 8 de diciembre de 2026, 21:00 hora de Madrid en el Camp Nou. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol.",
      eyebrow: "UEFA Champions League · martes 8 de diciembre de 2026 · 21:00 · jornada 6",
      h1: "Barcelona–Manchester City: martes de Champions en pantalla junto a Sol",
      lead:
        "El Barça recibe al Manchester City en el Camp Nou el martes 8 de diciembre a las 21:00 hora de Madrid. No hace falta salir del centro para seguirlo: O'Connell St, pub irlandés en Calle de Espoz y Mina 7 junto a Puerta del Sol, pone el partido en directo en nuestras pantallas desde el saque.",
      screeningName:
        "Barcelona–Manchester City en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "FC Barcelona–Manchester City, UEFA Champions League, fase de liga, jornada 6",
            "Martes 8 de diciembre de 2026, 21:00 hora de Madrid",
            "Camp Nou, Barcelona",
            "Cadena: sin nombre en nuestra Agenda",
          ],
          note: "Hora y estadio según la ficha UEFA (uefa.com/uefachampionsleague/match/2049644/). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "Verlo en Sol antes y después de las 21:00",
          paras: [
            "Los martes europeos encajan con un saque tardío en el centro: acomódate en Espoz y Mina 7 con tiempo para cenar o una copa antes de que salgan Barça y City en Cataluña.",
            "Al terminar, la misma sala sigue abierta para comentar el partido. El horario publicado está en la página de ubicación.",
          ],
          note: "Esta guía es solo el Barcelona–Manchester City. Otros partidos de la UEFA esta semana van aparte en la Agenda.",
        },
        {
          title: "Pantallas y ambiente",
          paras: [
            "O'Connell St es una sala independiente junto a Sol. Si coinciden otros partidos, pregunta en barra qué señal va en cada pantalla.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/champions-league", label: "Champions en Madrid" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/barcelona-manchester-city-tuesday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas deportivas en O'Connell St junto a Sol un martes de Champions",
    },
  },
};