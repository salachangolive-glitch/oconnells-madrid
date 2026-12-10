import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * Paris Basketball v Real Madrid, EuroLeague round 16 —
 * Thu 10 Dec 2026, 20:45 Europe/Madrid (19:45Z), Adidas Arena, Paris (away game).
 * Verified 2026-12-08 ~10:15 Madrid: api-live.euroleague.net v2 E2026 game 154
 * (localDate 2026-12-10T20:45, utcDate 19:45Z, confirmedDate/confirmedHour true,
 * venue ADIDAS ARENA, 56 Boulevard Ney, Paris). Paris and Madrid share the same time zone.
 * Thursday hours 18:00–03:00 (lib/venue.ts HOURS.monThu). Channel not named.
 */
export const PARIS_RM_BASKET_THURSDAY: MatchArticleData = {
  paths: {
    en: "/news/paris-real-madrid-basketball-thursday-night-sol",
    es: "/es/noticias/paris-real-madrid-baloncesto-jueves-sol",
  },
  published: "2026-12-08T10:00:00+01:00",
  startDate: "2026-12-10T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Paris Basketball v Real Madrid (EuroLeague)",
  homeTeam: "Paris Basketball",
  awayTeam: "Real Madrid",
  venue: "Adidas Arena",
  venueLocality: "Paris",
  meetingFold: {
    en: {
      address: ADDRESS.full,
      mapsLabel: "Open directions (Google Maps)",
      fcfs: "No reservations — first come, first served.",
      solProximity: "Less than a minute on foot from Puerta del Sol.",
      mapsUrl: GBP_MAPS_CID_URL,
    },
    es: {
      address: ADDRESS.full,
      mapsLabel: "Cómo llegar",
      fcfs: "Por orden de llegada. Sin reservas.",
      solProximity: "A menos de un minuto de Sol (Puerta del Sol).",
      mapsUrl: GBP_MAPS_CID_URL,
    },
  },
  copy: {
    en: {
      title: "Paris v Real Madrid basketball, Thu 10 Dec 20:45: watch near Sol",
      description:
        "Paris Basketball v Real Madrid, EuroLeague, Thursday 10 December 2026, 20:45 Madrid time in Paris. Watch the away game live on our screens at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Open from 18:00.",
      eyebrow: "EuroLeague · Thursday 10 December 2026 · 20:45 Madrid · round 16",
      h1: "Paris Basketball v Real Madrid: watch the away game on Thursday night near Sol",
      lead:
        "Real Madrid play in Paris on Thursday 10 December, tip-off 20:45 Madrid time at the Adidas Arena. You do not need a flight to follow it: O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Sol, shows the game live on our screens — a fans' meeting point for a Thursday basketball night in the centre.",
      screeningName: "Paris Basketball v Real Madrid live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Paris Basketball v Real Madrid, EuroLeague regular season, round 16",
            "Thursday 10 December 2026, 20:45 Madrid time (same time in Paris)",
            "Adidas Arena, Paris",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Date, tip-off and venue as published by the EuroLeague (game centre, round 16, hour confirmed). Times can move — check again on the day.",
        },
        {
          title: "Thursday night timing",
          paras: [
            "We open at 18:00 on Thursday, so there is plenty of time after work to get here, find a spot and order before the 20:45 tip-off.",
            "There are no reservations — first come, first served. If you are coming as a group to watch Real Madrid on the road, arriving a little early makes it easier to sit together.",
          ],
        },
        {
          title: "Screens and sound",
          paras: [
            "O'Connell St is one independent room near Sol. Thursday nights can bring other European fixtures; if another game overlaps, ask at the bar which signal is on each screen.",
            "After the final buzzer we stay open until 03:00 — time to talk the result over in the centre.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol", label: "Madridistas: punto de encuentro para el partido a domicilio" },
        { href: "/news/paris-real-madrid-madridistas-meeting-point-sol", label: "Real Madrid fans: meeting point for the away game" },
        { href: "/news/paris-real-madrid-thursday-evening-plan-sol", label: "Thursday evening plan: 18:00 to 20:45" },
        { href: "/news/paris-real-madrid-after-the-game-thursday-night-sol", label: "After the game: Thursday night near Sol until 03:00" },
        { href: "/news/paris-real-madrid-tonight-first-euroleague-night-sol", label: "Tonight: a first EuroLeague night near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch sport in Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/paris-real-madrid-baloncesto-jueves-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Sports screens at O'Connell St Irish pub near Puerta del Sol on a Thursday EuroLeague night",
    },
    es: {
      title: "Paris–Real Madrid de baloncesto, jue 10 dic 20:45: en Sol",
      description:
        "Paris Basketball–Real Madrid, Euroliga, jueves 10 de diciembre de 2026, 20:45 hora de Madrid en París. Mira el partido a domicilio en directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol.",
      eyebrow: "Euroliga · jueves 10 de diciembre de 2026 · 20:45 Madrid · jornada 16",
      h1: "Paris Basketball–Real Madrid: el partido a domicilio, el jueves por la noche junto a Sol",
      lead:
        "El Real Madrid juega en París el jueves 10 de diciembre, a las 20:45 hora de Madrid en el Adidas Arena. No hace falta coger un avión para seguirlo: O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de Sol, pone el partido en directo en nuestras pantallas. Punto de encuentro para una noche de baloncesto entre semana en el centro.",
      screeningName: "Paris Basketball–Real Madrid en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Paris Basketball–Real Madrid, Euroliga, fase regular, jornada 16",
            "Jueves 10 de diciembre de 2026, 20:45 hora de Madrid (la misma en París)",
            "Adidas Arena, París",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Fecha, hora y pabellón según la Euroliga (ficha del partido, jornada 16, hora confirmada). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "El jueves, a qué hora",
          paras: [
            "Los jueves abrimos a las 18:00: hay tiempo de sobra al salir del trabajo para llegar, coger sitio y pedir antes del salto inicial de las 20:45.",
            "No hay reservas, por orden de llegada. Si venís en grupo a ver al Madrid fuera de casa, llegar algo antes ayuda a sentarse juntos.",
          ],
        },
        {
          title: "Pantallas y ambiente",
          paras: [
            "O'Connell St es una sala independiente junto a Sol. Los jueves puede haber otros partidos europeos; si coinciden, pregunta en barra qué señal va en cada pantalla.",
            "Tras la bocina final seguimos abiertos hasta las 03:00: tiempo para comentar el resultado en el centro.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol", label: "Plan de tarde del jueves: de 18:00 a 20:45" },
        { href: "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol", label: "Después del partido: el jueves en Sol hasta las 03:00" },
        { href: "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol", label: "Esta noche: tu primera Euroliga en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver deporte en Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/paris-real-madrid-basketball-thursday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas deportivas en O'Connell St, pub irlandés junto a Sol, un jueves de Euroliga",
    },
  },
};
