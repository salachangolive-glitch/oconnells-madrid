import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * Real Madrid v Dubai Basketball, EuroLeague round 20 —
 * Tue 29 Dec 2026, 21:00 Europe/Madrid (20:00Z), Movistar Arena.
 * Verified 2026-12-08 ~10:15 Madrid: api-live.euroleague.net v2 E2026 game 195
 * (localDate 2026-12-29T21:00, utcDate 20:00Z, confirmedDate/confirmedHour true,
 * venue MOVISTAR ARENA, Avenida de Felipe II 1). movistararena.es lists 20:00 —
 * DG ruled 23 Nov 2026 that the EuroLeague feed (21:00) applies. No doors time stated.
 * Tuesday hours 18:00–03:00 (lib/venue.ts HOURS.monThu). Channel not named. T-21 article.
 */
export const RM_DUBAI_BASKET_MEETING_POINT: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol",
    es: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol",
  },
  published: "2026-12-08T10:00:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Dubai Basketball (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  meetingFold: {
    en: {
      address: ADDRESS.full,
      mapsLabel: "Open directions (Google Maps)",
      fcfs: "No reservations — first come, first served.",
      solProximity: "Less than a minute on foot from Puerta del Sol.",
      mapsUrl: GBP_MAPS_CID_URL,
    },
    es: {
      address: ADDRESS.full,
      mapsLabel: "Cómo llegar",
      fcfs: "Por orden de llegada. Sin reservas.",
      solProximity: "A menos de un minuto de Sol (Puerta del Sol).",
      mapsUrl: GBP_MAPS_CID_URL,
    },
  },
  copy: {
    en: {
      title: "Real Madrid v Dubai Basketball, Tue 29 Dec 21:00: meeting point near Sol",
      description:
        "Real Madrid v Dubai Basketball, EuroLeague, Tuesday 29 December 2026, 21:00 at the Movistar Arena. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol: open from 18:00, line 2 to Goya, back after the game.",
      eyebrow: "EuroLeague · Tuesday 29 December 2026 · 21:00 Madrid · Movistar Arena",
      h1: "Real Madrid v Dubai Basketball: a fans' meeting point near Sol before and after the Movistar Arena",
      lead:
        "Dubai Basketball visit Real Madrid in the EuroLeague on Tuesday 29 December, tip-off 21:00 Madrid time at the Movistar Arena. Flying in for the game, or spending the Christmas week in Madrid? O'Connell St, an Irish pub with English-speaking match talk at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point before you head to the arena and after the final buzzer. No ticket? The game is live on our screens.",
      screeningName: "Real Madrid v Dubai Basketball live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Real Madrid v Dubai Basketball, EuroLeague regular season, round 20",
            "Tuesday 29 December 2026, 21:00 Madrid time",
            "Movistar Arena, Avenida de Felipe II 1, Madrid",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Date, tip-off and venue as published by the EuroLeague (game centre, round 20, hour confirmed). Some ticketing listings show a different time; we follow the EuroLeague. Check again closer to the day.",
        },
        {
          title: "Before the game: meet near Sol",
          paras: [
            "We open at 18:00 on Tuesday. Meet your friends here, have a drink and something to talk about before the game. The address is easy to find: walk out of Sol, into Calle de Espoz y Mina, and you are at our door in less than a minute.",
            "There are no reservations — first come, first served — so groups arriving together have the easiest time finding a spot early in the evening.",
          ],
        },
        {
          title: "Getting to the Movistar Arena",
          paras: [
            "From Sol, take Metro line 2 to Goya: direct, with no change. Leave with margin before the 21:00 tip-off — the arena sits by Goya, on Avenida de Felipe II.",
          ],
          note: "Check the Movistar Arena page for its own entry instructions on the day.",
        },
        {
          title: "After the final buzzer",
          paras: [
            "Line 2 from Goya brings you straight back to Sol. We are open until 03:00 on Tuesday, so there is time to come back to the centre and talk the game over.",
            "Not going to the arena? Stay with us and watch it live on our screens from tip-off.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-dubai-tonight-evening-for-two-sol", label: "Tonight: Real Madrid v Dubai as an evening for two" },
        { href: "/news/real-madrid-dubai-join-after-tip-off-catch-up-sol", label: "Joining Real Madrid v Dubai after tip-off: how to catch up" },
        { href: "/news/real-madrid-dubai-friends-predictions-night-sol", label: "Tomorrow: Real Madrid v Dubai predictions night with friends" },
        { href: "/news/real-madrid-dubai-tomorrow-international-students-sol", label: "Tomorrow: Real Madrid v Dubai for international students" },
        { href: "/news/real-madrid-dubai-solo-fans-tuesday-sol", label: "Watching on your own? Solo fans guide for Real Madrid v Dubai (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-three-days-matchday-checklist-sol", label: "3 days out: Tuesday 29 Dec matchday checklist near Sol" },
        { href: "/news/real-madrid-dubai-visiting-fans-sol-guide", label: "Visiting Dubai Basketball fans in Madrid: central meeting point near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-sol-hotels-evening-plan", label: "Evening plan from hotels near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-watch-without-ticket-sol", label: "Watch live near Sol without an arena ticket (Tue 29 Dec, 21:00)" },
        { href: "/news/real-madrid-dubai-pre-game-arrival-times-sol", label: "Pre-game plan & what time to arrive (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-after-the-game-sol", label: "After the game: continuing the night near Sol" },
        { href: "/news/real-madrid-dubai-arena-to-sol-metro", label: "From Movistar Arena to Sol (Metro L2): Real Madrid v Dubai, Tue 29 Dec" },
        { href: "/news/real-madrid-dubai-basketball-christmas-week-sol", label: "Christmas week: watch Real Madrid v Dubai near Sol" },
        { href: "/news/real-madrid-dubai-first-euroleague-game-guide-sol", label: "First EuroLeague game? Real Madrid v Dubai explained" },
        { href: "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol", label: "Real Madrid v Dubai: 21:00 in Madrid, midnight in Dubai" },
        { href: "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol", label: "Plan ahead: organise Tuesday 29 Dec, Real Madrid v Dubai near Sol" },
        { href: "/news/real-madrid-olympiacos-fans-meeting-point-sol", label: "Next EuroLeague night at the arena: Olympiacos fans meeting point near Sol (Thu 7 Jan)" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch sport in Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "The bar and sports screens at O'Connell St Irish pub near Puerta del Sol before a EuroLeague night",
    },
    es: {
      title: "Real Madrid–Dubai Basketball, mar 29 dic 21:00: punto de encuentro en Sol",
      description:
        "Real Madrid–Dubai Basketball, Euroliga, martes 29 de diciembre de 2026, 21:00 en el Movistar Arena. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol: abrimos a las 18:00; línea 2 hasta Goya.",
      eyebrow: "Euroliga · martes 29 de diciembre de 2026 · 21:00 Madrid · Movistar Arena",
      h1: "Real Madrid–Dubai Basketball: punto de encuentro junto a Sol antes y después del Movistar Arena",
      lead:
        "El Dubai Basketball visita al Real Madrid en la Euroliga el martes 29 de diciembre, a las 21:00 hora de Madrid en el Movistar Arena. ¿Vienes a Madrid para el partido o pasas aquí la semana de Navidad? O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de Sol y con charla de partido también en inglés, es punto de encuentro antes de ir al pabellón y después de la bocina final. ¿Sin entrada? El partido va en directo en nuestras pantallas.",
      screeningName: "Real Madrid–Dubai Basketball en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Real Madrid–Dubai Basketball, Euroliga, fase regular, jornada 20",
            "Martes 29 de diciembre de 2026, 21:00 hora de Madrid",
            "Movistar Arena, Avenida de Felipe II 1, Madrid",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Fecha, hora y pabellón según la Euroliga (ficha del partido, jornada 20, hora confirmada). Alguna web de entradas muestra otra hora; seguimos la de la Euroliga. Compruébalo más cerca del día.",
        },
        {
          title: "Antes del partido: quedar junto a Sol",
          paras: [
            "Los martes abrimos a las 18:00. Queda aquí con tu gente, toma algo y calienta el partido. La dirección no tiene pérdida: sales de Sol, entras en la calle de Espoz y Mina y en menos de un minuto estás en la puerta.",
            "No hay reservas, por orden de llegada: a los grupos les resulta más fácil encontrar sitio a primera hora de la tarde.",
          ],
        },
        {
          title: "Cómo ir al Movistar Arena",
          paras: [
            "Desde Sol, Metro línea 2 hasta Goya: directo y sin transbordo. Sal con margen antes de las 21:00; el pabellón está junto a Goya, en la Avenida de Felipe II.",
          ],
          note: "Consulta la web del Movistar Arena para sus indicaciones de acceso el mismo día.",
        },
        {
          title: "Después de la bocina final",
          paras: [
            "La línea 2 te trae de Goya a Sol sin transbordo. Los martes abrimos hasta las 03:00, así que hay tiempo de volver al centro y comentar el partido.",
            "¿No vas al pabellón? Quédate y míralo en directo en nuestras pantallas desde el salto inicial.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-dubai-esta-noche-plan-en-pareja-sol", label: "Esta noche: Real Madrid–Dubai, un plan en pareja" },
        { href: "/es/noticias/real-madrid-dubai-llegar-con-partido-empezado-sol", label: "Real Madrid–Dubai: cómo ponerte al día si llegas con el partido empezado" },
        { href: "/es/noticias/real-madrid-dubai-pronosticos-entre-amigos-sol", label: "Mañana: pronósticos entre amigos para el Real Madrid–Dubai" },
        { href: "/es/noticias/real-madrid-dubai-manana-estudiantes-internacionales-sol", label: "Mañana: Real Madrid–Dubai para estudiantes internacionales" },
        { href: "/es/noticias/real-madrid-dubai-ver-solo-martes-sol", label: "¿Vienes por tu cuenta? Guía del Real Madrid–Dubai (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-tres-dias-guia-partido-sol", label: "A 3 días: guía práctica del martes 29 dic junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", label: "Aficionados visitantes de Dubai Basketball en Madrid: punto de encuentro en Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", label: "Plan de noche desde hoteles junto a Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol", label: "Ver el partido en directo junto a Sol sin entrada (mar 29 dic, 21:00)" },
        { href: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", label: "Previa y a qué hora llegar (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-despues-del-partido-sol", label: "Después del partido: continuar la noche junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro", label: "De Movistar Arena a Sol (Metro L2): Real Madrid–Dubai, mar 29 dic" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol", label: "Semana de Navidad: el Real Madrid–Dubai en Sol" },
        { href: "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol", label: "¿Primera Euroliga? El Real Madrid–Dubai explicado" },
        { href: "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol", label: "Real Madrid–Dubai: 21:00 en Madrid, medianoche en Dubái" },
        { href: "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol", label: "Organiza el plan: martes 29 dic, Real Madrid–Dubai en Sol" },
        { href: "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol", label: "Siguiente noche de Euroliga en el pabellón: punto de encuentro de la afición del Olympiacos en Sol (jue 7 ene)" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver deporte en Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Barra y pantallas deportivas en O'Connell St, pub irlandés junto a Sol, antes de una noche de Euroliga",
    },
  },
};
