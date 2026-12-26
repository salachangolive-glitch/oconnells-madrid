import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Organic P0 18 Dec 2026 — Premier Boxing Day Saturday 26 December;
 * excludes Villa–Leeds 13:30 (not on agenda).
 */
export const PREMIER_BOXING_DAY_SATURDAY_26: MatchArticleData = {
  paths: {
    en: "/news/premier-league-boxing-day-saturday-26-december-sol",
    es: "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol",
  },
  published: "2026-12-18T08:00:00+01:00",
  startDate: "2026-12-26T21:00:00+01:00",
  sport: "Premier League",
  sportsEventName: "Premier League Boxing Day 2025",
  homeTeam: "Boxing Day",
  awayTeam: "Premier League",
  venue: "O'Connell St",
  venueLocality: "Madrid",
  heroImage: {
    src: "/images/boxing-day-2026-web.webp",
    width: 1600,
    height: 900,
  },
  copy: {
    en: {
      title: "Premier League Boxing Day Saturday 26 December near Sol",
      description:
        "Boxing Day Premier League at O'Connell St near Puerta del Sol: Hull v Liverpool 18:30 and Newcastle United v Manchester City 21:00 Madrid time Saturday 26 December 2026. Doors from 16:00.",
      eyebrow: "Saturday 26 December 2026 · Boxing Day · Sol",
      h1: "Premier League Boxing Day near Puerta del Sol",
      lead:
        "Boxing Day stacks two evening Premier League games we list on What's On. Saturday 26 December we open from 16:00 at Espoz y Mina 7 — kick-offs below are Madrid (CET). Early afternoon slots not on our agenda are omitted here.",
      screeningName: "Premier League Boxing Day Saturday 26 December 2026",
      sections: [
        {
          title: "Saturday 26 December — kick-offs we show (Madrid time)",
          list: [
            "18:30 — Hull City v Liverpool",
            "21:00 — Newcastle United v Manchester City",
          ],
          note: "13:30 Aston Villa v Leeds United is not on our Saturday agenda — doors stay 16:00 for the games above.",
        },
        {
          title: "Before and after",
          paras: [
            "If you are in Madrid for Christmas, pair this with our NFL Christmas Day guide for Friday 25 December.",
            "Walking from Sol takes under a minute once you know Espoz y Mina 7.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-christmas-day-friday-25-december-sol", label: "NFL Christmas Day Friday 25 December" },
        { href: "/news/christmas-lights-plans-near-sol", label: "Christmas lights plans near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Premier League Boxing Day on screen at pub near Sol",
    },
    es: {
      title: "Premier League Boxing Day sábado 26 de diciembre junto a Sol",
      description:
        "Premier League Boxing Day en O'Connell St junto a Sol: Hull–Liverpool 18:30 y Newcastle United–Manchester City 21:00 hora de Madrid el sábado 26 de diciembre de 2026. Puerta desde las 16:00.",
      eyebrow: "Sábado 26 de diciembre de 2026 · Boxing Day · Sol",
      h1: "Premier League Boxing Day junto a la Puerta del Sol",
      lead:
        "El Boxing Day concentra dos partidos de tarde-noche de Premier que figuran en nuestra Agenda. El sábado 26 de diciembre abrimos desde las 16:00 en Espoz y Mina 7 — saques en hora de Madrid (CET). Los mediodía que no están en agenda no aparecen aquí.",
      screeningName: "Premier League Boxing Day sábado 26 de diciembre 2026",
      sections: [
        {
          title: "Sábado 26 de diciembre — saques en pantalla (hora Madrid)",
          list: [
            "18:30 — Hull City–Liverpool",
            "21:00 — Newcastle United–Manchester City",
          ],
          note: "El Aston Villa–Leeds United de las 13:30 no está en nuestra agenda del sábado — la puerta sigue siendo 16:00 para los partidos de arriba.",
        },
        {
          title: "Antes y después",
          paras: [
            "Si estás en Madrid en Navidad, combina con la guía NFL del viernes 25 de diciembre.",
            "Desde Sol son menos de un minuto a pie hasta Espoz y Mina 7.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más en O'Connell St",
      links: [
        { href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol", label: "NFL día de Navidad viernes 25 de diciembre" },
        { href: "/es/noticias/planes-luces-navidad-junto-sol", label: "Planes tras las luces de Navidad en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/premier-league-boxing-day-saturday-26-december-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Premier League Boxing Day en pantalla en pub junto a Sol",
    },
  },
};