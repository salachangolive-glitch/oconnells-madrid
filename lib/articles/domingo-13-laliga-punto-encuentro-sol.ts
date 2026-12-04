/**
 * Domingo 13 dic 2026 — Atlético–Valencia 14:00 (Metropolitano) + Real Madrid–Osasuna 21:00 (Bernabéu).
 * ES-only meeting-point guide at O'Connell St. Fixtures 2026-12-13-atletico-valencia (listAsLiveScreening false)
 * and 2026-12-13-realmadrid-osasuna. Sunday doors 16:00 (lib/venue.ts HOURS, owner DG 3 Dec 2026).
 */
export const DOMINGO_13_LALIGA_SOL = {
  path: "/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol",
  published: "2026-12-04T09:10:00+01:00",
  osasunaStart: "2026-12-13T21:00:00+01:00",
  copy: {
    title:
      "Domingo 13 dic: Atlético–Valencia y Real Madrid–Osasuna, punto de encuentro en Sol",
    description:
      "LaLiga domingo 13 de diciembre de 2026: Atlético–Valencia a las 14:00 en el Metropolitano (punto de encuentro después, sin emisión a las 14:00) y Real Madrid–Osasuna a las 21:00 en el Bernabéu en directo en nuestras pantallas en O'Connell St, Espoz y Mina 7.",
    eyebrow: "LaLiga · domingo 13 de diciembre de 2026 · J16 · punto de encuentro",
    h1: "Dos derbis valencianos en un domingo: cómo queda O'Connell St junto a Sol",
    lead:
      "El domingo 13 de diciembre Madrid juega dos partidos de LaLiga que interesan a la afición visitante española (Valencia y Osasuna): Atlético–Valencia a las 14:00 en el Riyadh Air Metropolitano y Real Madrid–Osasuna a las 21:00 en el Bernabéu. En O'Connell St, pub irlandés en Calle de Espoz y Mina 7, a menos de un minuto de Puerta del Sol, reunís al grupo con una sola dirección: sin reservas, acceso por orden de llegada.",
    alt: "Sala de O'Connell St junto a Puerta del Sol, punto de encuentro de domingo",
    meetingFold: {
      address: "O'Connell St · Calle de Espoz y Mina 7 · junto a Puerta del Sol, Madrid.",
      mapsLabel: "Abrir O'Connell St en Google Maps",
      fcfs: "Sin reservas: acceso por orden de llegada.",
      solProximity: "Metro Sol (líneas 1, 2 y 3) y Cercanías Sol; Espoz y Mina sale del lado este de la plaza.",
    },
    sections: {
      domingo: {
        title: "Domingo 13: qué pasa y qué no emitimos",
        paras: [
          "Los sábados y domingos abrimos a las 16:00 (horario habitual en esta web). El Atlético–Valencia arranca a las 14:00, antes de esa apertura: no lo anunciamos como emisión en pantalla ni como partido en directo en el pub.",
          "Cuando abrimos a las 16:00, quien haya ido al Metropolitano puede usar el bar como punto de encuentro después del partido: cerveza de grifo, cocina y sitio para comentar el 14:00 sin buscar otra dirección en Sol.",
          "Por la noche, Real Madrid–Osasuna a las 21:00 en el Bernabéu sí está en nuestra Agenda como partido en directo en nuestras pantallas desde el saque.",
        ],
      },
      atletico: {
        title: "Atlético de Madrid–Valencia (14:00, Metropolitano)",
        bullets: [
          "LaLiga, jornada 16 · domingo 13 de diciembre de 2026 · 14:00 hora de Madrid",
          "Riyadh Air Metropolitano, Madrid",
          "Sin señal en pantalla a las 14:00 en O'Connell St",
          "Punto de encuentro después del partido a partir de las 16:00, cuando abrimos",
        ],
        note: "Hora de inicio según el listado de partidos de O'Connell St para el 13 de diciembre. Compruébalo el mismo día por si LaLiga mueve el encuentro.",
      },
      osasuna: {
        title: "Real Madrid–Osasuna (21:00, Bernabéu)",
        bullets: [
          "LaLiga, jornada 16 · domingo 13 de diciembre de 2026 · 21:00 hora de Madrid",
          "Estadio Santiago Bernabéu, Madrid",
          "En directo en nuestras pantallas en O'Connell St",
          "Cadena de TV: sin nombre en nuestra Agenda",
        ],
        note: "Entra con tiempo: es domingo por la noche en Sol y no hay reservas.",
      },
      plan: {
        title: "Si vienes del estadio al centro",
        paras: [
          "Desde el Metropolitano, planifica Metro o taxi hacia Sol para llegar cuando el grupo esté reunido — a partir de las 16:00 en Espoz y Mina 7.",
          "Si el plan es solo el Bernabéu nocturno, podéis empezar en el pub antes de las 21:00: una misma sala para el Real Madrid–Osasuna en pantalla.",
        ],
      },
      after: {
        title: "Después de medianoche",
        paras: [
          "Los domingos cerramos a las 03:00. Tras el Osasuna hay margen para quedarse en la barra sin correr hacia el último metro.",
        ],
      },
    },
    hoursTitle: "Horario de O'Connell St (domingo 13)",
    links: [
      { href: "/es/whats-on", label: "Agenda" },
      { href: "/es/location", label: "Ubicación y horario" },
      { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
    ],
    dir: "Cómo llegar (Google Maps)",
  },
} as const;