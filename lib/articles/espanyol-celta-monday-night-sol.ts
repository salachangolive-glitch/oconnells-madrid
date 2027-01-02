import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Espanyol v Celta Vigo, LaLiga J16:
 * Mon 14 Dec 2026, 21:00 Europe/Madrid, RCDE Stadium.
 * Kick-off from lib/fixtures 2026-12-14-espanyol-celta (laliga.com J16,
 * 2026-12-14T20:00:00Z = 21:00 Madrid, read 2026-12-07); broadcast not named on site.
 * Monday doors 18:00 (lib/venue HOURS, owner DG 3 Dec 2026).
 */
export const ESPANYOL_CELTA_MONDAY: MatchArticleData = {
  paths: {
    en: "/news/espanyol-celta-monday-night-sol",
    es: "/es/noticias/espanyol-celta-lunes-sol",
  },
  published: "2026-12-14T08:00:00+01:00",
  startDate: "2026-12-14T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Espanyol v Celta Vigo (LaLiga)",
  homeTeam: "Espanyol",
  awayTeam: "Celta Vigo",
  venue: "RCDE Stadium",
  venueLocality: "Cornellà de Llobregat",
  copy: {
    en: {
      title: "Espanyol v Celta, Mon 14 Dec 21:00: LaLiga live near Sol",
      description:
        "Espanyol v Celta Vigo, LaLiga, Monday 14 December 2026, 21:00 Madrid time at RCDE Stadium. Live on our screens at O'Connell St, Espoz y Mina 7, by Puerta del Sol. We open from 18:00.",
      eyebrow: "LaLiga · Monday 14 December 2026 · 21:00",
      h1: "Espanyol v Celta Vigo: Monday LaLiga from Cornellà",
      lead:
        "Espanyol welcome Celta Vigo to RCDE Stadium on Monday 14 December with a 21:00 Madrid kick-off. O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens, with doors open from 18:00.",
      screeningName: "Espanyol v Celta Vigo live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Espanyol v Celta Vigo, LaLiga",
            "Monday 14 December 2026, 21:00 Madrid time",
            "RCDE Stadium, Cornellà de Llobregat",
            "Broadcast: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 14 December. LaLiga times can move — check again on the day.",
        },
        {
          title: "Monday night in Sol",
          paras: [
            "Monday football starts on our agenda from 18:00: Serie A slots land first, then this LaLiga kick-off caps the evening.",
            "Perico and Celeste supporters in Madrid often gather in Sol before a late game — one Irish pub address keeps the group in one room.",
          ],
        },
        {
          title: "Same evening on the screens",
          paras: [
            "Atalanta v Genoa at 18:30 and Juventus v Monza at 20:45 are on the Monday fixture list if you want Italian football before Espanyol–Celta.",
            "Hull City v Tottenham Hotspur also kicks off at 21:00 — ask at the bar which feed is on which screen when games overlap.",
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
        href: "/es/noticias/espanyol-celta-lunes-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Interior of O'Connell St Irish pub with sports screens near Puerta del Sol",
    },
    es: {
      title: "Espanyol–Celta, lun 14 dic 21:00: LaLiga en directo en Sol",
      description:
        "Espanyol–Celta Vigo, LaLiga, lunes 14 de diciembre de 2026, 21:00 hora de Madrid en el RCDE Stadium. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol. Abrimos desde las 18:00.",
      eyebrow: "LaLiga · lunes 14 de diciembre de 2026 · 21:00",
      h1: "Espanyol–Celta: lunes de LaLiga desde Cornellà",
      lead:
        "El Espanyol recibe al Celta Vigo en el RCDE Stadium el lunes 14 de diciembre con saque a las 21:00 hora de Madrid. O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas, con puertas abiertas desde las 18:00.",
      screeningName: "Espanyol–Celta Vigo en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Espanyol–Celta Vigo, LaLiga",
            "Lunes 14 de diciembre de 2026, 21:00 hora de Madrid",
            "RCDE Stadium, Cornellà de Llobregat",
            "Emisión: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 14 de diciembre. Los horarios de LaLiga pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Lunes por la noche en Sol",
          paras: [
            "El lunes en nuestra Agenda empieza a las 18:00: primero llega Serie A y este partido de LaLiga cierra la noche.",
            "La afición perica y celeste en Madrid suele quedar en Sol antes de un partido tarde — una sola dirección de pub irlandés mantiene al grupo en la misma sala.",
          ],
        },
        {
          title: "Misma tarde en pantalla",
          paras: [
            "Atalanta–Genoa a las 18:30 y Juventus–Monza a las 20:45 están en la Agenda del lunes si quieres fútbol italiano antes del Espanyol–Celta.",
            "Hull City–Tottenham también arranca a las 21:00 — pregunta en barra qué señal va en cada pantalla si los partidos coinciden.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más desde O'Connell St",
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/location", label: "Ubicación y horario" },
      ],
      other: {
        href: "/news/espanyol-celta-monday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Interior del pub irlandés O'Connell St con pantallas deportivas junto a Sol",
    },
  },
};