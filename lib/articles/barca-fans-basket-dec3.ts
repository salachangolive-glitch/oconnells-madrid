import type { RmBarcaBasketData } from "@/lib/articles/rm-barca-basket-types";

/**
 * Barça supporters in Madrid for Real Madrid v FC Barcelona, EuroLeague round 15 —
 * Thu 3 Dec 2026, 20:45 Madrid, Movistar Arena. Visiting-fans angle (ES primary + EN twin).
 * Routine «OC eventos importantes con antelación», run 2 Dec 2026 17:00 (T-1), second article.
 * Facts re-read 2 Dec 2026 ~17:20: movistararena.es event page «Jueves 3 de diciembre de 2026
 * a las 20:45h», Av. de Felipe II, 28009 Madrid; EuroLeague E2026 game 145 (see
 * real-madrid-barcelona-basket-dec3.ts). Thursday hours 18:00–03:00 (lib/venue.ts).
 * No TV channel, no prices, no other bars, no invented travel times.
 */
export const RM_BARCA_FANS_DEC3: RmBarcaBasketData = {
  paths: {
    es: "/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol",
    en: "/news/barca-fans-madrid-basketball-clasico-sol",
  },
  published: "2026-12-02T17:00:00+01:00",
  start: "2026-12-03T20:45:00+01:00",
  arenaUrl:
    "https://www.movistararena.es/programacion/evento/real-madrid-vs-fc-barcelona-jornada-15-euroliga-26-27/3-12-2026/20:45",
  copy: {
    es: {
      title: "Afición del Barça en Madrid, jue 3 dic: punto de encuentro en Sol",
      description:
        "¿Vienes a Madrid para el Real Madrid–FC Barcelona de Euroliga del jueves 3 de diciembre (20:45, Movistar Arena)? Punto de encuentro en O'Connell St, a menos de un minuto de Sol, de 18:00 a 03:00.",
      eyebrow: "Euroliga · jornada 15 · jueves 3 de diciembre de 2026 · 20:45 · afición visitante",
      h1: "Culés en Madrid para el Clásico de baloncesto: vuestro punto de encuentro junto a Sol",
      lead:
        "Si llegas a Madrid para ver al Barça en el Movistar Arena el jueves 3 de diciembre a las 20:45, necesitas un sitio fácil para reunir al grupo. O'Connell St, pub irlandés en Espoz y Mina 7, está a menos de un minuto de la Puerta del Sol y abre de 18:00 a 03:00: antes y después del partido, aquí tenéis vuestro punto de encuentro.",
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
          title: "Si vienes de fuera: cómo organizar al grupo",
          bullets: [
            "Una sola dirección para todos: Calle de Espoz y Mina 7, junto a la Puerta del Sol. Fácil de encontrar aunque no conozcas Madrid.",
            "Desde las 18:00 — quien llegue antes espera dentro, sin frío, hasta que esté todo el grupo.",
            "Con margen antes de las 20:45 — Metro línea 2 desde Sol hasta Goya, directo y sin transbordo, para el Movistar Arena.",
            "Sin entrada — el partido se ve en directo en nuestras pantallas.",
            "Tras la bocina — línea 2 de vuelta a Sol y a menos de un minuto estás otra vez aquí.",
          ],
        },
        noTicket: {
          title: "Culés y madridistas, en el mismo bar",
          paras: [
            "Es un pub irlandés, no un bar de un equipo: culés y madridistas, todos bienvenidos. El Clásico se ve en directo en nuestras pantallas, con cerveza de grifo y cocina.",
            "No hay reservas: se entra por orden de llegada, así que un jueves de Clásico compensa venir con tiempo.",
          ],
        },
        after: {
          title: "Después del partido",
          paras: [
            "Los jueves cerramos a las 03:00. Si os quedáis a dormir por el centro, Sol os pilla a mano para comentar el resultado antes de volver al hotel.",
          ],
        },
      },
      getting: "Dónde estamos",
      address: "O'Connell St · Calle de Espoz y Mina 7 · junto a la Puerta del Sol, Madrid.",
      links: [
        { href: "/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol", label: "El Clásico de baloncesto: plan de la tarde" },
        { href: "/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol", label: "Hoy: horarios de la noche" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Horario y ubicación" },
      ],
      other: { href: "/news/barca-fans-madrid-basketball-clasico-sol", label: "Read in English", lang: "en" },
      alt: "Barra de O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro antes del partido",
    },
    en: {
      title: "Barça fans in Madrid, Thu 3 Dec: meeting point near Sol",
      description:
        "Travelling to Madrid for Real Madrid v FC Barcelona in the EuroLeague on Thursday 3 December (20:45, Movistar Arena)? Meet at O'Connell St, less than a minute from Sol, 18:00–03:00.",
      eyebrow: "EuroLeague · round 15 · Thursday 3 December 2026 · 20:45 · away fans",
      h1: "Barça fans in Madrid for basketball's El Clásico: your meeting point near Sol",
      lead:
        "Coming to Madrid to watch Barça at the Movistar Arena on Thursday 3 December at 20:45? You need one easy place to gather the group. O'Connell St, an Irish pub at Espoz y Mina 7, is less than a minute from Puerta del Sol and open 18:00–03:00: your fans meeting point before and after the game.",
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
          title: "Visiting? How to gather the group",
          bullets: [
            "One address for everyone: Calle de Espoz y Mina 7, by Puerta del Sol. Easy to find even if you don't know Madrid.",
            "From 18:00 — whoever arrives first waits inside, out of the cold, until the whole group is here.",
            "Leave with margin before 20:45 — Metro line 2 from Sol to Goya, direct with no change, for the Movistar Arena.",
            "No ticket — the game is live on our screens.",
            "After the buzzer — line 2 back to Sol and you're at our door in less than a minute.",
          ],
        },
        noTicket: {
          title: "Barça and Real Madrid fans, same bar",
          paras: [
            "This is an Irish pub, not a club bar: Barça and Real Madrid supporters all welcome. The game is live on our screens, with beer on tap and food from the kitchen.",
            "There are no reservations: first come, first served, so on a Clásico Thursday it pays to arrive early.",
          ],
        },
        after: {
          title: "After the game",
          paras: [
            "On Thursdays we close at 03:00. Staying in the centre? Sol is right on your way to talk through the result before heading back to the hotel.",
          ],
        },
      },
      getting: "Find us",
      address: "O'Connell St · Calle de Espoz y Mina 7 · near Puerta del Sol, Madrid.",
      links: [
        { href: "/news/real-madrid-barcelona-basketball-thursday-sol", label: "Basketball's El Clásico: your evening plan" },
        { href: "/news/real-madrid-barcelona-basketball-tonight-timeline-sol", label: "Tonight: evening timeline" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Opening hours and location" },
      ],
      other: { href: "/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol", label: "Leer en español", lang: "es" },
      alt: "Bar at O'Connell St Irish pub near Puerta del Sol, a meeting point before the game",
    },
  },
};
