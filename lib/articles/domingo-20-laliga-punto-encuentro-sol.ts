/**
 * Domingo 20 dic 2026 — Rayo–Málaga 14:00 (Vallecas) + Getafe–Levante 18:30 (Coliseum).
 * ES-only guide at O'Connell St. Fixtures 2026-12-20-rayo-malaga (listAsLiveScreening false)
 * and 2026-12-20-getafe-levante. Sunday doors 16:00 (lib/venue.ts HOURS).
 * Getafe kick-off verified on getafecf.com (read 2026-12-06).
 */
export const DOMINGO_20_LALIGA_SOL = {
  path: "/es/noticias/domingo-20-diciembre-laliga-punto-encuentro-sol",
  published: "2026-12-06T09:15:00+01:00",
  getafeStart: "2026-12-20T18:30:00+01:00",
  copy: {
    title:
      "Domingo 20 dic: Rayo–Málaga y Getafe–Levante, punto de encuentro en Sol",
    description:
      "LaLiga domingo 20 de diciembre de 2026: Rayo–Málaga a las 14:00 en Vallecas (punto de encuentro después del partido, sin emisión) y Getafe–Levante a las 18:30 en el Coliseum en directo en nuestras pantallas en O'Connell St, Calle de Espoz y Mina 7.",
    eyebrow: "LaLiga · domingo 20 de diciembre de 2026 · J17 · Sol",
    h1: "Un domingo de dos estadios: Málaga en Vallecas, afición del Levante en Getafe — y O'Connell St como referencia",
    lead:
      "El domingo 20 de diciembre Madrid acoge Rayo Vallecano–Málaga a las 14:00 en el estadio de Vallecas y Getafe–Levante a las 18:30 en el Coliseum, jornada 17 de LaLiga. En O'Connell St, pub irlandés en Calle de Espoz y Mina 7, a menos de un minuto de Puerta del Sol, una sola dirección para quedar con el grupo: sin reservas, acceso por orden de llegada.",
    alt: "Barra y grifos en O'Connell St, Espoz y Mina 7, junto a Sol",
    meetingFold: {
      address:
        "O'Connell St · Calle de Espoz y Mina 7 · junto a Puerta del Sol, Madrid.",
      mapsLabel: "Abrir O'Connell St en Google Maps",
      fcfs: "Sin reservas, acceso por orden de llegada.",
      solProximity:
        "Metro Sol (líneas 1, 2 y 3) y Cercanías Sol; Espoz y Mina sale del lado este de la plaza.",
    },
    sections: {
      domingo: {
        title: "Domingo 20: qué emitimos y qué es solo punto de encuentro",
        paras: [
          "Los sábados y domingos abrimos a las 16:00. El Rayo–Málaga empieza a las 14:00 en Vallecas, antes de esa hora: no lo contamos como partido en el pub ni anunciamos señal en sala a las 14:00.",
          "Cuando abrimos a las 16:00, quien haya estado en Vallecas puede pasar por Espoz y Mina 7 para seguir el día con el grupo: cerveza de grifo, cocina y charla del partido sin cambiar de zona en el centro.",
          "El Getafe–Levante a las 18:30 en el Coliseum sí está en nuestra Agenda como partido en directo en nuestras pantallas desde el pitido inicial.",
        ],
      },
      rayo: {
        title: "Rayo Vallecano–Málaga (14:00, Vallecas)",
        bullets: [
          "LaLiga, jornada 17 · domingo 20 de diciembre de 2026 · 14:00 hora de Madrid",
          "Estadio de Vallecas, Madrid",
          "Sin emisión en O'Connell St a las 14:00",
          "Punto de encuentro después del partido desde las 16:00, cuando abrimos",
        ],
        note: "Hora según el listado de partidos de O'Connell St para el 20 de diciembre. Si LaLiga mueve el horario, compruébalo el mismo día.",
      },
      getafe: {
        title: "Getafe–Levante (18:30, Coliseum)",
        bullets: [
          "LaLiga, jornada 17 · domingo 20 de diciembre de 2026 · 18:30 hora de Madrid",
          "Coliseum, Getafe",
          "En directo en nuestras pantallas en O'Connell St",
          "Afición visitante valenciana y levantinista: bienvenida antes y después del partido en Sol",
          "Cadena de TV: sin nombre en nuestra Agenda",
        ],
        note: "Hora de inicio confirmada en getafecf.com (leída el 6 de diciembre de 2026). El domingo cerramos a las 03:00 según el horario publicado en esta web.",
      },
      antes: {
        title: "Antes del Getafe–Levante",
        paras: [
          "Si vienes del Coliseum o del sur de Madrid y el plan es ver el 18:30 en Sol, sal con tiempo: el pub abre a las 16:00 y el centro se llena en domingo por la tarde.",
          "Si el grupo mezcla gente del Rayo–Málaga y del Getafe–Levante, podéis cruzaros en Espoz y Mina 7 a partir de las 16:00 y dejar resuelta la mesa antes del segundo partido.",
        ],
      },
      despues: {
        title: "Después del Rayo–Málaga y del Getafe–Levante",
        paras: [
          "Tras el 14:00 en Vallecas, la dirección fija es Calle de Espoz y Mina 7: un sitio para reunir afición malaguista y del Rayo sin buscar otra calle cerca de Sol.",
          "Cuando acabe el Getafe–Levante en pantalla, la barra sigue abierta hasta las 03:00 ese domingo: margen para comentar el partido sin correr al último metro.",
        ],
      },
    },
    hoursTitle: "Horario de O'Connell St (domingo 20)",
    links: [
      { href: "/es/whats-on", label: "Agenda" },
      { href: "/es/location", label: "Ubicación y horario" },
      { href: "/es/watch-football-madrid", label: "Ver fútbol en Sol" },
    ],
    dir: "Cómo llegar (Google Maps)",
  },
} as const;