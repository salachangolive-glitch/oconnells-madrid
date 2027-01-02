import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Tottenham Hotspur v Fulham, Premier League MW13:
 * Thu 3 Dec 2026, 21:00 Europe/Madrid, Tottenham Hotspur Stadium.
 * Kick-off from lib/fixtures 2026-12-03-tottenham-fulham (ESPN eng.1 401878749,
 * read 2026-12-03); channel not named on site. Thursday doors 18:00–03:00.
 */
export const TOTTENHAM_FULHAM: MatchArticleData = {
  paths: {
    en: "/news/tottenham-fulham-thursday-night-sol",
    es: "/es/noticias/tottenham-fulham-jueves-sol",
  },
  published: "2026-12-03T08:00:00+01:00",
  startDate: "2026-12-03T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Tottenham Hotspur v Fulham (Premier League)",
  homeTeam: "Tottenham Hotspur",
  awayTeam: "Fulham",
  venue: "Tottenham Hotspur Stadium",
  venueLocality: "London",
  copy: {
    en: {
      title:
        "Tottenham v Fulham, Thu 3 Dec 21:00: Premier League at an Irish pub near Sol",
      description:
        "Tottenham v Fulham, Premier League matchweek 13, Thursday 3 December 2026, 21:00 Madrid time at Tottenham Hotspur Stadium. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol. Open from 18:00.",
      eyebrow: "Premier League · Thursday 3 December 2026 · 21:00",
      h1: "Tottenham v Fulham: Thursday Premier League from north London",
      lead:
        "Spurs host Fulham at Tottenham Hotspur Stadium on Thursday 3 December. If you are in central Madrid, O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens from 21:00 Madrid time. We open at 18:00 on Thursdays and stay open until 03:00.",
      screeningName: "Tottenham v Fulham live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Tottenham Hotspur v Fulham, Premier League, matchweek 13",
            "Thursday 3 December 2026, 21:00 Madrid time",
            "Tottenham Hotspur Stadium, London",
            "TV channel: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 3 December. Premier League times can move — check again on the day.",
        },
        {
          title: "Watch it near Puerta del Sol",
          paras: [
            "On Thursdays we open at 18:00, three hours before kick-off. Enough time for a drink and something from the kitchen before the Premier League starts at 21:00.",
            "No reservations and no tables held: first come, first served. On a busy London derby night in Sol it pays to arrive early and ask at the bar if several games overlap.",
          ],
        },
        {
          title: "After the final whistle",
          paras: [
            "We stay open until 03:00 on Thursday night, so you can stay for the post-match chat. The full confirmed schedule for the next seven days — with Madrid kick-offs — is on our What's On page.",
          ],
        },
        {
          title: "Opening hours",
          list: [
            "Monday to Thursday: 18:00–03:00",
            "Friday: 16:00–03:30",
            "Saturday: 16:00–03:30",
            "Sunday: 16:00–03:00",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/whats-on", label: "What's On" },
        { href: "/premier-league", label: "Premier League in Madrid" },
        { href: "/watch-football-madrid", label: "Watch football in Sol" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/tottenham-fulham-jueves-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Sports screens inside O'Connell St Irish pub near Puerta del Sol",
    },
    es: {
      title:
        "Tottenham–Fulham, jue 3 dic 21:00: Premier League en pub junto a Sol",
      description:
        "Tottenham–Fulham, Premier League jornada 13, jueves 3 de diciembre de 2026, 21:00 hora de Madrid en Tottenham Hotspur Stadium. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol. Abrimos a las 18:00.",
      eyebrow: "Premier League · jueves 3 de diciembre de 2026 · 21:00",
      h1: "Tottenham–Fulham: jueves de Premier desde el norte de Londres",
      lead:
        "Los Spurs reciben al Fulham en Tottenham Hotspur Stadium el jueves 3 de diciembre. Si estás en el centro de Madrid, O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas desde las 21:00 hora de Madrid. Los jueves abrimos a las 18:00 y cerramos a las 03:00.",
      screeningName:
        "Tottenham–Fulham en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Tottenham Hotspur–Fulham, Premier League, jornada 13",
            "Jueves 3 de diciembre de 2026, 21:00 hora de Madrid",
            "Tottenham Hotspur Stadium, Londres",
            "Cadena: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 3 de diciembre. Los horarios de la Premier pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Verlo junto a Puerta del Sol",
          paras: [
            "Los jueves abrimos a las 18:00, tres horas antes del saque. Tiempo de sobra para una copa y algo de la carta antes de que arranque la Premier a las 21:00.",
            "Sin reservas ni mesas bloqueadas: por orden de llegada. En una noche con partido de Londres en Sol conviene llegar pronto y preguntar en barra si coinciden varios encuentros.",
          ],
        },
        {
          title: "Después del pitido final",
          paras: [
            "El jueves seguimos abiertos hasta las 03:00, para quedarte charlando del partido. La agenda confirmada de los próximos siete días — con hora de Madrid — está en nuestra página de Agenda.",
          ],
        },
        {
          title: "Horario",
          list: [
            "Lun–jue: 18:00–03:00",
            "Vie: 16:00–03:30",
            "Sáb: 16:00–03:30",
            "Dom: 16:00–03:00",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/premier-league", label: "Premier League en Madrid" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/tottenham-fulham-thursday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas deportivas dentro del pub irlandés O'Connell St junto a Sol",
    },
  },
};