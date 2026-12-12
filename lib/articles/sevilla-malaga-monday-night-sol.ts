import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Sevilla v Málaga, LaLiga:
 * Mon 7 Dec 2026, 21:00 Europe/Madrid, Ramón Sánchez-Pizjuán.
 * Kick-off from lib/fixtures 2026-12-07-sevilla-malaga (esp.1 ESPN 401882778,
 * read 2026-12-07 agenda); channel not named on site.
 */
export const SEVILLA_MALAGA: MatchArticleData = {
  paths: {
    en: "/news/sevilla-malaga-monday-night-sol",
    es: "/es/noticias/sevilla-malaga-lunes-sol",
  },
  published: "2026-12-07T08:00:00+01:00",
  startDate: "2026-12-07T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Sevilla v Málaga (LaLiga)",
  homeTeam: "Sevilla",
  awayTeam: "Málaga",
  venue: "Ramón Sánchez-Pizjuán",
  venueLocality: "Seville",
  copy: {
    en: {
      title:
        "Sevilla v Málaga, Mon 7 Dec 21:00: Andalusian derby near Sol",
      description:
        "Sevilla v Málaga, LaLiga, Monday 7 December 2026, 21:00 Madrid time at the Ramón Sánchez-Pizjuán. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol.",
      eyebrow: "LaLiga · Monday 7 December 2026 · 21:00 · Seville",
      h1: "Sevilla v Málaga: Monday-night Andalusian derby from the Pizjuán",
      lead:
        "Sevilla host Málaga at the Ramón Sánchez-Pizjuán on Monday 7 December. In central Madrid, O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens from 21:00 Madrid time.",
      screeningName: "Sevilla v Málaga live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Sevilla v Málaga, LaLiga",
            "Monday 7 December 2026, 21:00 Madrid time",
            "Ramón Sánchez-Pizjuán, Seville",
            "TV channel: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 7 December. LaLiga times can move — check again on the day.",
        },
        {
          title: "Monday night in Sol",
          paras: [
            "An Andalusian derby on a Monday lands late on the agenda: enough time after work to reach Espoz y Mina 7 before the 21:00 kick-off.",
            "No reservations — first come, first served. If Champions League fixtures share the week, ask at the bar which feed is on each screen.",
          ],
        },
        {
          title: "This week on the screens",
          paras: [
            "Tuesday and Wednesday bring Champions League nights on our What's On list — check the page for confirmed kick-offs after the Sevilla–Málaga match.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch football in Sol" },
        { href: "/champions-league", label: "Champions League in Madrid" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/sevilla-malaga-lunes-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub screens near Puerta del Sol on a Monday evening",
    },
    es: {
      title:
        "Sevilla–Málaga, lun 7 dic 21:00: derbi andaluz en Sol",
      description:
        "Sevilla–Málaga, LaLiga, lunes 7 de diciembre de 2026, 21:00 hora de Madrid en el Ramón Sánchez-Pizjuán. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol.",
      eyebrow: "LaLiga · lunes 7 de diciembre de 2026 · 21:00 · Sevilla",
      h1: "Sevilla–Málaga: lunes noche de derbi andaluz desde el Pizjuán",
      lead:
        "El Sevilla recibe al Málaga en el Ramón Sánchez-Pizjuán el lunes 7 de diciembre. En el centro de Madrid, O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas desde las 21:00 hora de Madrid.",
      screeningName: "Sevilla–Málaga en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Sevilla–Málaga, LaLiga",
            "Lunes 7 de diciembre de 2026, 21:00 hora de Madrid",
            "Ramón Sánchez-Pizjuán, Sevilla",
            "Cadena: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 7 de diciembre. Los horarios de LaLiga pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Lunes por la noche en Sol",
          paras: [
            "Un derbi andaluz en lunes encaja tarde en la Agenda: da tiempo a llegar a Espoz y Mina 7 después del día antes del saque a las 21:00.",
            "Sin reservas — por orden de llegada. Si en la misma semana hay Champions, pregunta en barra qué señal va en cada pantalla.",
          ],
        },
        {
          title: "La semana en pantalla",
          paras: [
            "El martes y el miércoles traen noches de Champions en nuestra Agenda — consulta los partidos confirmados después del Sevilla–Málaga.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/champions-league", label: "Champions en Madrid" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/sevilla-malaga-monday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas del pub irlandés O'Connell St junto a Sol un lunes por la noche",
    },
  },
};