import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Arsenal v Real Madrid, UEFA Champions League MD6:
 * Wed 9 Dec 2026, 21:00 Europe/Madrid, Arsenal Stadium.
 * Kick-off from lib/fixtures 2026-12-09-arsenal-realmadrid (UEFA 2049653,
 * read 2026-12-01); channel not named. Live on our screens (Wednesday, doors 18:00).
 */
export const ARSENAL_REAL_MADRID: MatchArticleData = {
  paths: {
    en: "/news/arsenal-real-madrid-wednesday-night-sol",
    es: "/es/noticias/arsenal-real-madrid-miercoles-sol",
  },
  published: "2026-12-09T08:00:00+01:00",
  startDate: "2026-12-09T21:00:00+01:00",
  sport: "Football",
  sportsEventName: "Arsenal v Real Madrid (UEFA Champions League)",
  homeTeam: "Arsenal",
  awayTeam: "Real Madrid",
  venue: "Arsenal Stadium",
  venueLocality: "London",
  copy: {
    en: {
      title:
        "Arsenal v Real Madrid, Wed 9 Dec 21:00: Champions League live near Sol",
      description:
        "Arsenal v Real Madrid, UEFA Champions League, Wednesday 9 December 2026, 21:00 Madrid time at Arsenal Stadium. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol.",
      eyebrow: "UEFA Champions League · Wednesday 9 December 2026 · 21:00 · matchday 6",
      h1: "Arsenal v Real Madrid: Wednesday Champions League on our screens in Sol",
      lead:
        "Real Madrid are in London for Arsenal on Wednesday 9 December at 21:00 Madrid time. In the centre of Madrid itself, O'Connell St — Irish pub at Calle de Espoz y Mina 7, less than a minute from Puerta del Sol — shows the tie live on our screens from kick-off. Meet madridistas here before you follow the away leg or stay in Sol for the whole 90 minutes.",
      screeningName: "Arsenal v Real Madrid live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Arsenal v Real Madrid, UEFA Champions League, league phase, matchday 6",
            "Wednesday 9 December 2026, 21:00 Madrid time",
            "Arsenal Stadium, London",
          ],
          note: "Kick-off and venue as on the UEFA match page (uefa.com/uefachampionsleague/match/2049653/). Times can move — check again on the day.",
        },
        {
          title: "Wednesday night in Sol (21:00 fits the published hours)",
          paras: [
            "Mon–Thu we open at 18:00 and stay open until 03:00, so a 21:00 kick-off sits comfortably inside the night. Settle at Espoz y Mina 7 with food or a pint while the Emirates builds up.",
            "When the whistle goes in north London, the same room in Madrid is still on our screens — live on our screens from the first pass.",
            "After full time, the bar stays open for the debrief without rushing for the last metro.",
          ],
          note: "This page is only for Arsenal v Real Madrid. Other Champions League fixtures on 9 December are listed on What's On.",
        },
        {
          title: "Screens and room",
          paras: [
            "O'Connell St is one independent sports pub by Sol, not a street-side stadium feed. If another kick-off overlaps, ask at the bar which signal is on each screen.",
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
        href: "/es/noticias/arsenal-real-madrid-miercoles-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St sports screens on a Champions League Wednesday near Puerta del Sol",
    },
    es: {
      title:
        "Arsenal–Real Madrid, mié 9 dic 21:00: Champions en directo en Sol",
      description:
        "Arsenal–Real Madrid, Champions League, miércoles 9 de diciembre de 2026, 21:00 hora de Madrid en Arsenal Stadium. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol.",
      eyebrow: "UEFA Champions League · miércoles 9 de diciembre de 2026 · 21:00 · jornada 6",
      h1: "Arsenal–Real Madrid: miércoles de Champions en nuestras pantallas junto a Sol",
      lead:
        "El Real Madrid juega en Londres contra el Arsenal el miércoles 9 de diciembre a las 21:00 hora de Madrid. Si te quedas en el centro, O'Connell St — pub irlandés en Calle de Espoz y Mina 7, a menos de un minuto de Puerta del Sol — emite el partido en directo en nuestras pantallas desde el saque. Queda aquí el grupo antes de seguir el partido fuera o míralo entero sin salir de Sol.",
      screeningName: "Arsenal–Real Madrid en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Arsenal–Real Madrid, UEFA Champions League, fase de liga, jornada 6",
            "Miércoles 9 de diciembre de 2026, 21:00 hora de Madrid",
            "Arsenal Stadium, Londres",
          ],
          note: "Hora y estadio según la ficha UEFA (uefa.com/uefachampionsleague/match/2049653/). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "Miércoles en Sol (las 21:00 entran en el horario publicado)",
          paras: [
            "De lunes a jueves abrimos a las 18:00 y cerramos a las 03:00; el saque de las 21:00 cae dentro de la noche. Acomódate en Espoz y Mina 7 con tiempo para cenar o una copa mientras calienta el Emirates.",
            "Cuando piten en Londres, la misma sala en Madrid sigue el encuentro en directo en nuestras pantallas.",
            "Al acabar, la barra permanece abierta para comentar el partido sin correr al último metro.",
          ],
          note: "Esta guía es solo el Arsenal–Real Madrid. Otros partidos de Champions del 9 de diciembre van aparte en la Agenda.",
        },
        {
          title: "Pantallas y ambiente",
          paras: [
            "O'Connell St es un pub deportivo independiente junto a Sol. Si coinciden otros partidos, pregunta en barra qué señal va en cada pantalla.",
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
        href: "/news/arsenal-real-madrid-wednesday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas de O'Connell St un miércoles de Champions junto a Puerta del Sol",
    },
  },
};