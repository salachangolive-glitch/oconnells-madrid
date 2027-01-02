import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * AC Milan v Napoli, Serie A MD15:
 * Sun 13 Dec 2026, 20:45 Europe/Madrid, San Siro (Milan).
 * Kick-off from lib/fixtures 2026-12-13-ac-milan-napoli (ita.1 ESPN 401875028,
 * 2026-12-13T19:45Z = 20:45 Madrid, read 2026-12-06); broadcast not named on site.
 * Sunday doors 16:00 (lib/venue HOURS, owner DG 3 Dec 2026).
 */
export const AC_MILAN_NAPOLI_SERIE_A: MatchArticleData = {
  paths: {
    en: "/news/ac-milan-napoli-serie-a-sunday-sol",
    es: "/es/noticias/ac-milan-napoli-serie-a-domingo-sol",
  },
  published: "2026-12-12T08:00:00+01:00",
  startDate: "2026-12-13T20:45:00+01:00",
  sport: "Football",
  sportsEventName: "AC Milan v Napoli (Serie A)",
  homeTeam: "AC Milan",
  awayTeam: "Napoli",
  venue: "San Siro",
  venueLocality: "Milan",
  copy: {
    en: {
      title: "AC Milan v Napoli, Sun 13 Dec 20:45: Serie A live near Puerta del Sol",
      description:
        "AC Milan v Napoli, Serie A, Sunday 13 December 2026, 20:45 Madrid time at San Siro. Live on our screens at O'Connell St, Espoz y Mina 7, next to Puerta del Sol. We open from 16:00.",
      eyebrow: "Serie A · Sunday 13 December 2026 · 20:45",
      h1: "AC Milan v Napoli: Sunday night Serie A from the San Siro",
      lead:
        "Two Serie A title contenders meet at San Siro on Sunday 13 December. In central Madrid, O'Connell St — Irish pub at Espoz y Mina 7 by Puerta del Sol — shows AC Milan v Napoli live on our screens from 20:45 Madrid time, with the doors open from 16:00.",
      screeningName: "AC Milan v Napoli live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "AC Milan v Napoli, Serie A",
            "Sunday 13 December 2026, 20:45 Madrid time",
            "San Siro, Milan",
            "Broadcast: not named on our What's On listing",
          ],
          note: "Kick-off as listed on the O'Connell St fixture list for 13 December. Serie A times can move — check again on the day.",
        },
        {
          title: "A different Sunday rhythm",
          paras: [
            "While LaLiga fills much of the Madrid matchday, this kick-off is pure Italian top flight — useful if you follow Milan or Napoli and want the game in Sol without hunting a random bar.",
            "We open at 16:00 on Sunday, so there is time for the Premier League and Bundesliga slots earlier in the evening before Milan–Napoli at 20:45.",
          ],
        },
        {
          title: "Same room, other Sunday sport",
          paras: [
            "NFL Week 14 runs earlier on Sunday in Madrid time; our NFL Sunday plan links the early windows.",
            "Real Madrid v Osasuna at 21:00 is on the LaLiga agenda the same night — ask at the bar which feeds are on which screens if games overlap.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-14-sunday-plan-sol", label: "NFL Week 14 Sunday plan" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch football in Sol" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/ac-milan-napoli-serie-a-domingo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Interior of O'Connell St Irish pub with sports screens near Puerta del Sol",
    },
    es: {
      title: "AC Milan–Napoli, dom 13 dic 20:45: Serie A en directo junto a Sol",
      description:
        "AC Milan–Napoli, Serie A, domingo 13 de diciembre de 2026, 20:45 hora de Madrid en San Siro. En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol. Abrimos desde las 16:00.",
      eyebrow: "Serie A · domingo 13 de diciembre de 2026 · 20:45",
      h1: "AC Milan–Napoli: domingo de Serie A desde Milán",
      lead:
        "Dos aspirantes al título italiano se citan en San Siro el domingo 13 de diciembre. En el centro de Madrid, O'Connell St — pub irlandés en Espoz y Mina 7 junto a Puerta del Sol — pone el AC Milan–Napoli en directo en nuestras pantallas desde las 20:45 hora de Madrid, con puertas abiertas desde las 16:00.",
      screeningName: "AC Milan–Napoli en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "AC Milan–Napoli, Serie A",
            "Domingo 13 de diciembre de 2026, 20:45 hora de Madrid",
            "San Siro, Milán",
            "Emisión: sin nombre en nuestra Agenda",
          ],
          note: "Hora de inicio según la Agenda de O'Connell St del 13 de diciembre. Los horarios de la Serie A pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Otro ritmo el domingo",
          paras: [
            "La LaLiga ocupa buena parte del domingo madrileño, pero este partido es Serie A de primer nivel — útil si sigues al Milan o al Napoli y quieres verlo en Sol.",
            "El domingo abrimos a las 16:00, así que hay margen para Premier League y Bundesliga antes del Milan–Napoli a las 20:45.",
          ],
        },
        {
          title: "Mismo local, otro deporte",
          paras: [
            "La NFL semana 14 corre antes en hora de Madrid; nuestra guía del domingo enlaza las franjas tempranas.",
            "El Real Madrid–Osasuna a las 21:00 está en la agenda del mismo domingo — pregunta en barra qué señal va a cada pantalla si coinciden partidos.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más desde O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-14-domingo-sol", label: "NFL semana 14, plan del domingo" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
        { href: "/es/location", label: "Ubicación y horario" },
      ],
      other: {
        href: "/news/ac-milan-napoli-serie-a-sunday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Interior del pub irlandés O'Connell St con pantallas deportivas junto a Puerta del Sol",
    },
  },
};