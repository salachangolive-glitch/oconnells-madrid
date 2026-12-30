/**
 * Real Madrid v FC Barcelona, EuroLeague round 15 — Thu 3 Dec 2026, 20:45 Madrid, Movistar Arena.
 * National audience: ES page primary + EN twin (hreflang pair). Routine «OC eventos importantes
 * con antelación», run 2 Dec 2026 10:00 (T-1).
 * Facts (read 2 Dec 2026):
 *  - api-live.euroleague.net v2 E2026 game 145: round 15, localDate 2026-12-03T20:45,
 *    utcDate 2026-12-03T19:45Z, confirmedDate + confirmedHour true, venue MOVISTAR ARENA,
 *    Avenida de Felipe II 1, 28009 Madrid.
 *  - movistararena.es event page: «Jueves 3 de diciembre de 2026 a las 20:45h»,
 *    startDate 2026-12-03T20:45:00+01:00. Doors time not listed → not stated.
 *  - Live at O'Connell St: owner rule 26 Nov 2026 11:13 (all major sport incl. basketball).
 *  - Thursday hours 18:00–03:00 (lib/venue.ts OPENING_HOURS monThu).
 *  - No TV channel, no prices, no other bars.
 */
export const RM_BARCA_BASKET_DEC3 = {
  paths: {
    es: "/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol",
    en: "/news/real-madrid-barcelona-basketball-thursday-sol",
  },
  published: "2026-12-02T10:00:00+01:00",
  start: "2026-12-03T20:45:00+01:00",
  arenaUrl:
    "https://www.movistararena.es/programacion/evento/real-madrid-vs-fc-barcelona-jornada-15-euroliga-26-27/3-12-2026/20:45",
  pastEvent: true,
  copy: {
    es: {
      title: "Clásico de baloncesto, 3 dic 20:45: evento pasado · Sol",
      description:
        "El Real Madrid–FC Barcelona de Euroliga del jueves 3 de diciembre de 2026 (20:45, Movistar Arena) ya se jugó. Archivo del punto de encuentro en O'Connell St junto a Sol. Consulta la Agenda para lo próximo.",
      eyebrow: "Evento pasado · Euroliga · jornada 15 · jueves 3 de diciembre de 2026 · 20:45",
      h1: "Clásico de baloncesto del 3 de diciembre: punto de encuentro junto a Sol",
      lead:
        "Real Madrid y FC Barcelona se enfrentaron el jueves 3 de diciembre de 2026 a las 20:45 en el Movistar Arena. Antes del partido, O'Connell St en Espoz y Mina 7 — a menos de un minuto de la Puerta del Sol — era el punto de encuentro habitual de las 18:00 a las 03:00.",
      sportsEventName: "Real Madrid–FC Barcelona (Euroliga)",
      dir: "Cómo llegar",
      sections: {
        game: {
          title: "El partido",
          bullets: [
            "Real Madrid–FC Barcelona, Euroliga, jornada 15",
            "Jueves 3 de diciembre de 2026, 20:45 (hora de Madrid)",
            "Movistar Arena, Avenida de Felipe II, Madrid",
          ],
          note: "Fecha, hora y pabellón según la Euroliga (partido E2026 / 145) y el Movistar Arena. Los horarios pueden cambiar: compruébalo antes de salir.",
          arenaLabel: "Página del evento en el Movistar Arena",
        },
        plan: {
          title: "El plan de la tarde",
          bullets: [
            "18:00 — abrimos. Quedad en el centro, en Espoz y Mina 7, sin complicaros con el punto de encuentro.",
            "Con margen antes de las 20:45 — Metro línea 2 desde Sol hasta Goya, directo y sin transbordo: la parada del Movistar Arena.",
            "20:45 — salto inicial. Quien no tenga entrada lo ve en directo en nuestras pantallas, con nosotros.",
            "Tras la bocina — línea 2 de vuelta a Sol y un par de minutos andando hasta la puerta.",
            "Hasta las 03:00 — seguimos abiertos para comentar el partido.",
          ],
        },
        noTicket: {
          title: "Sin entrada: en directo junto a Sol",
          paras: [
            "El Clásico sale en directo en nuestras pantallas. Cerveza de grifo, cocina y ambiente de pub irlandés; madridistas y culés, todos bienvenidos.",
            "No hay reservas: se entra por orden de llegada, así que en una noche así compensa venir con tiempo.",
          ],
        },
        after: {
          title: "Después del partido",
          paras: [
            "Los jueves cerramos a las 03:00. Desde Goya, la línea 2 te deja en Sol sin transbordo; sal por la Puerta del Sol y en menos de un minuto estás en Espoz y Mina 7.",
          ],
        },
      },
      getting: "Dónde estamos",
      address: "O'Connell St · Calle de Espoz y Mina 7 · junto a la Puerta del Sol, Madrid.",
      links: [
        { href: "/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol", label: "Afición del Barça en Madrid: punto de encuentro" },
        { href: "/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol", label: "Horarios de la noche del 3 de diciembre" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Horario y ubicación" },
        { href: "/es/contact", label: "Contacto" },
      ],
      other: { href: "/news/real-madrid-barcelona-basketball-thursday-sol", label: "Read in English", lang: "en" },
      alt: "Grifos de cerveza en la barra de O'Connell St, pub irlandés junto a la Puerta del Sol",
    },
    en: {
      title: "Real Madrid v Barcelona basketball, 3 Dec 20:45: past event · near Sol",
      description:
        "Real Madrid v FC Barcelona, EuroLeague, Thursday 3 December 2026, 20:45, Movistar Arena, has taken place. Archive of the meeting point at O'Connell St near Sol. See What's On for what's next.",
      eyebrow: "Past event · EuroLeague · round 15 · Thursday 3 December 2026 · 20:45",
      h1: "Basketball's El Clásico on 3 December: meeting point near Sol",
      lead:
        "Real Madrid and FC Barcelona met on Thursday 3 December 2026 at 20:45 at the Movistar Arena. Before the game, O'Connell St at Espoz y Mina 7 — less than a minute from Puerta del Sol — was the usual meeting point from 18:00 until 03:00.",
      sportsEventName: "Real Madrid v FC Barcelona (EuroLeague)",
      dir: "Get directions",
      sections: {
        game: {
          title: "The game",
          bullets: [
            "Real Madrid v FC Barcelona, EuroLeague, round 15",
            "Thursday 3 December 2026, 20:45 Madrid time",
            "Movistar Arena, Avenida de Felipe II, Madrid",
          ],
          note: "Date, tip-off and venue as listed by the EuroLeague (game E2026 / 145) and the Movistar Arena. Times can move, so check again before you leave.",
          arenaLabel: "Movistar Arena event page",
        },
        plan: {
          title: "Your evening, step by step",
          bullets: [
            "18:00 — we open. Meet in the centre at Espoz y Mina 7: one easy pin for the whole group.",
            "Leave with margin before 20:45 — Metro line 2 from Sol to Goya, direct with no change: the stop for the Movistar Arena.",
            "20:45 — tip-off. No ticket? Watch it live on our screens with us.",
            "After the buzzer — line 2 back to Sol, then a short walk to our door.",
            "Until 03:00 — we stay open to talk through the game.",
          ],
        },
        noTicket: {
          title: "No ticket? Watch it live near Sol",
          paras: [
            "The game is live on our screens. Beer on tap, food from the kitchen and a proper Irish pub atmosphere; Real Madrid and Barça supporters all welcome.",
            "There are no reservations: it's first come, first served, so on a night like this it pays to arrive early.",
          ],
        },
        after: {
          title: "After the game",
          paras: [
            "On Thursdays we close at 03:00. From Goya, line 2 takes you straight back to Sol with no change; come out at Puerta del Sol and you're at Espoz y Mina 7 in less than a minute.",
          ],
        },
      },
      getting: "Find us",
      address: "O'Connell St · Calle de Espoz y Mina 7 · near Puerta del Sol, Madrid.",
      links: [
        { href: "/news/barca-fans-madrid-basketball-clasico-sol", label: "Barça fans in Madrid: meeting point" },
        { href: "/news/real-madrid-barcelona-basketball-tonight-timeline-sol", label: "Evening timeline, 3 December" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Opening hours and location" },
        { href: "/contact", label: "Contact" },
      ],
      other: { href: "/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol", label: "Leer en español", lang: "es" },
      alt: "Beer taps at the bar of O'Connell St Irish pub near Puerta del Sol",
    },
  },
} as const;
