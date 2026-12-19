import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Manchester City v Brentford, Premier League:
 * Sat 5 Dec 2026, 21:00 Europe/Madrid, Etihad Stadium.
 * Kick-off from lib/fixtures 2026-12-05-manchester-city-brentford (ESPN eng.1 401879214,
 * read 2026-12-05 agenda); channel not named on site.
 */
export const MANCHESTER_CITY_BRENTFORD: MatchArticleData = {
  paths: {
    en: "/news/manchester-city-brentford-saturday-night-sol",
    es: "/es/noticias/manchester-city-brentford-sabado-sol",
  },
  published: "2026-12-05T08:00:00+01:00",
  startDate: "2026-12-05T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Manchester City v Brentford (Premier League)",
  homeTeam: "Manchester City",
  awayTeam: "Brentford",
  venue: "Etihad Stadium",
  venueLocality: "Manchester",
  copy: {
    en: {
      title:
        "Man City v Brentford, Sat 5 Dec 21:00: Premier League at an Irish pub near Sol",
      description:
        "Manchester City v Brentford, Premier League, Saturday 5 December 2026, 21:00 Madrid time at the Etihad Stadium. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol.",
      eyebrow: "Premier League · Saturday 5 December 2026 · 21:00",
      h1: "Manchester City v Brentford: Saturday-night Premier from Manchester",
      lead:
        "City host Brentford at the Etihad on Saturday 5 December. In central Madrid, O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens from 21:00 Madrid time.",
      screeningName: "Manchester City v Brentford live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Manchester City v Brentford, Premier League",
            "Saturday 5 December 2026, 21:00 Madrid time",
            "Etihad Stadium, Manchester",
            "TV channel: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 5 December. Premier League times can move — check again on the day.",
        },
        {
          title: "A Saturday in Sol with a 21:00 whistle",
          paras: [
            "Saturday stacks Premier and LaLiga on our agenda from when we open through the late kick-offs. For City v Brentford, arrive with time if you want the pre-match pint before 21:00.",
            "No reservations — first come, first served. If another fixture shares the same hour, ask at the bar which feed is on each screen.",
          ],
        },
        {
          title: "More on the agenda",
          paras: [
            "The confirmed kick-offs on our What's On page are the ones we list as live screenings at the door — including Saturday and Sunday matches that fit our opening.",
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
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/manchester-city-brentford-sabado-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Sports screens inside O'Connell St Irish pub near Puerta del Sol on a Saturday night",
    },
    es: {
      title:
        "Man City–Brentford, sáb 5 dic 21:00: Premier en pub junto a Sol",
      description:
        "Manchester City–Brentford, Premier League, sábado 5 de diciembre de 2026, 21:00 hora de Madrid en el Etihad Stadium. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol.",
      eyebrow: "Premier League · sábado 5 de diciembre de 2026 · 21:00",
      h1: "Manchester City–Brentford: sábado noche de Premier desde Manchester",
      lead:
        "El City recibe al Brentford en el Etihad el sábado 5 de diciembre. En el centro de Madrid, O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas desde las 21:00 hora de Madrid.",
      screeningName:
        "Manchester City–Brentford en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Manchester City–Brentford, Premier League",
            "Sábado 5 de diciembre de 2026, 21:00 hora de Madrid",
            "Etihad Stadium, Manchester",
            "Cadena: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 5 de diciembre. Los horarios de la Premier pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Sábado en Sol con saque a las 21:00",
          paras: [
            "El sábado apila Premier y LaLiga en nuestra Agenda desde que abrimos hasta los partidos tardíos. Para el City–Brentford, llega con tiempo si quieres la previa en barra antes de las 21:00.",
            "Sin reservas — por orden de llegada. Si otro partido coincide a la misma hora, pregunta en barra qué señal va en cada pantalla.",
          ],
        },
        {
          title: "Más en la Agenda",
          paras: [
            "En nuestra Agenda solo figuran como emisión en la puerta los partidos confirmados que encajan con nuestro horario de fin de semana.",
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
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/manchester-city-brentford-saturday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas deportivas en O'Connell St junto a Sol un sábado por la noche",
    },
  },
};