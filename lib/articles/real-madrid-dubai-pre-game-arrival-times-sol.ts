import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Eighth article for Real Madrid v Dubai Basketball (T-7): pre-game plan & what time to arrive near Sol (Tue 29 Dec 2026).
 * Verified via Radar 22 Dec 2026 (EuroLeague feed E2026_195, confirmedHour: true):
 *   Tue 29 Dec 2026, 21:00 Madrid, EuroLeague Round 20, arena at Goya.
 * Tuesday opening hours at O'Connell St: 18:00-03:00 (lib/venue.ts HOURS).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 22 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_DUBAI_PRE_GAME_ARRIVAL: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-pre-game-arrival-times-sol",
    es: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol",
  },
  published: "2026-12-22T10:25:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Dubai Basketball (EuroLeague Round 20)",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Real Madrid v Dubai Basketball pre-game near Sol: what time to arrive, Tue 29 Dec",
      description:
        "Pre-game plan for Real Madrid v Dubai Basketball (Tue 29 Dec 2026, 21:00): meet from 18:30 at O'Connell St, less than a minute from Sol, then Metro line 2 to Goya, or stay to watch live near Sol.",
      eyebrow: "EuroLeague · Round 20 · Tuesday 29 December 2026 · 21:00 Madrid",
      h1: "Real Madrid v Dubai Basketball: pre-game plan and what time to arrive near Sol",
      lead:
        "Real Madrid host Dubai Basketball on Tuesday 29 December at 21:00 in EuroLeague Round 20. O'Connell St at Espoz y Mina 7, less than a minute from Sol, opens at 18:00 on Tuesdays and works as a fans' meeting point for a pre-game drink before you ride Metro line 2 to Goya, or for watching the whole game live near Sol.",
      screeningName: "Real Madrid v Dubai Basketball pre-game meeting point and live on screen at O'Connell St",
      sections: [
        {
          title: "Pre-game timeline on Tuesday 29 December",
          list: [
            "18:00 — O'Connell St opens near Puerta del Sol",
            "18:30–19:30 — pre-game drinks at the fans' meeting point",
            "19:45 at the latest — head to Sol station for Metro line 2 towards Goya (four direct stops)",
            "21:00 — tip-off at the arena, and live on our screens near Sol",
          ],
          note: "Tip-off time confirmed in the EuroLeague schedule (Round 20).",
        },
        {
          title: "Got a ticket? Leave Sol with time to spare",
          paras: [
            "Line 2 runs direct from Sol to Goya in four stops, and the arena is a short walk from Goya station. Leaving the pub by 19:45 gives you a relaxed margin for the walk, security and finding your seat well before 21:00.",
          ],
        },
        {
          title: "No ticket? Stay and watch near Sol",
          paras: [
            "If you are in Madrid without a ticket, you can stay at O'Connell St for the full game from 21:00, with plenty of time afterwards: Tuesday closing is 03:00.",
          ],
        },
        {
          title: "Visiting Dubai supporters",
          paras: [
            "Travelling from the Gulf for Christmas week? Espoz y Mina 7 is less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol), an easy landmark to meet your group before the game.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More on Real Madrid v Dubai near Sol",
      links: [
        { href: "/news/real-madrid-dubai-join-after-tip-off-catch-up-sol", label: "Joining Real Madrid v Dubai after tip-off: how to catch up" },
        { href: "/news/real-madrid-dubai-visiting-fans-sol-guide", label: "Visiting Dubai Basketball fans in Madrid: central meeting point near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-sol-hotels-evening-plan", label: "Evening plan from hotels near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-watch-without-ticket-sol", label: "Watch live near Sol without an arena ticket (Tue 29 Dec, 21:00)" },
        { href: "/news/real-madrid-dubai-after-the-game-sol", label: "After the game near Sol" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: { href: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", label: "Leer en español", lang: "es" },
      alt: "O'Connell St Irish pub near Puerta del Sol, pre-game meeting point for Real Madrid v Dubai Basketball",
    },
    es: {
      title: "Previa Real Madrid–Dubai Basketball en Sol: a qué hora llegar, mar 29 dic",
      description:
        "Plan de previa para el Real Madrid–Dubai Basketball (mar 29 dic 2026, 21:00): queda desde las 18:30 en O'Connell St, a menos de un minuto de Sol, y después Metro línea 2 a Goya, o quédate a verlo en directo.",
      eyebrow: "Euroliga · Jornada 20 · Martes 29 de diciembre de 2026 · 21:00 Madrid",
      h1: "Real Madrid–Dubai Basketball: plan de previa y a qué hora llegar a Sol",
      lead:
        "El Real Madrid recibe al Dubai Basketball el martes 29 de diciembre a las 21:00 en la jornada 20 de la Euroliga. O'Connell St, en Espoz y Mina 7 y a menos de un minuto de Sol, abre a las 18:00 los martes y es punto de encuentro para tomar algo antes de coger la línea 2 de Metro hacia Goya, o para ver el partido entero en directo junto a Sol.",
      screeningName: "Punto de encuentro de previa y Real Madrid–Dubai Basketball en directo en O'Connell St",
      sections: [
        {
          title: "Horario de previa del martes 29 de diciembre",
          list: [
            "18:00 — apertura de O'Connell St junto a la Puerta del Sol",
            "18:30–19:30 — previa en el punto de encuentro",
            "19:45 como tarde — salida hacia la estación de Sol, línea 2 dirección Goya (cuatro paradas directas)",
            "21:00 — salto inicial en el pabellón y en directo en nuestras pantallas junto a Sol",
          ],
          note: "Hora de inicio confirmada en el calendario de la Euroliga (jornada 20).",
        },
        {
          title: "¿Tienes entrada? Sal de Sol con margen",
          paras: [
            "La línea 2 va directa de Sol a Goya en cuatro paradas, y el pabellón está a un paseo corto de la estación de Goya. Salir del pub hacia las 19:45 te deja margen para el paseo, el control de acceso y llegar a tu asiento bien antes de las 21:00.",
          ],
        },
        {
          title: "¿Sin entrada? Quédate a verlo en Sol",
          paras: [
            "Si estás en Madrid sin entrada, puedes quedarte en O'Connell St todo el partido desde las 21:00, con tiempo de sobra después: los martes cerramos a las 03:00.",
          ],
        },
        {
          title: "Aficionados de Dubái de visita",
          paras: [
            "¿Vienes del Golfo en la semana de Navidad? Espoz y Mina 7 está a menos de un minuto a pie de la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías Sol), un punto fácil para reunirte con tu grupo antes del partido.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre el Real Madrid–Dubai en Sol",
      links: [
        { href: "/es/noticias/real-madrid-dubai-llegar-con-partido-empezado-sol", label: "Real Madrid–Dubai: cómo ponerte al día si llegas con el partido empezado" },
        { href: "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", label: "Aficionados visitantes de Dubai Basketball en Madrid: punto de encuentro en Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", label: "Plan de noche desde hoteles junto a Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol", label: "Ver el partido en directo junto a Sol sin entrada (mar 29 dic, 21:00)" },
        { href: "/es/noticias/real-madrid-dubai-despues-del-partido-sol", label: "Después del partido en Sol" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: { href: "/news/real-madrid-dubai-pre-game-arrival-times-sol", label: "Read in English", lang: "en" },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol, punto de encuentro de previa del Real Madrid–Dubai Basketball",
    },
  },
};
