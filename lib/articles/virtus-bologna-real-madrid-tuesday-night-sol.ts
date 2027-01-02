import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { OWNER_PHOTOS_17NOV } from "@/lib/owner-photos-17nov";

/**
 * Virtus Bologna v Real Madrid, EuroLeague round 19 —
 * Tue 22 Dec 2026, 20:30 Europe/Madrid (19:30Z), Unipol Hall, Bologna (away game).
 * Verified 2026-12-22 ~08:00 Madrid: api-live.euroleague.net v2 E2026 game 185
 * (localDate 2026-12-22T20:30:00, utcDate 19:30Z, confirmedDate/confirmedHour true,
 * local Virtus Bologna, road Real Madrid, venue UNIPOL HALL). Tuesday doors 18:00.
 * Channel not named. No reservations / FCFS wording (DG 22 Dec 2026).
 */
export const VIRTUS_RM_BASKET_TUESDAY: MatchArticleData = {
  paths: {
    en: "/news/virtus-bologna-real-madrid-tuesday-night-sol",
    es: "/es/noticias/virtus-bologna-real-madrid-martes-noche-sol",
  },
  published: "2026-12-22T08:00:00+01:00",
  startDate: "2026-12-22T20:30:00+01:00",
  sport: "Basketball",
  sportsEventName: "Virtus Bologna v Real Madrid (EuroLeague)",
  homeTeam: "Virtus Bologna",
  awayTeam: "Real Madrid",
  venue: "Unipol Hall",
  venueLocality: "Bologna",
  interiorSrc: OWNER_PHOTOS_17NOV.pantallasFutbol.src,
  interiorPosition: OWNER_PHOTOS_17NOV.pantallasFutbol.position,
  copy: {
    en: {
      title: "Virtus v Real Madrid basketball, Tue 22 Dec 20:30: watch near Sol",
      description:
        "Virtus Bologna v Real Madrid, EuroLeague, Tuesday 22 December 2026, 20:30 Madrid time in Bologna. Live on our screens at O'Connell St, Calle de Espoz y Mina 7, less than a minute from Sol. Open from 18:00.",
      eyebrow: "EuroLeague · Tuesday 22 December 2026 · 20:30 Madrid · round 19",
      h1: "Virtus Bologna v Real Madrid: Tuesday night basketball near Sol",
      lead:
        "Real Madrid play in Bologna on Tuesday 22 December, tip-off 20:30 Madrid time at the Unipol Hall. O'Connell St, an Irish pub at Calle de Espoz y Mina 7, less than a minute from Puerta del Sol, shows the away game live on our screens — a fans' meeting point for Madridistas and anyone following EuroLeague in the centre.",
      screeningName: "Virtus Bologna v Real Madrid live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Virtus Bologna v Real Madrid, EuroLeague regular season, round 19",
            "Tuesday 22 December 2026, 20:30 Madrid time",
            "Unipol Hall, Via della Fiera 20, Bologna",
            "Live on our screens at O'Connell St, Calle de Espoz y Mina 7",
          ],
          note:
            "Date, tip-off and venue as published in the EuroLeague live API (game code 185, date and hour confirmed, checked 22 December 2026). Schedules can change — check again on the day. We do not name a broadcaster on this page.",
        },
        {
          title: "Tuesday timing",
          paras: [
            "We open at 18:00 on Tuesday, so there is time after work to get to Espoz y Mina 7 before the 20:30 tip-off.",
            "If several games overlap, ask at the bar which screen carries Virtus v Real Madrid.",
          ],
        },
        {
          title: "Finding us",
          paras: [
            "From Puerta del Sol (Metro lines 1, 2 and 3, and Cercanías), walk into Calle de Espoz y Mina — number 7, red facade with gold O'CONNELL ST. lettering.",
            "Share that pin with your group; Tuesday evenings around Sol stay busy.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch sport in Sol" },
        { href: "/location", label: "Location" },
        { href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol", label: "Real Madrid v Dubai, Tuesday 29 December" },
      ],
      other: {
        href: "/es/noticias/virtus-bologna-real-madrid-martes-noche-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.en,
    },
    es: {
      title: "Virtus–Real Madrid, mar 22 dic 20:30: verlo junto a Sol",
      description:
        "Virtus Bolonia–Real Madrid, Euroliga, martes 22 de diciembre de 2026, 20:30 hora de Madrid en Bolonia. En directo en nuestras pantallas en O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Sol. Abierto desde las 18:00.",
      eyebrow: "Euroliga · martes 22 de diciembre de 2026 · 20:30 Madrid · jornada 19",
      h1: "Virtus Bolonia–Real Madrid: baloncesto del martes por la noche junto a Sol",
      lead:
        "El Real Madrid juega en Bolonia el martes 22 de diciembre, a las 20:30 hora de Madrid en el Unipol Hall. O'Connell St, pub irlandés en la Calle de Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, emite el partido a domicilio en directo en nuestras pantallas — punto de encuentro para madridistas y quien siga la Euroliga en el centro.",
      screeningName: "Virtus Bolonia–Real Madrid en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Virtus Bolonia–Real Madrid, Euroliga temporada regular, jornada 19",
            "Martes 22 de diciembre de 2026, 20:30 hora de Madrid",
            "Unipol Hall, Via della Fiera 20, Bolonia",
            "En directo en nuestras pantallas en O'Connell St, Calle de Espoz y Mina 7",
          ],
          note:
            "Fecha, saque y sede según la API en directo de la Euroliga (código de partido 185, fecha y hora confirmadas, comprobado el 22 de diciembre de 2026). El calendario puede cambiar — vuelve a mirarlo el día del partido. No nombramos emisora en esta página.",
        },
        {
          title: "Horario del martes",
          paras: [
            "El martes abrimos a las 18:00, con margen para llegar a Espoz y Mina 7 antes del saque a las 20:30.",
            "Si coinciden varios partidos, pregunta en la barra qué pantalla lleva Virtus–Real Madrid.",
          ],
        },
        {
          title: "Cómo llegar",
          paras: [
            "Desde Puerta del Sol (Metro líneas 1, 2 y 3, y Cercanías), entra en la Calle de Espoz y Mina — número 7, fachada roja con letras doradas O'CONNELL ST.",
            "Comparte ese pin con tu grupo; los martes por la noche la zona de Sol sigue concurrida.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más",
      links: [
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/watch-football-madrid", label: "Ver deporte en Sol" },
        { href: "/es/location", label: "Ubicación" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", label: "Real Madrid–Dubai, martes 29 de diciembre" },
      ],
      other: {
        href: "/news/virtus-bologna-real-madrid-tuesday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.es,
    },
  },
};