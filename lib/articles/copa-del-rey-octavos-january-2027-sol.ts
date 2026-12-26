import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { OWNER_PHOTOS_17NOV } from "@/lib/owner-photos-17nov";

/**
 * Copa del Rey octavos de final — 5–7 January 2027.
 * Verified 2026-12-22 ~09:30 Madrid: rfef.es
 * https://rfef.es/es/noticias/la-copa-del-rey-mapfre-pone-fecha-y-hora-sus-octavos-de-final
 * (18 Dec 2026 news item: día/hora table). Tenerife–Sevilla: 19:00 hora canaria =
 * 20:00 peninsular for viewers in Madrid (RFEF footnote *). Antequera–Real Sociedad
 * 16:30 mié 6 ene omitted here (before Wednesday 18:00 opening). Channel not named.
 */
export const COPA_OCTAVOS_ENERO_2027: MatchArticleData = {
  paths: {
    en: "/news/copa-del-rey-octavos-january-2027-sol",
    es: "/es/noticias/copa-del-rey-octavos-enero-2027-sol",
  },
  published: "2026-12-22T09:30:00+01:00",
  startDate: "2027-01-06T21:00:00+01:00",
  sport: "Copa del Rey",
  sportsEventName: "Copa del Rey round of 16",
  homeTeam: "Copa del Rey",
  awayTeam: "January 2027",
  venue: "O'Connell St",
  venueLocality: "Madrid",
  interiorSrc: OWNER_PHOTOS_17NOV.pantallasFutbol.src,
  interiorPosition: OWNER_PHOTOS_17NOV.pantallasFutbol.position,
  copy: {
    en: {
      title: "Copa del Rey round of 16, 5–7 January 2027: watch near Sol",
      description:
        "Copa del Rey round of 16 live on our screens at O'Connell St, Espoz y Mina 7 — fans' meeting point less than a minute from Puerta del Sol. RFEF kick-offs 5–7 January 2027, Madrid time; published opening hours.",
      eyebrow: "Copa del Rey · 5–7 January 2027 · Sol · meeting point",
      h1: "Copa del Rey round of 16: January nights near Puerta del Sol",
      lead:
        "The Copa del Rey round of 16 fills the first week of January 2027 with single-leg ties. O'Connell St, an Irish pub at Calle de Espoz y Mina 7, less than a minute from Puerta del Sol, is a meeting point for friends who want football in the centre — ties we list are live on our screens at the RFEF kick-off times below (Madrid time). We follow our published opening hours each day; slots before doors are not on our agenda.",
      screeningName: "Copa del Rey round of 16 at O'Connell St",
      sections: [
        {
          title: "Kick-offs on our agenda (Madrid time)",
          list: [
            "Tuesday 5 January, 21:00 — CF Rayo Majadahonda v Atlético de Madrid",
            "Wednesday 6 January, 18:45 — Athletic Club v RC Deportivo",
            "Wednesday 6 January, 21:00 — CE Europa v Real Madrid CF",
            "Thursday 7 January, 19:00 — CD Castellón v Real Betis",
            "Thursday 7 January, 20:00 — CD Tenerife v Sevilla FC (19:00 in the Canary Islands)",
            "Thursday 7 January, 21:00 — Real Sporting v FC Barcelona",
            "Thursday 7 January, 21:00 — Valencia CF v Deportivo Alavés",
          ],
          note: "Dates and times from the RFEF announcement checked on 22 December 2026. Antequera v Real Sociedad on Wednesday at 16:30 is not listed here — it starts before our Wednesday opening at 18:00.",
        },
        {
          title: "Meeting point near Sol",
          paras: [
            "Share Espoz y Mina 7 with your group as the easy address in the centre: from Puerta del Sol, walk into the street and you are at our door in under a minute.",
            "On Tuesday, Wednesday and Thursday we open at 18:00, so there is time before the evening ties.",
          ],
        },
        {
          title: "Live on our screens",
          paras: [
            "Each tie above is shown live on our screens at kick-off when it matches our hours — ask at the bar if two games overlap.",
            "We do not name a broadcaster on this page.",
          ],
        },
        {
          title: "Finding us",
          paras: [
            "Calle de Espoz y Mina 7 — red facade, gold O'CONNELL ST. lettering, Metro Sol and Cercanías Sol a short walk away.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/sports", label: "Sports agenda" },
        { href: "/whats-on", label: "What's On" },
        { href: "/news/real-madrid-olympiacos-fans-meeting-point-sol", label: "Real Madrid v Olympiacos, Thursday 7 January" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/copa-del-rey-octavos-enero-2027-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.en,
    },
    es: {
      title: "Copa del Rey octavos, 5–7 enero 2027: verlos junto a Sol",
      description:
        "Octavos de Copa del Rey en directo en nuestras pantallas en O'Connell St, Espoz y Mina 7 — punto de encuentro a menos de un minuto de la Puerta del Sol. Saques RFEF 5–7 de enero de 2027, hora de Madrid; horario publicado del local.",
      eyebrow: "Copa del Rey · 5–7 de enero de 2027 · Sol · punto de encuentro",
      h1: "Octavos de Copa del Rey: noches de enero junto a la Puerta del Sol",
      lead:
        "Los octavos de final de la Copa del Rey llenan la primera semana de enero de 2027 con eliminatorias a partido único. O'Connell St, pub irlandés en la Calle de Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, es punto de encuentro para quien quiera fútbol en el centro — los partidos que figuran en nuestra agenda van en directo en nuestras pantallas a la hora de la RFEF (hora de Madrid). Seguimos el horario publicado cada día; los saques anteriores a la apertura no están en agenda.",
      screeningName: "Copa del Rey octavos en O'Connell St",
      sections: [
        {
          title: "Saques en nuestra agenda (hora de Madrid)",
          list: [
            "Martes 5 de enero, 21:00 — CF Rayo Majadahonda–Atlético de Madrid",
            "Miércoles 6 de enero, 18:45 — Athletic Club–RC Deportivo",
            "Miércoles 6 de enero, 21:00 — CE Europa–Real Madrid CF",
            "Jueves 7 de enero, 19:00 — CD Castellón–Real Betis",
            "Jueves 7 de enero, 20:00 — CD Tenerife–Sevilla FC (19:00 en Canarias)",
            "Jueves 7 de enero, 21:00 — Real Sporting–FC Barcelona",
            "Jueves 7 de enero, 21:00 — Valencia CF–Deportivo Alavés",
          ],
          note: "Fechas y horas según el comunicado de la RFEF, comprobado el 22 de diciembre de 2026. Antequera–Real Sociedad el miércoles a las 16:30 no aparece aquí — empieza antes de nuestra apertura del miércoles a las 18:00.",
        },
        {
          title: "Punto de encuentro junto a Sol",
          paras: [
            "Pasa a tu grupo Espoz y Mina 7 como dirección fácil en el centro: desde la Puerta del Sol, entra en la calle y en menos de un minuto estás en la puerta.",
            "Martes, miércoles y jueves abrimos a las 18:00, así que hay margen antes de los partidos de la tarde-noche.",
          ],
        },
        {
          title: "En directo en nuestras pantallas",
          paras: [
            "Cada partido de la lista se emite en directo en nuestras pantallas al saque cuando encaja con nuestro horario — pregunta en barra si coinciden dos.",
            "No nombramos emisora en esta página.",
          ],
        },
        {
          title: "Cómo llegar",
          paras: [
            "Calle de Espoz y Mina 7 — fachada roja, letras doradas O'CONNELL ST., Metro Sol y Cercanías Sol a un paseo.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más en O'Connell St",
      links: [
        { href: "/es/sports", label: "Agenda deportiva" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol", label: "Real Madrid–Olympiacos, jueves 7 de enero" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/copa-del-rey-octavos-january-2027-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.es,
    },
  },
};