import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { OWNER_PHOTOS_17NOV } from "@/lib/owner-photos-17nov";

/**
 * Guinness Men's Six Nations 2027 — Ireland fixtures for fans in Madrid.
 * Kick-offs re-verified 21 Dec 2026 on sdp.sixnationsrugby.com (compId 1055, seasonId 202700,
 * full pagination). All five Ireland ties carry confirmed kick-off times in that feed.
 * O'Connell St only; distinct hub from Dubliners' Six Nations copy.
 * Order DG 21 Dec 2026 11:00 Madrid. No channel named. No reservations wording.
 */
export const SIX_NATIONS_2027_IRELAND_MADRID: MatchArticleData = {
  paths: {
    en: "/news/six-nations-2027-ireland-madrid-sol",
    es: "/es/noticias/seis-naciones-2027-irlanda-madrid-sol",
  },
  published: "2026-12-21T11:00:00+01:00",
  startDate: "2027-02-05T21:10:00+01:00",
  sport: "Rugby union",
  sportsEventName: "Guinness Men's Six Nations 2027 — Ireland fixtures",
  homeTeam: "Ireland",
  awayTeam: "Six Nations 2027",
  venue: "Six Nations stadia",
  venueLocality: "Six Nations",
  interiorSrc: OWNER_PHOTOS_17NOV.pantallasFutbol.src,
  interiorPosition: OWNER_PHOTOS_17NOV.pantallasFutbol.position,
  copy: {
    en: {
      title: "Six Nations 2027: Ireland on screen near Sol (Madrid time)",
      description:
        "Guinness Men's Six Nations 2027 — all five Ireland matches in Madrid time. Fans' meeting point at O'Connell St, Calle de Espoz y Mina 7, less than a minute from Puerta del Sol.",
      eyebrow: "Guinness Men's Six Nations 2027 · Ireland · published 21 December 2026",
      h1: "Ireland in the Six Nations 2027: rugby at O'Connell St by Sol",
      lead:
        "The 2027 Guinness Men's Six Nations runs from February into March. If you follow Ireland from Madrid — Erasmus year, work, or a visit — these are the five Ireland fixtures in Madrid time, and O'Connell St at Calle de Espoz y Mina 7 is a meeting point less than a minute from Puerta del Sol. Ireland matches are live on our screens when our doors are open; ask at the bar which screen has your game.",
      screeningName: "Six Nations 2027 — Ireland matches live on our screens at O'Connell St",
      sections: [
        {
          title: "Ireland in Madrid time (confirmed kick-offs)",
          list: [
            "Friday 5 February 2027, 21:10 — Ireland v England (Aviva Stadium, Dublin)",
            "Saturday 13 February 2027, 15:10 — Italy v Ireland (Stadio Olimpico, Rome)",
            "Saturday 20 February 2027, 15:10 — Wales v Ireland (Principality Stadium, Cardiff)",
            "Friday 5 March 2027, 21:10 — Scotland v Ireland (Murrayfield, Edinburgh)",
            "Saturday 13 March 2027, 21:10 — Ireland v France (Aviva Stadium, Dublin)",
          ],
          note:
            "Dates and kick-offs from the Six Nations SDP feed (sdp.sixnationsrugby.com), re-read 21 December 2026, converted to Europe/Madrid. Kick-offs can move — check on the day. We do not name a broadcaster on this page.",
        },
        {
          title: "Friday nights and Saturday evenings",
          paras: [
            "The three Ireland ties that kick off at 21:10 — England at home, Scotland away, France at home — line up with our Friday and Saturday evening hours near Sol.",
            "The two Saturday ties at 15:10 start before our usual Saturday opening at 16:00. They stay on the championship calendar; use What's On for the live ties we carry once the doors are open, and this page to plan meet-ups around the championship.",
          ],
        },
        {
          title: "Meeting point",
          paras: [
            "Agree one pin with your group: O'Connell St, Calle de Espoz y Mina 7, 28012 Madrid. Sol Metro (lines 1, 2 and 3, and Cercanías) drops you at Puerta del Sol; Espoz y Mina is the side street with the red facade and gold O'CONNELL ST. lettering.",
            "Green jerseys welcome — and anyone following the whole championship, not only Ireland, is welcome in the same room.",
          ],
        },
      ],
      find: "Getting here",
      dir: "Open directions (Google Maps)",
      more: "More",
      homeLink: {"before": "See photos and upcoming live sport at O'Connell St, an", "href": "/", "label": "Irish pub in Madrid near Sol", "after": "."},
      links: [
        { href: "/whats-on", label: "What's On — Six Nations fixtures listed" },
        { href: "/location", label: "Opening hours" },
        { href: "/news/champions-cup-saturday-leinster-munster-sol", label: "Champions Cup rugby at O'Connell St" },
        { href: "/news/st-patricks-day-2027-wednesday-sol", label: "St Patrick's Day 2027: Wednesday 17 March near Sol" },
      ],
      other: {
        href: "/es/noticias/seis-naciones-2027-irlanda-madrid-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.en,
    },
    es: {
      title: "Seis Naciones 2027: Irlanda en pantalla junto a Sol (hora de Madrid)",
      description:
        "Guinness Men's Six Nations 2027 — los cinco partidos de Irlanda en hora de Madrid. Punto de encuentro en O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Puerta del Sol.",
      eyebrow: "Guinness Men's Six Nations 2027 · Irlanda · publicado el 21 de diciembre de 2026",
      h1: "Irlanda en el Seis Naciones 2027: rugby en O'Connell St junto a Sol",
      lead:
        "El Guinness Men's Six Nations 2027 va de febrero a marzo. Si sigues a Irlanda desde Madrid — Erasmus, trabajo o una visita —, aquí tienes los cinco partidos de Irlanda en hora de Madrid, y O'Connell St, en la Calle de Espoz y Mina 7, es un punto de encuentro a menos de un minuto de Puerta del Sol. Los partidos de Irlanda van en directo en nuestras pantallas mientras estamos abiertos; pregunta en la barra qué pantalla lleva tu partido.",
      screeningName: "Seis Naciones 2027 — partidos de Irlanda en directo en O'Connell St",
      sections: [
        {
          title: "Irlanda en hora de Madrid (saques confirmados)",
          list: [
            "Viernes 5 de febrero de 2027, 21:10 — Irlanda–Inglaterra (Aviva Stadium, Dublín)",
            "Sábado 13 de febrero de 2027, 15:10 — Italia–Irlanda (Stadio Olimpico, Roma)",
            "Sábado 20 de febrero de 2027, 15:10 — Gales–Irlanda (Principality Stadium, Cardiff)",
            "Viernes 5 de marzo de 2027, 21:10 — Escocia–Irlanda (Murrayfield, Edimburgo)",
            "Sábado 13 de marzo de 2027, 21:10 — Irlanda–Francia (Aviva Stadium, Dublín)",
          ],
          note:
            "Fechas y saques del feed SDP de Seis Naciones (sdp.sixnationsrugby.com), releído el 21 de diciembre de 2026, convertidos a Europa/Madrid. Los saques pueden cambiar — compruébalo el día del partido. No nombramos emisora en esta página.",
        },
        {
          title: "Viernes por la noche y sábado por la tarde-noche",
          paras: [
            "Los tres partidos de Irlanda a las 21:10 — Inglaterra en casa, Escocia fuera, Francia en casa — encajan con nuestro horario de viernes y sábado por la noche junto a Sol.",
            "Los dos sábados a las 15:10 empiezan antes de nuestra apertura habitual del sábado a las 16:00. Siguen en el calendario del torneo; usa What's On para los partidos en directo cuando abramos, y esta página para planificar quedadas del campeonato.",
          ],
        },
        {
          title: "Punto de encuentro",
          paras: [
            "Acordad un solo pin con el grupo: O'Connell St, Calle de Espoz y Mina 7, 28012 Madrid. Metro Sol (líneas 1, 2 y 3, y Cercanías) te deja en Puerta del Sol; Espoz y Mina es la calle lateral con la fachada roja y las letras doradas O'CONNELL ST.",
            "Camisetas verdes bienvenidas — y también quien siga todo el torneo, no solo Irlanda, en la misma sala.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más",
      homeLink: {"before": "Consulta fotos, horario y próximos partidos en este", "href": "/es", "label": "pub irlandés en Madrid junto a Sol", "after": "."},
      links: [
        { href: "/es/whats-on", label: "What's On — partidos del Seis Naciones" },
        { href: "/es/location", label: "Horario" },
        { href: "/es/noticias/champions-cup-sabado-leinster-munster-sol", label: "Champions Cup en O'Connell St" },
        { href: "/es/noticias/san-patricio-2027-miercoles-sol", label: "San Patricio 2027: miércoles 17 de marzo junto a Sol" },
      ],
      other: {
        href: "/news/six-nations-2027-ireland-madrid-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.es,
    },
  },
};