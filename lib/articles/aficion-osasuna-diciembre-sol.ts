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
    title: "Afición de Osasuna en Madrid, dic 2026: Copa en Majadahonda y punto de encuentro en Sol",
    description:
      "CF Rayo Majadahonda–Osasuna el miércoles 16 de diciembre (21:00, Copa del Rey en Majadahonda): en directo en nuestras pantallas y punto de encuentro en O'Connell St, Espoz y Mina 7, junto a Sol. El Real Madrid–Osasuna del domingo 13 ya se jugó en el Bernabéu.",
    eyebrow: "Copa del Rey · diciembre 2026 · afición navarra · junto a Sol",
    h1: "Rojillos en Madrid: Copa en Majadahonda, misma puerta en Sol",
    lead:
      "Osasuna visita Majadahonda el miércoles 16 de diciembre a las 21:00, dieciseisavos de Copa. El domingo 13 el Real Madrid–Osasuna ya se disputó en el Bernabéu. O'Connell St, pub irlandés en Calle de Espoz y Mina 7, queda a pasos de Puerta del Sol: compartid esa dirección con el grupo y volved al centro después del pitido. El partido de Copa va en directo en nuestras pantallas para quien no viaje al campo o quiera reunirse antes.",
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
        title: "Domingo 13: Real Madrid–Osasuna (21:00)",
        bullets: [
          "Real Madrid–CA Osasuna, LaLiga, jornada 16",
          "Domingo 13 de diciembre de 2026, 21:00 (hora de Madrid)",
          "Estadio Santiago Bernabéu, Avenida de Concha Espina 1, Madrid",
          "En directo en nuestras pantallas en O'Connell St desde el saque",
        ],
        note: "Fecha, hora y estadio según el listado de LaLiga en nuestra Agenda. Los horarios pueden cambiar — compruébalo antes de salir.",
        transportTitle: "De Puerta del Sol hacia el Bernabéu",
        transportParas: [
          "Comparte el pin de Espoz y Mina 7 antes de que alguien del grupo salga hacia el norte.",
          `Desde Sol: Metro línea 1 hasta Tribunal, luego línea 10 hasta Nuevos Ministerios — la parada abierta de la línea 10 más cercana al estadio mientras la estación Santiago Bernabéu sigue cerrada por obras (aviso CRTM, lectura 8 dic 2026: ${CRTM_L10_AVISO}). Unos 10–15 minutos a pie por el Paseo de la Castellana hasta el campo, o el autobús sustitutivo gratuito S10 entre Nuevos Ministerios y Cuzco, con parada en la zona de Plaza de Lima junto al estadio.`,
          "Después del partido, vuelve al sur en Metro o bus y camina hasta Espoz y Mina 7.",
        ],
      },
      miercoles: {
        title: "Miércoles 16: CF Rayo Majadahonda–Osasuna (21:00, Copa)",
        bullets: [
          "CF Rayo Majadahonda–CA Osasuna, Copa del Rey, dieciseisavos de final",
          "Miércoles 16 de diciembre de 2026, 21:00 (hora de Madrid)",
          "Estadio Cerro del Espino, Calle Cerro del Espino s/n, Majadahonda",
          "En directo en nuestras pantallas en O'Connell St desde el saque",
        ],
        note: "Fecha y hora según el cuadro de dieciseisavos publicado por la RFEF. Compruébalo de nuevo el día del partido.",
        rfefLabel: "Fechas y horarios de dieciseisavos (RFEF)",
        transportTitle: "De Puerta del Sol hacia Majadahonda (Cerro del Espino)",
        transportParas: [
          "El estadio está en el municipio de Majadahonda, al oeste de Madrid. Cuenta con margen: es un trayecto más largo que hasta el Bernabéu.",
          "Desde Sol: Metro línea 3 hasta Moncloa. Desde el intercambiador de Moncloa, líneas interurbanas del Consorcio 653, 654 o 655 hacia Majadahonda (listadas en majadahonda.org). El Rayo Majadahonda indica paradas en la zona Moreras o en la rotonda del Cerro del Espino según la línea — revisa rayomajadahonda.com y crtm.es antes de salir.",
          "Alternativa: Cercanías líneas C-7 o C-10 hasta la estación Majadahonda (renfe.com / majadahonda.org); el campo queda a distancia a pie, así que muchos grupos completan el último tramo en autobús local o taxi desde la estación.",
        ],
      },
      pub: {
        title: "Pub junto a Sol, rojillo bienvenido",
        paras: [
          "O'Connell St es una sala independiente cerca de Sol: cerveza de grifo, cocina y varias pantallas. No hace falta elegir entre Bernabéu y pantalla: quien se quede en el centro ve el mismo partido en directo en nuestras pantallas.",
          "Navarra y Madrid comparten fuso horario; el reloj de las 21:00 es el mismo en el campo y en Espoz y Mina 7.",
        ],
      },
      plan: {
        title: "Calendario de esa semana (hora de Madrid)",
        paras: [
          "El domingo 13 de diciembre, a las 21:00, el Real Madrid–CA Osasuna se jugó en el Santiago Bernabéu (LaLiga jornada 16).",
          "Miércoles 16 de diciembre, 21:00 — CF Rayo Majadahonda–CA Osasuna, Estadio Cerro del Espino, Copa del Rey dieciseisavos.",
          "El saque de Copa entra en el horario de O'Connell St publicado en esta web; en el pub se emite en directo en nuestras pantallas.",
        ],
      },
    },
    hoursTitle: "Horario de O'Connell St (según esta web)",
    hoursBullets: [
      "Lunes a jueves: 18:00–03:00",
      "Viernes y sábado: 16:00–03:30",
      "Domingo: 16:00–03:00",
      "Miércoles 16 de diciembre de 2026: el partido de las 21:00 queda dentro de esa franja; en directo en nuestras pantallas.",
    ],
    hoursNote:
      "Horario publicado en la página de ubicación de O'Connell St. Esta guía no modifica el resto del sitio.",
    getting: "Dónde estamos",
    links: [
      { href: "/es/whats-on", label: "Agenda" },
      { href: "/es/location", label: "Horario y ubicación" },
      { href: "/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol", label: "Domingo 13: otras guías en Sol" },
    ],
    alt: "Pantallas y barra en O'Connell St, pub irlandés junto a Puerta del Sol, antes de un partido de fútbol",
    rfefUrl: RFEF_COPA_URL,
  },
} as const;