import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Real Zaragoza v Barcelona, Copa del Rey dieciseisavos:
 * Tue 15 Dec 2026, 21:00 Europe/Madrid, La Romareda.
 * Kick-off from lib/fixtures 2026-12-15-zaragoza-barcelona (rfef.es 4 Dec 2026,
 * read 2026-12-08); broadcast not named on site. Tuesday doors 18:00.
 */
export const ZARAGOZA_BARCELONA_TUESDAY: MatchArticleData = {
  paths: {
    en: "/news/zaragoza-barcelona-tuesday-night-sol",
    es: "/es/noticias/zaragoza-barcelona-martes-sol",
  },
  published: "2026-12-15T08:00:00+01:00",
  startDate: "2026-12-15T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Real Zaragoza v FC Barcelona (Copa del Rey)",
  homeTeam: "Real Zaragoza",
  awayTeam: "FC Barcelona",
  venue: "La Romareda",
  venueLocality: "Zaragoza",
  copy: {
    en: {
      title: "Zaragoza v Barcelona, Tue 15 Dec 21:00: Copa del Rey near Sol",
      description:
        "Real Zaragoza v FC Barcelona, Copa del Rey, Tuesday 15 December 2026, 21:00 Madrid time at La Romareda. Live on our screens at O'Connell St, Espoz y Mina 7, by Puerta del Sol. We open from 18:00.",
      eyebrow: "Copa del Rey · Tuesday 15 December 2026 · 21:00",
      h1: "Real Zaragoza v Barcelona: Tuesday Copa night from La Romareda",
      lead:
        "Barcelona travel to La Romareda on Tuesday 15 December for a Copa del Rey tie with a 21:00 Madrid kick-off. O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens, with doors open from 18:00.",
      screeningName: "Real Zaragoza v Barcelona live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Real Zaragoza v FC Barcelona, Copa del Rey",
            "Tuesday 15 December 2026, 21:00 Madrid time",
            "La Romareda, Zaragoza",
            "Broadcast: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 15 December. Copa times can move — check again on the day.",
        },
        {
          title: "Tuesday evening in Sol",
          paras: [
            "A 21:00 tie lands after Tuesday opening at 18:00 — enough time from the centre to settle in before the first whistle.",
            "Several Copa del Rey and Carabao Cup ties stack in the same window; ask at the bar which feed is on which screen if games overlap.",
          ],
        },
        {
          title: "Same night on the agenda",
          paras: [
            "Manchester City v Bradford City in the Carabao Cup quarter-finals also kicks off at 21:00 — see our full What's On list for the parallel Copa fixtures.",
            "Wednesday brings more Copa del Rey ties and Women's Champions League on the midweek agenda.",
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
        href: "/es/noticias/zaragoza-barcelona-martes-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Interior of O'Connell St Irish pub with sports screens near Puerta del Sol",
    },
    es: {
      title: "Zaragoza–Barcelona, mar 15 dic 21:00: Copa del Rey en Sol",
      description:
        "Real Zaragoza–FC Barcelona, Copa del Rey, martes 15 de diciembre de 2026, 21:00 hora de Madrid en La Romareda. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol. Abrimos desde las 18:00.",
      eyebrow: "Copa del Rey · martes 15 de diciembre de 2026 · 21:00",
      h1: "Real Zaragoza–Barcelona: martes de Copa desde La Romareda",
      lead:
        "El FC Barcelona visita La Romareda el martes 15 de diciembre en dieciseisavos de Copa del Rey, con saque a las 21:00 hora de Madrid. O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas, con puertas abiertas desde las 18:00.",
      screeningName: "Real Zaragoza–Barcelona en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Real Zaragoza–FC Barcelona, Copa del Rey",
            "Martes 15 de diciembre de 2026, 21:00 hora de Madrid",
            "La Romareda, Zaragoza",
            "Emisión: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 15 de diciembre. Los horarios de Copa pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Martes por la noche en Sol",
          paras: [
            "Un saque a las 21:00 encaja con la apertura del martes a las 18:00 — da tiempo a llegar al centro antes del pitido.",
            "Varios partidos de Copa del Rey y Carabao Cup coinciden en la misma franja; pregunta en barra qué señal va en cada pantalla si se solapan.",
          ],
        },
        {
          title: "La misma noche en la Agenda",
          paras: [
            "El Manchester City–Bradford City en cuartos de la Carabao Cup también arranca a las 21:00 — consulta la Agenda completa para el resto de Copas del martes.",
            "El miércoles suma más partidos de Copa y Champions femenina en la agenda entre semana.",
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
        href: "/news/zaragoza-barcelona-tuesday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Interior del pub irlandés O'Connell St con pantallas deportivas junto a Sol",
    },
  },
};