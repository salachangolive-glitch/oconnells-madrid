import type { RmBarcaBasketData } from "@/lib/articles/rm-barca-basket-types";

/**
 * Real Madrid v FC Barcelona, EuroLeague round 15 — TONIGHT Thu 3 Dec 2026, 20:45 Madrid,
 * Movistar Arena. Event-day timeline angle (ES primary + EN twin): when to arrive, live on our
 * screens, after the final buzzer. Routine «OC eventos importantes con antelación», run
 * 3 Dec 2026 10:00 (T-0), third article of the family.
 * Facts re-read 3 Dec 2026 ~10:10 Europe/Madrid:
 *  - api-live.euroleague.net v2 E2026 game 145: round 15, localDate 2026-12-03T20:45,
 *    utcDate 19:45Z, confirmedDate + confirmedHour true, played false, MOVISTAR ARENA,
 *    Avenida de Felipe II 1, 28009 Madrid.
 *  - movistararena.es event page: «Jueves 3 de diciembre de 2026 a las 20:45h»,
 *    startDate 2026-12-03T20:45:00+01:00, «Apertura 19:45h» (arena doors, as listed there).
 *  - Thursday hours 18:00–03:00 (lib/venue.ts HOURS.monThu).
 *  - No TV channel, no prices, no other bars, no invented travel times.
 */
export const RM_BARCA_TONIGHT_DEC3: RmBarcaBasketData = {
  paths: {
    es: "/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol",
    en: "/news/real-madrid-barcelona-basketball-tonight-timeline-sol",
  },
  published: "2026-12-03T10:00:00+01:00",
  start: "2026-12-03T20:45:00+01:00",
  arenaUrl:
    "https://www.movistararena.es/programacion/evento/real-madrid-vs-fc-barcelona-jornada-15-euroliga-26-27/3-12-2026/20:45",
  pastEvent: true,
  copy: {
    es: {
      title: "Real Madrid–Barça 3 dic 20:45: evento pasado · horarios junto a Sol",
      description:
        "El Real Madrid–FC Barcelona de Euroliga del jueves 3 de diciembre de 2026 (20:45, Movistar Arena) ya se jugó. Archivo de los horarios de la noche en O'Connell St junto a Sol. Consulta la Agenda para lo próximo.",
      eyebrow: "Evento pasado · Euroliga · jornada 15 · jueves 3 de diciembre de 2026 · 20:45",
      h1: "Real Madrid–Barça del 3 de diciembre: horarios de la noche junto a Sol",
      lead:
        "El jueves 3 de diciembre de 2026 el Clásico de baloncesto empezó a las 20:45 en el Movistar Arena. Esta página recoge los horarios de la tarde-noche, de las 18:00 a las 03:00, tal como organizaba el grupo en O'Connell St, Espoz y Mina 7, a menos de un minuto de la Puerta del Sol.",
      sportsEventName: "Real Madrid–FC Barcelona (Euroliga)",
      dir: "Cómo llegar",
      sections: {
        game: {
          title: "El partido",
          bullets: [
            "Real Madrid–FC Barcelona, Euroliga, jornada 15",
            "Jueves 3 de diciembre de 2026, 20:45 (hora de Madrid)",
            "Movistar Arena, Avenida de Felipe II, Madrid · apertura de puertas 19:45 según el pabellón",
          ],
          note: "Fecha, hora y apertura según la Euroliga (partido E2026 / 145) y la web del Movistar Arena.",
          arenaLabel: "Página del evento en el Movistar Arena",
        },
        plan: {
          title: "Horario de la tarde-noche",
          bullets: [
            "18:00 — abrimos. Punto de encuentro en Espoz y Mina 7: quien llegue antes espera dentro.",
            "19:45 — el Movistar Arena abre puertas. Si tienes entrada, sal desde Sol con margen: Metro línea 2 hasta Goya, directo y sin transbordo.",
            "20:45 — salto inicial. Sin entrada, lo ves en directo en nuestras pantallas.",
            "Tras la bocina final — línea 2 de Goya a Sol y a menos de un minuto estás de vuelta aquí.",
            "Hasta las 03:00 — seguimos abiertos para comentar el partido.",
          ],
        },
        noTicket: {
          title: "Sin entrada: llega pronto",
          paras: [
            "Esa noche el Clásico salió en directo en nuestras pantallas, con cerveza de grifo y ambiente de pub irlandés. Madridistas y culés, todos bienvenidos.",
            "No hay reservas: se entra por orden de llegada. En una noche de Clásico conviene llegar con tiempo después de las 18:00.",
          ],
        },
        after: {
          title: "Después del partido",
          paras: [
            "Si vuelves del Movistar Arena, la línea 2 te deja en Sol sin transbordo. Sal a la Puerta del Sol, entra por Espoz y Mina y en menos de un minuto estás en la puerta.",
            "Ese jueves cerramos a las 03:00, como todos los jueves: había tiempo de sobra para el análisis del partido.",
          ],
        },
      },
      getting: "Dónde estamos",
      address: "O'Connell St · Calle de Espoz y Mina 7 · junto a la Puerta del Sol, Madrid.",
      links: [
        { href: "/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol", label: "El Clásico de baloncesto: plan de la tarde" },
        { href: "/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol", label: "Afición del Barça en Madrid: punto de encuentro" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Horario y ubicación" },
      ],
      other: { href: "/news/real-madrid-barcelona-basketball-tonight-timeline-sol", label: "Read in English", lang: "en" },
      alt: "Barra de O'Connell St, pub irlandés junto a la Puerta del Sol, la noche del Clásico de baloncesto",
    },
    en: {
      title: "Real Madrid v Barça 3 Dec 20:45: past event · evening timeline near Sol",
      description:
        "Real Madrid v FC Barcelona, EuroLeague, Thursday 3 December 2026, 20:45, Movistar Arena, has taken place. Archive of the evening timeline at O'Connell St near Sol. See What's On for what's next.",
      eyebrow: "Past event · EuroLeague · round 15 · Thursday 3 December 2026 · 20:45",
      h1: "Real Madrid v Barça on 3 December: evening timeline near Sol",
      lead:
        "On Thursday 3 December 2026 basketball's El Clásico tipped off at 20:45 at the Movistar Arena. This page records the evening timeline from 18:00 to 03:00 as groups planned it from O'Connell St at Espoz y Mina 7, less than a minute from Puerta del Sol.",
      sportsEventName: "Real Madrid v FC Barcelona (EuroLeague)",
      dir: "Get directions",
      sections: {
        game: {
          title: "The game",
          bullets: [
            "Real Madrid v FC Barcelona, EuroLeague, round 15",
            "Thursday 3 December 2026, 20:45 Madrid time",
            "Movistar Arena, Avenida de Felipe II, Madrid · arena doors 19:45 as listed by the venue",
          ],
          note: "Date, tip-off and doors as listed by the EuroLeague (game E2026 / 145) and the Movistar Arena website.",
          arenaLabel: "Movistar Arena event page",
        },
        plan: {
          title: "Evening timeline",
          bullets: [
            "18:00 — we open. Meeting point at Espoz y Mina 7: whoever arrives first waits inside.",
            "19:45 — Movistar Arena doors open. Got a ticket? Leave Sol with margin: Metro line 2 to Goya, direct with no change.",
            "20:45 — tip-off. No ticket? Watch it live on our screens.",
            "After the final buzzer — line 2 from Goya back to Sol and you're at our door in less than a minute.",
            "Until 03:00 — we stay open to talk through the game.",
          ],
        },
        noTicket: {
          title: "No ticket: arrive early",
          paras: [
            "That night the Clásico was live on our screens, with beer on tap and a proper Irish pub atmosphere. Real Madrid and Barça fans all welcome.",
            "There are no reservations: first come, first served. On a Clásico night it pays to arrive soon after 18:00.",
          ],
        },
        after: {
          title: "After the game",
          paras: [
            "Coming back from the Movistar Arena? Line 2 takes you to Sol with no change. Walk out onto Puerta del Sol, into Espoz y Mina, and you're at our door in less than a minute.",
            "That Thursday we closed at 03:00: plenty of time for the post-game debate.",
          ],
        },
      },
      getting: "Find us",
      address: "O'Connell St · Calle de Espoz y Mina 7 · near Puerta del Sol, Madrid.",
      links: [
        { href: "/news/real-madrid-barcelona-basketball-thursday-sol", label: "Basketball's El Clásico: your evening plan" },
        { href: "/news/barca-fans-madrid-basketball-clasico-sol", label: "Barça fans in Madrid: meeting point" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Opening hours and location" },
      ],
      other: { href: "/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol", label: "Leer en español", lang: "es" },
      alt: "Bar at O'Connell St Irish pub near Puerta del Sol on basketball's El Clásico night",
    },
  },
};
