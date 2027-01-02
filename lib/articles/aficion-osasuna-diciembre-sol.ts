/**
 * Afición de Osasuna — Real Madrid–Osasuna (LaLiga, dom 13 dic 2026, 21:00, Bernabéu)
 * + CF Rayo Majadahonda–Osasuna (Copa del Rey, mié 16 dic 2026, 21:00, Cerro del Espino).
 * Kick-offs: lib/fixtures 2026-12-13-realmadrid-osasuna; 2026-12-16-rayo-majadahonda-osasuna
 * (RFEF dieciseisavos, read 2026-12-08). ES-only. Hours on this page match published site
 * (lib/venue.ts HOURS), not rewritten site-wide.
 */
const CRTM_L10_AVISO =
  "https://crtm.es/comunicacion/actualidad-del-servicio/avisos/19032026-alternativas-de-transporte-suspension-l10-metro-cuzco-nuevos-ministerios/";

const RFEF_COPA_URL =
  "https://rfef.es/es/noticias/fechas-horarios-y-televisiones-de-los-dieciseisavos-de-copa";

export const AFICION_OSASUNA_DICIEMBRE = {
  path: "/es/noticias/aficion-osasuna-diciembre-sol",
  published: "2026-12-08T10:15:00+01:00",
  bernabeuStart: "2026-12-13T21:00:00+01:00",
  majadahondaStart: "2026-12-16T21:00:00+01:00",
  copy: {
    title: "Osasuna en Madrid: crónica de Liga y Copa",
    description:
      "Crónica: la afición de Osasuna en Madrid ya vivió el Real Madrid–Osasuna del 13 dic y la Copa en Majadahonda del 16 dic. Pub irlandés en Espoz y Mina 7, Sol.",
    eyebrow: "Crónica · diciembre 2026 · afición navarra · junto a Sol",
    h1: "Rojillos en Madrid: Copa en Majadahonda, misma puerta en Sol",
    lead:
      "Crónica de una semana rojilla en Madrid: el domingo 13 de diciembre el Real Madrid–Osasuna se jugó en el Bernabéu y el miércoles 16 Osasuna visitó Majadahonda en los dieciseisavos de Copa. Ambos partidos ya se disputaron. O'Connell St, pub irlandés en Calle de Espoz y Mina 7, a pasos de Puerta del Sol, los emitió en directo en sus pantallas. Para próximos partidos, consulta la Agenda.",
    sportsEventName: "Rayo Majadahonda–Osasuna (Copa del Rey)",
    dir: "Cómo llegar (Google Maps)",
    meetingFold: {
      address: "O'Connell St · Calle de Espoz y Mina 7 · 28012 Madrid · junto a Puerta del Sol.",
      solProximity:
        "Metro Sol (líneas 1, 2 y 3) y Cercanías Sol; Espoz y Mina sale del lado este de la plaza.",
      mapsLabel: "Cómo llegar (Google Maps)",
    },
    sections: {
      domingo: {
        title: "Domingo 13 (ya jugado): Real Madrid–Osasuna",
        bullets: [
          "Real Madrid–CA Osasuna, LaLiga, jornada 16",
          "Se jugó el domingo 13 de diciembre de 2026, 21:00 (hora de Madrid)",
          "Estadio Santiago Bernabéu, Avenida de Concha Espina 1, Madrid",
          "Se emitió en directo en nuestras pantallas en O'Connell St",
        ],
        note: "Partido ya disputado. Fecha, hora y estadio según el listado de LaLiga.",
        transportTitle: "Cómo se fue de Puerta del Sol al Bernabéu",
        transportParas: [
          "Así fue el trayecto que usó la afición desde Espoz y Mina 7 (información de referencia, partido ya jugado).",
          `Desde Sol: Metro línea 1 hasta Tribunal, luego línea 10 hasta Nuevos Ministerios — la parada abierta de la línea 10 más cercana al estadio mientras la estación Santiago Bernabéu sigue cerrada por obras (aviso CRTM, lectura 8 dic 2026: ${CRTM_L10_AVISO}). Unos 10–15 minutos a pie por el Paseo de la Castellana hasta el campo, o el autobús sustitutivo gratuito S10 entre Nuevos Ministerios y Cuzco, con parada en la zona de Plaza de Lima junto al estadio.`,
          "Después del partido, muchos volvieron al sur en Metro o bus hasta Espoz y Mina 7.",
        ],
      },
      miercoles: {
        title: "Miércoles 16 (ya jugado): Rayo Majadahonda–Osasuna, Copa",
        bullets: [
          "CF Rayo Majadahonda–CA Osasuna, Copa del Rey, dieciseisavos de final",
          "Se jugó el miércoles 16 de diciembre de 2026, 21:00 (hora de Madrid)",
          "Estadio Cerro del Espino, Calle Cerro del Espino s/n, Majadahonda",
          "Se emitió en directo en nuestras pantallas en O'Connell St",
        ],
        note: "Partido ya disputado. Fecha y hora según el cuadro de dieciseisavos publicado por la RFEF.",
        rfefLabel: "Fechas y horarios de dieciseisavos (RFEF)",
        transportTitle: "Cómo se fue de Puerta del Sol a Majadahonda (Cerro del Espino)",
        transportParas: [
          "El estadio está en el municipio de Majadahonda, al oeste de Madrid; el trayecto fue más largo que hasta el Bernabéu (referencia, partido ya jugado).",
          "Desde Sol: Metro línea 3 hasta Moncloa. Desde el intercambiador de Moncloa, líneas interurbanas del Consorcio 653, 654 o 655 hacia Majadahonda (listadas en majadahonda.org). El Rayo Majadahonda indica paradas en la zona Moreras o en la rotonda del Cerro del Espino según la línea (rayomajadahonda.com y crtm.es).",
          "Otra opción fue Cercanías C-7 o C-10 hasta la estación Majadahonda (renfe.com / majadahonda.org), con el último tramo en autobús local o taxi.",
        ],
      },
      pub: {
        title: "Pub junto a Sol, rojillo bienvenido",
        paras: [
          "O'Connell St es una sala independiente cerca de Sol: cerveza de grifo, cocina y varias pantallas. Quien se quedó en el centro vio ambos partidos en directo en nuestras pantallas.",
          "Navarra y Madrid comparten huso horario; las 21:00 fueron las mismas en el campo y en Espoz y Mina 7.",
        ],
      },
      plan: {
        title: "Cómo fue esa semana (hora de Madrid)",
        paras: [
          "El domingo 13 de diciembre, a las 21:00, el Real Madrid–CA Osasuna se jugó en el Santiago Bernabéu (LaLiga jornada 16).",
          "El miércoles 16 de diciembre, a las 21:00, el CF Rayo Majadahonda–CA Osasuna se jugó en el Estadio Cerro del Espino (Copa del Rey, dieciseisavos).",
          "Ambos partidos se emitieron en directo en nuestras pantallas. Los próximos partidos están en la Agenda.",
        ],
      },
    },
    hoursTitle: "Horario de O'Connell St (según esta web)",
    hoursBullets: [
      "Lunes a jueves: 18:00–03:00",
      "Viernes y sábado: 16:00–03:30",
      "Domingo: 16:00–03:00",
          ],
    hoursNote:
      "Horario publicado en la página de ubicación de O'Connell St. Esta guía no modifica el resto del sitio.",
    getting: "Dónde estamos",
    links: [
      { href: "/es/whats-on", label: "Agenda: próximos partidos" },
      { href: "/es/location", label: "Horario y ubicación" },
      { href: "/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol", label: "Crónica: domingo 13 en Sol" },
    ],
    alt: "Pantallas y barra en O'Connell St, pub irlandés junto a Puerta del Sol, antes de un partido de fútbol",
    rfefUrl: RFEF_COPA_URL,
  },
} as const;