import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Tottenham Hotspur v Arsenal, Premier League:
 * Sun 6 Dec 2026, 17:30 Europe/Madrid, Tottenham Hotspur Stadium.
 * Kick-off from lib/fixtures 2026-12-06-tottenham-hotspur-arsenal (ESPN eng.1 401879209,
 * read 2026-12-06 agenda); channel not named on site.
 */
export const TOTTENHAM_ARSENAL: MatchArticleData = {
  paths: {
    en: "/news/tottenham-arsenal-sunday-afternoon-sol",
    es: "/es/noticias/tottenham-arsenal-domingo-sol",
  },
  published: "2026-12-06T08:00:00+01:00",
  startDate: "2026-12-06T17:30:00+01:00",
  sport: "Football",
  sportsEventName: "Tottenham Hotspur v Arsenal (Premier League)",
  homeTeam: "Tottenham Hotspur",
  awayTeam: "Arsenal",
  venue: "Tottenham Hotspur Stadium",
  venueLocality: "London",
  copy: {
    en: {
      title:
        "Spurs v Arsenal, Sun 6 Dec 17:30: north London derby near Sol",
      description:
        "Tottenham Hotspur v Arsenal, Premier League, Sunday 6 December 2026, 17:30 Madrid time at Tottenham Hotspur Stadium. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol.",
      eyebrow: "Premier League · Sunday 6 December 2026 · 17:30 · north London derby",
      h1: "Tottenham v Arsenal: Sunday north London derby from White Hart Lane",
      lead:
        "Spurs and Arsenal meet at the Tottenham Hotspur Stadium on Sunday 6 December at 17:30 Madrid time. Whether you follow the Gunners or Spurs, O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the derby live on our screens in central Madrid.",
      screeningName: "Tottenham v Arsenal live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Tottenham Hotspur v Arsenal, Premier League",
            "Sunday 6 December 2026, 17:30 Madrid time",
            "Tottenham Hotspur Stadium, London",
            "TV channel: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 6 December. Premier League times can move — check again on the day.",
        },
        {
          title: "Derby Sunday in Sol",
          paras: [
            "North London derbies draw a mixed room: away colours and neutral Premier fans share the same bar. On a busy Sunday afternoon slot, arrive early if you want a clear view before 17:30.",
            "No reservations — first come, first served. If LaLiga and Premier overlap on the clocks, ask at the bar which feed is on each screen.",
          ],
        },
        {
          title: "Sunday on the agenda",
          paras: [
            "Our What's On page lists confirmed kick-offs that fit Sunday opening — the full weekend stack is there alongside today's derby.",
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
        href: "/es/noticias/tottenham-arsenal-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Crowded sports bar atmosphere at O'Connell St Irish pub near Puerta del Sol",
    },
    es: {
      title:
        "Spurs–Arsenal, dom 6 dic 17:30: derbi del norte en Sol",
      description:
        "Tottenham Hotspur–Arsenal, Premier League, domingo 6 de diciembre de 2026, 17:30 hora de Madrid en Tottenham Hotspur Stadium. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol.",
      eyebrow: "Premier League · domingo 6 de diciembre de 2026 · 17:30 · derbi del norte de Londres",
      h1: "Tottenham–Arsenal: domingo de derbi desde el norte de Londres",
      lead:
        "Spurs y Arsenal se ven en el Tottenham Hotspur Stadium el domingo 6 de diciembre a las 17:30 hora de Madrid. Seas del Arsenal o del Tottenham, O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el derbi en directo en nuestras pantallas en el centro.",
      screeningName:
        "Tottenham–Arsenal en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Tottenham Hotspur–Arsenal, Premier League",
            "Domingo 6 de diciembre de 2026, 17:30 hora de Madrid",
            "Tottenham Hotspur Stadium, Londres",
            "Cadena: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 6 de diciembre. Los horarios de la Premier pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Domingo de derbi en Sol",
          paras: [
            "Los derbis del norte de Londres llenan la sala: camisetas visitantes y neutrales de la Premier comparten barra. En un domingo con saque a las 17:30, llega pronto si quieres sitio cómodo.",
            "Sin reservas — por orden de llegada. Si LaLiga y Premier coinciden en el reloj, pregunta en barra qué señal va en cada pantalla.",
          ],
        },
        {
          title: "Domingo en la Agenda",
          paras: [
            "En nuestra Agenda figuran los partidos confirmados que encajan con la apertura dominical — el resto del fin de semana va en el mismo listado.",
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
        href: "/news/tottenham-arsenal-sunday-afternoon-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Ambiente de bar deportivo en O'Connell St junto a Puerta del Sol",
    },
  },
};