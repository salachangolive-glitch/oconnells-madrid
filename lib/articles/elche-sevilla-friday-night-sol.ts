import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Elche v Sevilla, LaLiga J16:
 * Fri 11 Dec 2026, 21:00 Europe/Madrid, Estadio Martínez Valero.
 * Kick-off from lib/fixtures 2026-12-11-elche-sevilla (esp.1 ESPN 401882773,
 * 2026-12-11T20:00Z = 21:00 Madrid, read 2026-12-11); broadcast not named on site.
 * Friday doors 16:00 (lib/venue HOURS).
 */
export const ELCHE_SEVILLA: MatchArticleData = {
  paths: {
    en: "/news/elche-sevilla-friday-night-sol",
    es: "/es/noticias/elche-sevilla-viernes-sol",
  },
  published: "2026-12-11T08:00:00+01:00",
  startDate: "2026-12-11T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Elche v Sevilla (LaLiga)",
  homeTeam: "Elche",
  awayTeam: "Sevilla",
  venue: "Estadio Martínez Valero",
  venueLocality: "Elche",
  copy: {
    en: {
      title: "Elche v Sevilla, Fri 11 Dec 21:00: LaLiga live near Puerta del Sol",
      description:
        "Elche v Sevilla, LaLiga, Friday 11 December 2026, 21:00 Madrid time at Estadio Martínez Valero. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol. We open from 16:00.",
      eyebrow: "LaLiga · Friday 11 December 2026 · 21:00",
      h1: "Elche v Sevilla: Friday LaLiga from the Valero",
      lead:
        "Elche welcome Sevilla to Estadio Martínez Valero on Friday 11 December. In central Madrid, O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens from 21:00 Madrid time, with the doors open from 16:00.",
      screeningName: "Elche v Sevilla live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Elche v Sevilla, LaLiga",
            "Friday 11 December 2026, 21:00 Madrid time",
            "Estadio Martínez Valero, Elche",
            "Broadcast: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 11 December. LaLiga times can move — check again on the day.",
        },
        {
          title: "Watch it near Puerta del Sol",
          paras: [
            "A 21:00 Friday kick-off suits Sol: you can settle in after work with time before the first whistle.",
            "If several games overlap on the screens, ask at the bar which feed is showing Elche v Sevilla.",
          ],
        },
        {
          title: "Saturday on the agenda",
          paras: [
            "Our Saturday 12 December guide rounds up rugby Champions Cup and Premier League kick-offs that fit weekend opening from 16:00 — see the link below.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/saturday-12-december-rugby-premier-league-sol", label: "Saturday 12 December hour by hour" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch football in Sol" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/elche-sevilla-viernes-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Interior of O'Connell St Irish pub with sports screens near Puerta del Sol",
    },
    es: {
      title: "Elche–Sevilla, vie 11 dic 21:00: LaLiga en directo junto a Sol",
      description:
        "Elche–Sevilla, LaLiga, viernes 11 de diciembre de 2026, 21:00 hora de Madrid en el Estadio Martínez Valero. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol. Abrimos desde las 16:00.",
      eyebrow: "LaLiga · viernes 11 de diciembre de 2026 · 21:00",
      h1: "Elche–Sevilla: viernes de LaLiga desde Elche",
      lead:
        "El Elche recibe al Sevilla en el Estadio Martínez Valero el viernes 11 de diciembre. En el centro de Madrid, O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas desde las 21:00 hora de Madrid, con puertas abiertas desde las 16:00.",
      screeningName: "Elche–Sevilla en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Elche–Sevilla, LaLiga",
            "Viernes 11 de diciembre de 2026, 21:00 hora de Madrid",
            "Estadio Martínez Valero, Elche",
            "Emisión: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 11 de diciembre. Los horarios de LaLiga pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Verlo junto a Puerta del Sol",
          paras: [
            "Un viernes a las 21:00 encaja con Sol: puedes instalarte tras el trabajo con margen antes del pitido inicial.",
            "Si coinciden varios partidos en pantalla, pregunta en barra qué señal lleva Elche–Sevilla.",
          ],
        },
        {
          title: "El sábado en la Agenda",
          paras: [
            "Nuestra guía del sábado 12 de diciembre recoge rugby Champions Cup y Premier League con horarios que encajan con la apertura de fin de semana desde las 16:00 — enlace abajo.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol", label: "Sábado 12 de diciembre hora a hora" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/elche-sevilla-friday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Interior del pub irlandés O'Connell St con pantallas deportivas junto a Sol",
    },
  },
};