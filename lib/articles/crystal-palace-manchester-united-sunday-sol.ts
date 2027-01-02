import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Crystal Palace v Manchester United, Premier League MW15:
 * Sun 13 Dec 2026, 20:00 Europe/Madrid, Selhurst Park (Palace home).
 * Kick-off from lib/fixtures 2026-12-13-manchester-united-crystal-palace
 * (footballapi.pulselive.com fixture 129066, 19:00 GMT = 20:00 CET,
 * read 2026-12-06); broadcast not named on site.
 * Sunday doors 16:00 (lib/venue HOURS, owner DG 3 Dec 2026).
 */
export const CRYSTAL_PALACE_MANCHESTER_UNITED: MatchArticleData = {
  paths: {
    en: "/news/crystal-palace-manchester-united-sunday-sol",
    es: "/es/noticias/crystal-palace-manchester-united-domingo-sol",
  },
  published: "2026-12-13T08:00:00+01:00",
  startDate: "2026-12-13T20:00:00+01:00",
  sport: "Football",
  sportsEventName: "Crystal Palace v Manchester United (Premier League)",
  homeTeam: "Crystal Palace",
  awayTeam: "Manchester United",
  venue: "Selhurst Park",
  venueLocality: "London",
  copy: {
    en: {
      title: "Crystal Palace v Man United, Sun 13 Dec 20:00: Premier League near Sol",
      description:
        "Crystal Palace v Manchester United, Premier League, Sunday 13 December 2026, 20:00 Madrid time at Selhurst Park. Live on our screens at O'Connell St, Espoz y Mina 7, by Puerta del Sol. We open from 16:00.",
      eyebrow: "Premier League · Sunday 13 December 2026 · 20:00",
      h1: "Crystal Palace v Manchester United: Sunday Premier League from Selhurst Park",
      lead:
        "Manchester United travel to Crystal Palace on Sunday 13 December with a 20:00 Madrid kick-off. O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows the match live on our screens, with doors open from 16:00.",
      screeningName: "Crystal Palace v Manchester United live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Crystal Palace v Manchester United, Premier League",
            "Sunday 13 December 2026, 20:00 Madrid time",
            "Selhurst Park, London",
            "Broadcast: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 13 December. Premier League times can move — check again on the day.",
        },
        {
          title: "Sunday evening in Sol",
          paras: [
            "A 20:00 kick-off fits a Sunday that already has Bundesliga and Premier League slots from 16:00, plus Serie A later — settle in early if you want the full run-up.",
            "United and Palace supporters in Madrid often meet in Sol before kick-off; one Irish pub address keeps the group together.",
          ],
        },
        {
          title: "Later the same night",
          paras: [
            "AC Milan v Napoli follows at 20:45 in our Serie A guide for the same Sunday.",
            "NFL Week 14 continues in Madrid time with the early window from 19:00 and late games after 22:00 — see our Sunday NFL plan if you are mixing codes.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/ac-milan-napoli-serie-a-sunday-sol", label: "AC Milan v Napoli Sunday guide" },
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14 Sunday plan" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch football in Sol" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/crystal-palace-manchester-united-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Interior of O'Connell St Irish pub with sports screens near Puerta del Sol",
    },
    es: {
      title: "Crystal Palace–Man United, dom 13 dic 20:00: Premier en Sol",
      description:
        "Crystal Palace–Manchester United, Premier League, domingo 13 de diciembre de 2026, 20:00 hora de Madrid en Selhurst Park. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol. Abrimos desde las 16:00.",
      eyebrow: "Premier League · domingo 13 de diciembre de 2026 · 20:00",
      h1: "Crystal Palace–Manchester United: domingo de Premier desde Londres",
      lead:
        "El Manchester United visita al Crystal Palace el domingo 13 de diciembre con saque a las 20:00 hora de Madrid. O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el partido en directo en nuestras pantallas, con puertas abiertas desde las 16:00.",
      screeningName: "Crystal Palace–Manchester United en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Crystal Palace–Manchester United, Premier League",
            "Domingo 13 de diciembre de 2026, 20:00 hora de Madrid",
            "Selhurst Park, Londres",
            "Emisión: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 13 de diciembre. Los horarios de la Premier pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Domingo por la noche en Sol",
          paras: [
            "Un saque a las 20:00 encaja con un domingo que ya lleva Bundesliga y Premier desde las 16:00, y Serie A después — llega con tiempo si quieres ver la previa.",
            "La afición del United y del Palace en Madrid suele quedar en Sol antes del pitido; una sola dirección de pub irlandés mantiene al grupo junto.",
          ],
        },
        {
          title: "Más tarde el mismo día",
          paras: [
            "El AC Milan–Napoli llega a las 20:45 en nuestra guía de Serie A del mismo domingo.",
            "La NFL semana 14 sigue en hora de Madrid con la franja temprana desde las 19:00 y partidos tardíos después de las 22:00 — mira el plan del domingo si mezclas deportes.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más desde O'Connell St",
      links: [
        { href: "/es/noticias/ac-milan-napoli-serie-a-domingo-sol", label: "Guía AC Milan–Napoli del domingo" },
        { href: "/es/noticias/nfl-semana-14-domingo-sol", label: "NFL semana 14, plan del domingo" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/location", label: "Ubicación y horario" },
      ],
      other: {
        href: "/news/crystal-palace-manchester-united-sunday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Interior del pub irlandés O'Connell St con pantallas deportivas junto a Puerta del Sol",
    },
  },
};