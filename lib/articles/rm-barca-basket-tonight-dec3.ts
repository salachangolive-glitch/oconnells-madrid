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
  copy: {
    es: {
      title: "Real Madrid–Barça hoy a las 20:45: horarios de la noche junto a Sol",
      description:
        "Hoy jueves 3 de diciembre, Real Madrid–FC Barcelona de Euroliga a las 20:45 en el Movistar Arena. Horarios de la noche y punto de encuentro en O'Connell St, a menos de un minuto de Sol, de 18:00 a 03:00.",
      eyebrow: "Hoy · Euroliga · jornada 15 · jueves 3 de diciembre de 2026 · 20:45",
      h1: "Real Madrid–Barça hoy: a qué hora llegar y qué hacer después del partido",
      lead:
        "Hoy es el día: Real Madrid y FC Barcelona juegan esta noche a las 20:45 en el Movistar Arena. Aquí tienes los horarios de la tarde, de las 18:00 a las 03:00, para organizarte con tu gente desde O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de la Puerta del Sol.",
      sportsEventName: "Real Madrid–FC Barcelona (Euroliga)",
      dir: "Cómo llegar",
      sections: {
        game: {
          title: "El partido de esta noche",
          bullets: [
            "Real Madrid–FC Barcelona, Euroliga, jornada 15",
            "Hoy, jueves 3 de diciembre de 2026, 20:45 (hora de Madrid)",
            "Movistar Arena, Avenida de Felipe II, Madrid · apertura de puertas 19:45 según el pabellón",
          ],
          note: "Fecha, hora y apertura según la Euroliga (partido E2026 / 145) y la web del Movistar Arena. Si algo cambia a última hora, manda lo que publiquen ellos.",
          arenaLabel: "Página del evento en el Movistar Arena",
        },
        plan: {
          title: "Hoy, hora a hora",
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
            "El Clásico de esta noche sale en directo en nuestras pantallas, con cerveza de grifo y ambiente de pub irlandés. Madridistas y culés, todos bienvenidos.",
            "No hay reservas: se entra por orden de llegada. En una noche de Clásico, cuanto antes llegues después de las 18:00, más fácil será quedarte con tu grupo junto.",
          ],
        },
        after: {
          title: "Después del partido",
          paras: [
            "Si vuelves del Movistar Arena, la línea 2 te deja en Sol sin transbordo. Sal a la Puerta del Sol, entra por Espoz y Mina y en menos de un minuto estás en la puerta.",
            "Esta noche cerramos a las 03:00, como todos los jueves: hay tiempo de sobra para el análisis del partido.",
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
      title: "Real Madrid v Barça tonight 20:45: your evening timeline near Sol",
      description:
        "Tonight, Thursday 3 December: Real Madrid v FC Barcelona, EuroLeague, 20:45 at the Movistar Arena. Evening timeline and meeting point at O'Connell St, less than a minute from Sol, 18:00–03:00.",
      eyebrow: "Tonight · EuroLeague · round 15 · Thursday 3 December 2026 · 20:45",
      h1: "Real Madrid v Barça tonight: when to arrive and what to do after the game",
      lead:
        "It's game day: Real Madrid and FC Barcelona meet tonight at 20:45 at the Movistar Arena. Here is the evening timeline, from 18:00 to 03:00, to plan your night from O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Puerta del Sol.",
      sportsEventName: "Real Madrid v FC Barcelona (EuroLeague)",
      dir: "Get directions",
      sections: {
        game: {
          title: "Tonight's game",
          bullets: [
            "Real Madrid v FC Barcelona, EuroLeague, round 15",
            "Tonight, Thursday 3 December 2026, 20:45 Madrid time",
            "Movistar Arena, Avenida de Felipe II, Madrid · arena doors 19:45 as listed by the venue",
          ],
          note: "Date, tip-off and doors as listed by the EuroLeague (game E2026 / 145) and the Movistar Arena website. If anything changes late, their listing takes priority.",
          arenaLabel: "Movistar Arena event page",
        },
        plan: {
          title: "Tonight, hour by hour",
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
            "Tonight's Clásico is live on our screens, with beer on tap and a proper Irish pub atmosphere. Real Madrid and Barça fans all welcome.",
            "There are no reservations: first come, first served. On a Clásico night, the earlier you arrive after 18:00, the easier it is to keep your group together.",
          ],
        },
        after: {
          title: "After the game",
          paras: [
            "Coming back from the Movistar Arena? Line 2 takes you to Sol with no change. Walk out onto Puerta del Sol, into Espoz y Mina, and you're at our door in less than a minute.",
            "Tonight we close at 03:00, like every Thursday: plenty of time for the post-game debate.",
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
