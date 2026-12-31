import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { OWNER_PHOTOS_17NOV } from "@/lib/owner-photos-17nov";

/**
 * St Patrick's Day 2026 — Wednesday 17 March 2027 near Puerta del Sol.
 * Logistics / meeting-point angle (like NYE guide): no alcohol promos, no Dubliners copy.
 * Wednesday site hours unchanged (18:00–03:00). Order DG 21 Dec 2026 11:00 Madrid.
 */
export const ST_PATRICKS_DAY_2027_WEDNESDAY: MatchArticleData = {
  paths: {
    en: "/news/st-patricks-day-2027-wednesday-sol",
    es: "/es/noticias/san-patricio-2027-miercoles-sol",
  },
  published: "2026-12-21T11:00:00+01:00",
  startDate: "2027-03-17T18:00:00+01:00",
  sport: "Event",
  sportsEventName: "St Patrick's Day meeting point at O'Connell St",
  homeTeam: "O'Connell St",
  awayTeam: "St Patrick's Day",
  venue: "O'Connell St",
  venueLocality: "Madrid",
  interiorSrc: OWNER_PHOTOS_17NOV.pantallasFutbol.src,
  interiorPosition: OWNER_PHOTOS_17NOV.pantallasFutbol.position,
  copy: {
    en: {
      title: "St Patrick's Day 2027: Wednesday 17 March near Sol",
      description:
        "St Patrick's Day, Wednesday 17 March 2027: a meeting point at O'Connell St, Calle de Espoz y Mina 7, less than a minute from Puerta del Sol. Practical pin for groups in the city centre.",
      eyebrow: "St Patrick's Day · Wednesday 17 March 2027 · published 21 December 2026",
      h1: "St Patrick's Day 2027: meeting point off Puerta del Sol",
      lead:
        "St Patrick's Day falls on Wednesday 17 March 2027. Madrid's centre fills with green, music and parades; if you want one agreed address away from the main crush, O'Connell St — the Irish pub at Calle de Espoz y Mina 7 — is less than a minute from Puerta del Sol. This page is practical logistics for the day, not a drinks promotion.",
      screeningName: "St Patrick's Day at O'Connell St",
      sections: [
        {
          title: "The date",
          list: [
            "Wednesday 17 March 2027 — St Patrick's Day",
            "O'Connell St, Calle de Espoz y Mina 7, 28012 Madrid",
          ],
          note:
            "Weekday hours on the site already list Wednesday opening at 18:00; we are not changing published hours here. Check /location before the day.",
        },
        {
          title: "A side-street pin",
          paras: [
            "Puerta del Sol and the streets around it get busy on 17 March. Espoz y Mina is a short walk east of the square — agree \"O'Connell St, number 7\" in the group chat so nobody wanders the wrong corner.",
            "Sol Metro (lines 1, 2 and 3, and Cercanías) is the usual arrival point. The red facade with gold O'CONNELL ST. lettering is the landmark.",
          ],
        },
        {
          title: "After the Six Nations",
          paras: [
            "Ireland finish the 2027 Guinness Men's Six Nations at home to France on Saturday 13 March at 21:10 Madrid time — four days before St Patrick's Day. If you followed the championship with us in February and March, the same address works for the parade week.",
          ],
        },
        {
          title: "What this page is not",
          paras: [
            "We are not publishing drink offers, happy-hour lines or \"green pint\" promotions here. For sport on screen that week, use What's On.",
          ],
        },
      ],
      find: "Getting here",
      dir: "Open directions (Google Maps)",
      more: "More",
      homeLink: {"before": "If you are visiting Madrid at another time of year, you can also meet at this", "href": "/", "label": "Irish bar in Madrid city centre", "after": ", just off Puerta del Sol."},
      links: [
        { href: "/news/six-nations-2027-ireland-madrid-sol", label: "Six Nations 2027: Ireland fixtures near Sol" },
        { href: "/location", label: "Opening hours" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/san-patricio-2027-miercoles-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.en,
    },
    es: {
      title: "San Patricio 2027: miércoles 17 de marzo junto a Sol",
      description:
        "San Patricio, miércoles 17 de marzo de 2027: punto de encuentro en O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Puerta del Sol. Pin práctico para grupos en el centro.",
      eyebrow: "San Patricio · miércoles 17 de marzo de 2027 · publicado el 21 de diciembre de 2026",
      h1: "San Patricio 2027: punto de encuentro junto a Puerta del Sol",
      lead:
        "El 17 de marzo de 2027 cae en miércoles — día de San Patricio. El centro de Madrid se llena de verde, música y desfiles; si queréis una dirección acordada fuera del gentío principal, O'Connell St — el pub irlandés en la Calle de Espoz y Mina 7 — está a menos de un minuto de Puerta del Sol. Esta página es logística del día, no una promoción de bebidas.",
      screeningName: "San Patricio en O'Connell St",
      sections: [
        {
          title: "La fecha",
          list: [
            "Miércoles 17 de marzo de 2027 — día de San Patricio",
            "O'Connell St, Calle de Espoz y Mina 7, 28012 Madrid",
          ],
          note:
            "El horario de entre semana en la web ya indica apertura los miércoles a las 18:00; no cambiamos aquí el horario publicado. Mira /es/location antes del día.",
        },
        {
          title: "Un pin en calle lateral",
          paras: [
            "Puerta del Sol y las calles de alrededor se llenan el 17 de marzo. Espoz y Mina es un paseo corto al este de la plaza — acordad «O'Connell St, número 7» en el chat del grupo para que nadie se pierda en la esquina equivocada.",
            "Metro Sol (líneas 1, 2 y 3, y Cercanías) es la llegada habitual. La fachada roja con las letras doradas O'CONNELL ST. es el referente.",
          ],
        },
        {
          title: "Después del Seis Naciones",
          paras: [
            "Irlanda cierra el Guinness Men's Six Nations 2027 en casa ante Francia el sábado 13 de marzo a las 21:10 hora de Madrid — cuatro días antes de San Patricio. Si seguiste el torneo con nosotros en febrero y marzo, la misma dirección sirve para la semana del desfile.",
          ],
        },
        {
          title: "Qué no es esta página",
          paras: [
            "No publicamos aquí ofertas de bebida, horas felices ni promos de «pinta verde». Para deporte en pantalla esa semana, usa What's On.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más",
      links: [
        { href: "/es/noticias/seis-naciones-2027-irlanda-madrid-sol", label: "Seis Naciones 2027: Irlanda junto a Sol" },
        { href: "/es/location", label: "Horario" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: {
        href: "/news/st-patricks-day-2027-wednesday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.es,
    },
  },
};