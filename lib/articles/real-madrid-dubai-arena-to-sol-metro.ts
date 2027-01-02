import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Sixth angle for Real Madrid v Dubai Basketball, EuroLeague round 20 (19 Dec 10:00, T-10):
 * GETTING THERE & BACK — Metro line 2 direct between Puerta del Sol and Movistar Arena (Goya)
 * before tip-off (21:00) and after the final buzzer (open until 03:00 on Tuesday 29 December 2026).
 * Verified 2026-12-19 ~10:20 Madrid:
 *   api-live.euroleague.net v2 E2026 game E2026_195: 2026-12-29T21:00:00 (20:00Z), round 20, MOVISTAR ARENA,
 *     confirmedDate/confirmedHour true, gameStatus Confirmed.
 * Tuesday hours 18:00–03:00 (HOURS.monThu). Channel not named. No prices, no reservations wording.
 * O'Connell St only. Published 19 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_DUBAI_ARENA_TO_SOL_METRO: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-arena-to-sol-metro",
    es: "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro",
  },
  published: "2026-12-19T10:25:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Dubai Basketball (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Movistar Arena to Sol for Real Madrid v Dubai, Tue 29 Dec 21:00",
      description:
        "How to get between Puerta del Sol and Movistar Arena for Real Madrid v Dubai Basketball (Tue 29 Dec 2026, 21:00): direct Metro line 2 Sol–Goya. Meet before or after at O'Connell St, open 18:00–03:00.",
      eyebrow: "EuroLeague · Tuesday 29 December 2026 · 21:00 Madrid · Metro Sol–Goya",
      h1: "From Puerta del Sol to Movistar Arena (and back) for Real Madrid v Dubai Basketball",
      lead:
        "Going to Movistar Arena for Real Madrid v Dubai Basketball on Tuesday 29 December 2026 (tip-off 21:00 Madrid time)? Metro line 2 connects Puerta del Sol directly with Goya, right next to the arena, with no line changes. That makes O'Connell St at Calle de Espoz y Mina 7 — less than a minute from Sol — an easy fans' meeting point before you head to Avenida de Felipe II, and an easy stop back in the centre after the final buzzer.",
      screeningName: "Real Madrid v Dubai Basketball live on screen at O'Connell St",
      sections: [
        {
          title: "The direct Metro link: Sol ↔ Goya (Line 2)",
          list: [
            "Outbound before tip-off: board Metro line 2 at Sol (direction Las Rosas) and get off at Goya — four stops, no transfers.",
            "From Goya exit: walk a couple of minutes to Movistar Arena on Avenida de Felipe II.",
            "Return after the game: board Metro line 2 at Goya (direction Cuatro Caminos) back to Sol, then walk less than a minute to Calle de Espoz y Mina 7.",
          ],
          note: "Game details verified via EuroLeague (round 20, game E2026/195: Tuesday 29 December 2026, 21:00 Madrid time, Movistar Arena, confirmed).",
        },
        {
          title: "Before tip-off: meet near Sol from 18:00",
          paras: [
            "On Tuesday we open at 18:00. If your group is staying around the centre for Christmas week, meeting at Espoz y Mina 7 from 18:30 or 19:00 gives you time for a drink before taking line 2 up to Goya with margin for arena entry before 21:00.",
          ],
        },
        {
          title: "After the final buzzer: back to the centre until 03:00",
          paras: [
            "With a 21:00 tip-off, the game finishes around 23:00. Line 2 runs straight back from Goya to Sol, and O'Connell St stays open until 03:00 on Tuesday night — plenty of time to talk through the game with friends without rushing.",
            "If you do not have a ticket for the arena, you can also watch Real Madrid v Dubai Basketball live on our screens from 21:00.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More on Real Madrid v Dubai",
      links: [
        { href: "/news/real-madrid-dubai-join-after-tip-off-catch-up-sol", label: "Joining Real Madrid v Dubai after tip-off: how to catch up" },
        { href: "/news/real-madrid-dubai-visiting-fans-sol-guide", label: "Visiting Dubai Basketball fans in Madrid: central meeting point near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-sol-hotels-evening-plan", label: "Evening plan from hotels near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-watch-without-ticket-sol", label: "Watch live near Sol without an arena ticket (Tue 29 Dec, 21:00)" },
        { href: "/news/real-madrid-dubai-pre-game-arrival-times-sol", label: "Pre-game plan & what time to arrive (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-after-the-game-sol", label: "After the game: continuing the night near Sol" },
        { href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol", label: "Fans' meeting point near Sol" },
        { href: "/news/real-madrid-dubai-basketball-christmas-week-sol", label: "Christmas week in Madrid: watch near Sol" },
        { href: "/news/real-madrid-dubai-first-euroleague-game-guide-sol", label: "First EuroLeague game guide" },
        { href: "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol", label: "Tip-off time in Madrid & Dubai" },
        { href: "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol", label: "Plan ahead: organise Tuesday 29 Dec" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, connected directly to Movistar Arena by Metro line 2",
    },
    es: {
      title: "De Movistar Arena a Sol en el Real Madrid–Dubai, mar 29 dic 21:00",
      description:
        "Cómo ir y volver entre la Puerta del Sol y el Movistar Arena para el Real Madrid–Dubai Basketball (mar 29 dic 2026, 21:00): Metro línea 2 directa Sol–Goya. Punto de encuentro en O'Connell St, abierto 18:00–03:00.",
      eyebrow: "Euroliga · martes 29 de diciembre de 2026 · 21:00 Madrid · Metro Sol–Goya",
      h1: "De la Puerta del Sol al Movistar Arena (y vuelta) para el Real Madrid–Dubai Basketball",
      lead:
        "¿Vas al Movistar Arena al Real Madrid–Dubai Basketball el martes 29 de diciembre de 2026 (salto inicial a las 21:00 hora de Madrid)? La línea 2 de Metro une directamente Sol y Goya sin trasbordos, justo al lado del pabellón. Eso convierte a O'Connell St, en la calle de Espoz y Mina 7 — a menos de un minuto de la Puerta del Sol —, en punto de encuentro cómodo antes de subir a Felipe II y para volver al centro tras el bocinazo final.",
      screeningName: "Real Madrid–Dubai Basketball en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Conexión directa en Metro: Sol ↔ Goya (línea 2)",
          list: [
            "Ida antes del partido: línea 2 desde Sol (dirección Las Rosas) hasta Goya — cuatro paradas sin trasbordo.",
            "Al salir de Goya: un par de minutos a pie hasta el Movistar Arena en la avenida de Felipe II.",
            "Vuelta tras el partido: línea 2 desde Goya (dirección Cuatro Caminos) hasta Sol y menos de un minuto andando hasta Espoz y Mina 7.",
          ],
          note: "Partido comprobado en el calendario de la Euroliga (jornada 20, partido E2026/195: martes 29 de diciembre de 2026, 21:00 hora de Madrid, Movistar Arena, confirmado).",
        },
        {
          title: "Antes del salto inicial: quedar en Sol desde las 18:00",
          paras: [
            "Los martes abrimos a las 18:00. Si tu grupo está por el centro en la semana de Navidad, quedar en Espoz y Mina 7 a partir de las 18:30 o 19:00 os da margen para tomar algo tranquilos y subir después en la línea 2 a Goya con tiempo antes de las 21:00.",
          ],
        },
        {
          title: "Después del partido: vuelta al centro hasta las 03:00",
          paras: [
            "Con inicio a las 21:00, el partido termina alrededor de las 23:00. La línea 2 te devuelve directo de Goya a Sol y O'Connell St abre hasta las 03:00 la noche del martes, con tiempo de sobra para comentar el encuentro en el centro.",
            "Y si no vas al pabellón, el Real Madrid–Dubai Basketball también se ve en directo en nuestras pantallas desde las 21:00.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre el Real Madrid–Dubai",
      links: [
        { href: "/es/noticias/real-madrid-dubai-llegar-con-partido-empezado-sol", label: "Real Madrid–Dubai: cómo ponerte al día si llegas con el partido empezado" },
        { href: "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", label: "Aficionados visitantes de Dubai Basketball en Madrid: punto de encuentro en Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", label: "Plan de noche desde hoteles junto a Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol", label: "Ver el partido en directo junto a Sol sin entrada (mar 29 dic, 21:00)" },
        { href: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", label: "Previa y a qué hora llegar (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-despues-del-partido-sol", label: "Después del partido: continuar la noche junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", label: "Punto de encuentro junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol", label: "Semana de Navidad en Madrid: verlo en Sol" },
        { href: "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol", label: "Guía para tu primer partido de Euroliga" },
        { href: "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol", label: "Hora del partido en Madrid y Dubái" },
        { href: "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol", label: "Organiza el plan del martes 29 dic" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: {
        href: "/news/real-madrid-dubai-arena-to-sol-metro",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol, conectado directo al Movistar Arena por la línea 2 de Metro",
    },
  },
};
