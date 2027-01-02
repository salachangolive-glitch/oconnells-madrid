import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Espanyol v Alavés, LaLiga:
 * Fri 4 Dec 2026, 21:00 Europe/Madrid, RCDE Stadium.
 * Kick-off from lib/fixtures 2026-12-04-espanyol-alaves (esp.1 ESPN 401882786,
 * read 2026-12-04 agenda); channel not named on site. Friday doors 16:00.
 */
export const ESPANYOL_ALAVES: MatchArticleData = {
  paths: {
    en: "/news/espanyol-alaves-friday-night-sol",
    es: "/es/noticias/espanyol-alaves-viernes-sol",
  },
  published: "2026-12-04T08:00:00+01:00",
  startDate: "2026-12-04T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Espanyol v Alavés (LaLiga)",
  homeTeam: "Espanyol",
  awayTeam: "Alavés",
  venue: "RCDE Stadium",
  venueLocality: "Cornellà de Llobregat",
  copy: {
    en: {
      title:
        "Espanyol v Alavés, Fri 4 Dec 21:00: LaLiga at an Irish pub near Sol",
      description:
        "Espanyol v Alavés, LaLiga, Friday 4 December 2026, 21:00 Madrid time at RCDE Stadium. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol.",
      eyebrow: "LaLiga · Friday 4 December 2026 · 21:00",
      h1: "Espanyol v Alavés: Friday LaLiga from Cornellà",
      lead:
        "Espanyol host Alavés at RCDE Stadium on Friday 4 December. In central Madrid, O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens from 21:00 Madrid time.",
      screeningName: "Espanyol v Alavés live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Espanyol v Alavés, LaLiga",
            "Friday 4 December 2026, 21:00 Madrid time",
            "RCDE Stadium, Cornellà de Llobregat",
            "TV channel: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 4 December. LaLiga times can move — check again on the day.",
        },
        {
          title: "Watch it near Puerta del Sol",
          paras: [
            "Friday LaLiga fits a late kick-off in Sol: settle in before 21:00 if you want the full build-up.",
            "No reservations — first come, first served. If several games overlap, ask at the bar which feed is on the screens.",
          ],
        },
        {
          title: "What's On this week",
          paras: [
            "The confirmed kick-offs on our What's On page are the ones we list as live screenings at the door — including weekend games that fit when we are open.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch football in Sol" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/espanyol-alaves-viernes-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Interior of O'Connell St Irish pub with sports screens near Puerta del Sol",
    },
    es: {
      title:
        "Espanyol–Alavés, vie 4 dic 21:00: LaLiga en pub junto a Sol",
      description:
        "Espanyol–Alavés, LaLiga, viernes 4 de diciembre de 2026, 21:00 hora de Madrid en el RCDE Stadium. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol.",
      eyebrow: "LaLiga · viernes 4 de diciembre de 2026 · 21:00",
      h1: "Espanyol–Alavés: viernes de LaLiga desde Cornellà",
      lead:
        "El Espanyol recibe al Alavés en el RCDE Stadium el viernes 4 de diciembre. En el centro de Madrid, O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas desde las 21:00 hora de Madrid.",
      screeningName:
        "Espanyol–Alavés en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Espanyol–Alavés, LaLiga",
            "Viernes 4 de diciembre de 2026, 21:00 hora de Madrid",
            "RCDE Stadium, Cornellà de Llobregat",
            "Cadena: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 4 de diciembre. Los horarios de LaLiga pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Verlo junto a Puerta del Sol",
          paras: [
            "LaLiga vespertina encaja con un viernes en Sol: llega con tiempo si quieres el previo completo antes de las 21:00.",
            "Sin reservas — por orden de llegada. Si coinciden varios partidos, pregunta en barra qué señal está en las pantallas.",
          ],
        },
        {
          title: "Agenda de la semana",
          paras: [
            "En nuestra Agenda aparecen los partidos confirmados que listamos como emisión en la puerta.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/espanyol-alaves-friday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Interior del pub irlandés O'Connell St con pantallas deportivas junto a Sol",
    },
  },
};