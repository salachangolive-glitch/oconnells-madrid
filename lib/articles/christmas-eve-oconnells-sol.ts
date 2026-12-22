import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { NOCHEBUENA_HOME_FLYER_SRC } from "@/lib/nochebuena-dec24-home";

/**
 * Christmas Eve (Nochebuena) 2026 at O'Connell St — single venue Espoz y Mina 7.
 * Thu 24 Dec 2026: doors from 18:00 (same Thursday window as site HOURS; no site-wide change).
 * Dubliners team joins O'Connell's team that night; Dubliners does not open separately.
 * P0 Ovidio 11 Dec 2026 23:20; Nochebuena copy refresh 22 Dec 2026 ~19:30 Europe/Madrid.
 */
export const CHRISTMAS_EVE_OCONNELLS: MatchArticleData = {
  paths: {
    en: "/news/christmas-eve-oconnells-sol",
    es: "/es/noticias/nochebuena-oconnells-sol",
  },
  published: "2026-12-22T19:30:00+01:00",
  startDate: "2026-12-24T18:00:00+01:00",
  sport: "Event",
  sportsEventName: "Christmas Eve at O'Connell St",
  homeTeam: "O'Connell St",
  awayTeam: "Christmas Eve",
  venue: "O'Connell St",
  venueLocality: "Madrid",
  interiorSrc: NOCHEBUENA_HOME_FLYER_SRC,
  interiorPosition: "object-center",
  copy: {
    en: {
      title: "Christmas Eve at O'Connell's: open 24 December from 18:00 near Sol",
      description:
        "Christmas Eve at O'Connell St, Calle de Espoz y Mina 7 by Puerta del Sol: we open on Thursday 24 December from 18:00. The Dubliners team joins the O'Connell's team that night — one address.",
      eyebrow: "Christmas Eve · Thursday 24 December 2026 · from 18:00",
      h1: "Christmas Eve at O'Connell's near Puerta del Sol",
      lead:
        "On Christmas Eve we welcome guests at O'Connell St, Calle de Espoz y Mina 7, less than a minute from Puerta del Sol. We open on Thursday 24 December from 18:00. That night the Dubliners team works alongside the O'Connell's team under the same roof — there is no separate Dubliners opening elsewhere.",
      screeningName: "Christmas Eve at O'Connell St",
      sections: [
        {
          title: "One venue for the night",
          list: [
            "Only announced venue for Christmas Eve: O'Connell St, Calle de Espoz y Mina 7, 28012 Madrid",
            "Thursday 24 December 2026, doors from 18:00 (Madrid time)",
            "Dubliners team at Espoz y Mina 7 that night; no separate Dubliners opening elsewhere",
          ],
          note: "Thursday-style hours (18:00–03:00) already apply on the site for weekdays; this page confirms we are open on the 24th from 18:00.",
        },
        {
          title: "Finding us",
          paras: [
            "Use the Google Maps pin linked from this site — it opens the O'Connell St listing at Espoz y Mina 7.",
            "After Christmas Eve, our New Year's Eve guide covers logistics near Sol for the 31st.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/new-years-eve-sol-practical-guide", label: "New Year's Eve near Sol: practical guide" },
        { href: "/location", label: "Location and hours" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nochebuena-oconnells-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Christmas Eve home banner over a pub photo: 24 December from 6 pm, O'Connell's, Calle de Espoz y Mina 7",
    },
    es: {
      title: "Nochebuena en O'Connell's: abrimos el 24 de diciembre desde las 18:00 en Sol",
      description:
        "Nochebuena en O'Connell St, Calle de Espoz y Mina 7 junto a Puerta del Sol: abrimos el jueves 24 de diciembre desde las 18:00. El equipo de Dubliners se une al de O'Connell's esa noche — una sola dirección.",
      eyebrow: "Nochebuena · jueves 24 de diciembre de 2026 · desde las 18:00",
      h1: "Nochebuena en O'Connell's junto a Puerta del Sol",
      lead:
        "En Nochebuena recibimos a la gente en O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Puerta del Sol. Abrimos el jueves 24 de diciembre desde las 18:00. Esa noche el equipo de Dubliners trabaja junto al de O'Connell's bajo el mismo techo — no hay apertura aparte de Dubliners en otra dirección.",
      screeningName: "Nochebuena en O'Connell St",
      sections: [
        {
          title: "Una sola sede",
          list: [
            "Único local anunciado para Nochebuena: O'Connell St, Calle de Espoz y Mina 7, 28012 Madrid",
            "Jueves 24 de diciembre de 2026, puertas desde las 18:00 (hora de Madrid)",
            "Equipo de Dubliners en Espoz y Mina 7 esa noche; sin apertura aparte de Dubliners en otra dirección",
          ],
          note: "El horario de jueves (18:00–03:00) ya figura en la web para entre semana; esta página confirma que abrimos el día 24 desde las 18:00.",
        },
        {
          title: "Cómo llegar",
          paras: [
            "Usa el pin de Google Maps enlazado en esta web: abre la ficha de O'Connell St en Espoz y Mina 7.",
            "Después de Nochebuena, nuestra guía de Nochevieja recoge la logística junto a Sol para el 31.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nochevieja-sol-guia-practica", label: "Nochevieja junto a Sol: guía práctica" },
        { href: "/es/location", label: "Ubicación y horarios" },
        { href: "/es/whats-on", label: "Agenda" },
      ],
      other: {
        href: "/news/christmas-eve-oconnells-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Banner de portada Nochebuena sobre foto del pub: 24 de diciembre desde las 18:00, O'Connell's, Calle de Espoz y Mina 7",
    },
  },
};