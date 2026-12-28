import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fifth angle for Real Madrid v Dubai Basketball, EuroLeague (T-12): PLAN AHEAD — organising Tuesday 29 December
 * with friends or family staying in Madrid for the holidays: who meets whom, when to come, and what to do
 * before and after tip-off. Focus on planning the get-together, not on time zones, routes or newcomers' rules.
 * (Other angles already live: fans' meeting point before/after the arena, Christmas week / no ticket,
 * first EuroLeague game guide, tip-off time in Madrid and Dubai.)
 * Verified 2026-12-17 ~10:17 Madrid:
 *   api-live.euroleague.net v2 E2026 game E2026_195: 2026-12-29T21:00:00 (20:00Z), round 20, MOVISTAR ARENA,
 *     confirmedDate/confirmedHour true, gameStatus Confirmed.
 * DG 23 Nov 2026: the EuroLeague feed beats movistararena.es (20:00).
 * Tuesday hours 18:00–03:00 (HOURS.monThu). Channel not named. No prices, no reservations wording.
 * O'Connell St only. Published 17 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_DUBAI_PLAN_AHEAD_TUESDAY: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol",
    es: "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol",
  },
  published: "2026-12-17T10:30:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Dubai Basketball (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Plan ahead: Real Madrid v Dubai, Tue 29 Dec 21:00 — organise the night near Sol",
      description:
        "Organising Tuesday 29 December 2026 with friends or family in Madrid? Real Madrid v Dubai Basketball tips off at 21:00 (EuroLeague). Plan the get-together at O'Connell St, Espoz y Mina 7, a fans' meeting point less than a minute from Sol, open 18:00–03:00.",
      eyebrow: "EuroLeague · Tuesday 29 December 2026 · 21:00 Madrid · plan ahead",
      h1: "Planning Tuesday 29 December? Real Madrid v Dubai Basketball, organised near Sol",
      lead:
        "The holidays are a good moment to get friends and family together, and Tuesday 29 December has a ready-made plan: Real Madrid play Dubai Basketball in the EuroLeague at 21:00 Madrid time at the Movistar Arena. If you are the one organising, this guide helps you fix the details in advance. O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Puerta del Sol, opens at 18:00 and shows the game live on our screens — a fans' meeting point in the centre that is easy to explain to everyone in the group.",
      screeningName: "Real Madrid v Dubai Basketball live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Real Madrid v Dubai Basketball, EuroLeague regular season, round 20",
            "Tuesday 29 December 2026, tip-off 21:00 Madrid time",
            "Played at the Movistar Arena (Madrid); live on our screens at Espoz y Mina 7",
            "O'Connell St open on Tuesday 18:00–03:00",
          ],
          note: "Date and tip-off as published by the EuroLeague game feed (date and hour confirmed, checked again on 17 December at about 10:17 Madrid time). Some ticketing listings show a different time; we follow the EuroLeague. Check again closer to the day.",
        },
        {
          title: "One message for the group",
          paras: [
            "When you send the plan, keep it short: \"Tuesday 29 December, Real Madrid v Dubai at 21:00, O'Connell St, Espoz y Mina 7, just off Sol.\" Everyone in Madrid knows Puerta del Sol, and from the east end of the square Calle de Espoz y Mina heads south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "Sol station is served by Metro lines 1, 2 and 3 and by Cercanías trains, so people coming from different parts of the city can agree on the same meeting point.",
          ],
        },
        {
          title: "Tuesday 29 December, a plan in four moments (Madrid time)",
          list: [
            "From 18:00 — we open: time to meet up, catch up after Christmas and have a drink before the game",
            "Before 21:00 — everyone together for the tip-off, live on our screens",
            "Around 23:00 — final buzzer, depending on stoppages and overtime",
            "Until 03:00 — we stay open, so the evening can continue with the post-game chat",
          ],
        },
        {
          title: "A mixed group? Everyone is welcome",
          paras: [
            "Holiday groups are often mixed: madridistas, visitors from the Gulf following Dubai Basketball, friends who do not follow basketball at all. O'Connell St is an independent Irish pub, not a one-team bar, so nobody needs to be a fan to enjoy the evening.",
          ],
        },
        {
          title: "Some of the group going to the arena?",
          paras: [
            "If part of the group has tickets, they can meet the others here first and take Metro line 2 from Sol to Goya, by the Movistar Arena, with no change. After the game, the same line brings them back to Sol, where we are open until 03:00.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-dubai-friends-predictions-night-sol", label: "Tomorrow: Real Madrid v Dubai predictions night with friends" },
        { href: "/news/real-madrid-dubai-visiting-fans-sol-guide", label: "Visiting Dubai Basketball fans in Madrid: central meeting point near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-sol-hotels-evening-plan", label: "Evening plan from hotels near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-watch-without-ticket-sol", label: "Watch live near Sol without an arena ticket (Tue 29 Dec, 21:00)" },
        { href: "/news/real-madrid-dubai-pre-game-arrival-times-sol", label: "Pre-game plan & what time to arrive (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-after-the-game-sol", label: "After the game: continuing the night near Sol" },
        { href: "/news/real-madrid-dubai-arena-to-sol-metro", label: "From Movistar Arena to Sol (Metro L2): Real Madrid v Dubai, Tue 29 Dec" },
        { href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol", label: "Real Madrid v Dubai: fans' meeting point before and after the arena" },
        { href: "/news/real-madrid-dubai-basketball-christmas-week-sol", label: "Christmas week: watch Real Madrid v Dubai near Sol" },
        { href: "/news/real-madrid-dubai-first-euroleague-game-guide-sol", label: "First EuroLeague game? Real Madrid v Dubai explained" },
        { href: "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol", label: "Real Madrid v Dubai: 21:00 in Madrid, midnight in Dubai" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, friends meeting on a EuroLeague night with Real Madrid v Dubai Basketball",
    },
    es: {
      title: "Organiza el plan: Real Madrid–Dubai, mar 29 dic 21:00 — la noche junto a Sol",
      description:
        "¿Organizas el martes 29 de diciembre de 2026 con amigos o familia en Madrid? El Real Madrid–Dubai Basketball empieza a las 21:00 (Euroliga). Prepara la quedada en O'Connell St, Espoz y Mina 7, punto de encuentro a menos de un minuto de Sol, de 18:00 a 03:00.",
      eyebrow: "Euroliga · martes 29 de diciembre de 2026 · 21:00 Madrid · organiza el plan",
      h1: "¿Organizando el martes 29 de diciembre? Real Madrid–Dubai Basketball, con plan junto a Sol",
      lead:
        "Las fiestas son un buen momento para reunir a amigos y familia, y el martes 29 de diciembre trae un plan hecho: el Real Madrid juega contra el Dubai Basketball en la Euroliga a las 21:00 hora de Madrid en el Movistar Arena. Si eres quien organiza, esta guía te ayuda a cerrar los detalles con antelación. O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, abre a las 18:00 y da el partido en directo en nuestras pantallas: un punto de encuentro en el centro, fácil de explicar a todo el grupo.",
      screeningName: "Real Madrid–Dubai Basketball en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Real Madrid–Dubai Basketball, Euroliga, fase regular, jornada 20",
            "Martes 29 de diciembre de 2026, salto inicial a las 21:00 hora de Madrid",
            "Se juega en el Movistar Arena (Madrid); en directo en nuestras pantallas en Espoz y Mina 7",
            "O'Connell St abre el martes de 18:00 a 03:00",
          ],
          note: "Fecha y hora según el feed de partidos de la Euroliga (fecha y hora confirmadas, reconfirmado el 17 de diciembre hacia las 10:17 hora de Madrid). Algunas webs de entradas muestran otra hora; seguimos la de la Euroliga. Vuelve a comprobarlo más cerca del día.",
        },
        {
          title: "Un solo mensaje para el grupo",
          paras: [
            "Cuando mandes el plan, hazlo corto: «Martes 29 de diciembre, Real Madrid–Dubai a las 21:00, O'Connell St, Espoz y Mina 7, junto a Sol». Todo el que está en Madrid conoce la Puerta del Sol, y desde el extremo este de la plaza la calle de Espoz y Mina baja hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "A la estación de Sol llegan las líneas 1, 2 y 3 de Metro y Cercanías, así que quienes vienen de distintos puntos de la ciudad pueden quedar en el mismo sitio.",
          ],
        },
        {
          title: "Martes 29 de diciembre, un plan en cuatro momentos (hora de Madrid)",
          list: [
            "Desde las 18:00 — abrimos: tiempo para reunirse, ponerse al día después de Navidad y tomar algo antes del partido",
            "Antes de las 21:00 — todos juntos para el salto inicial, en directo en nuestras pantallas",
            "Hacia las 23:00 — bocina final, según paradas y prórrogas",
            "Hasta las 03:00 — seguimos abiertos, así que la noche puede continuar comentando el partido",
          ],
        },
        {
          title: "¿Grupo variado? Todos bienvenidos",
          paras: [
            "Los grupos de fiestas suelen ser variados: madridistas, visitantes del Golfo que siguen al Dubai Basketball, amigos que no siguen el baloncesto. O'Connell St es un pub irlandés independiente, no un bar de un solo equipo, así que nadie necesita ser aficionado para disfrutar de la noche.",
          ],
        },
        {
          title: "¿Parte del grupo va al pabellón?",
          paras: [
            "Si parte del grupo tiene entradas, puede quedar antes con los demás aquí y tomar la línea 2 de Metro de Sol a Goya, junto al Movistar Arena, sin transbordo. Después del partido, la misma línea los devuelve a Sol, donde seguimos abiertos hasta las 03:00.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-dubai-pronosticos-entre-amigos-sol", label: "Mañana: pronósticos entre amigos para el Real Madrid–Dubai" },
        { href: "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", label: "Aficionados visitantes de Dubai Basketball en Madrid: punto de encuentro en Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", label: "Plan de noche desde hoteles junto a Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol", label: "Ver el partido en directo junto a Sol sin entrada (mar 29 dic, 21:00)" },
        { href: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", label: "Previa y a qué hora llegar (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-despues-del-partido-sol", label: "Después del partido: continuar la noche junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro", label: "De Movistar Arena a Sol (Metro L2): Real Madrid–Dubai, mar 29 dic" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", label: "Real Madrid–Dubai: punto de encuentro antes y después del pabellón" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol", label: "Semana de Navidad: el Real Madrid–Dubai en Sol" },
        { href: "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol", label: "¿Primera Euroliga? El Real Madrid–Dubai explicado" },
        { href: "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol", label: "Real Madrid–Dubai: 21:00 en Madrid, medianoche en Dubái" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, amigos reunidos en una noche de Euroliga con el Real Madrid–Dubai Basketball",
    },
  },
};
