import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Ninth article for Real Madrid v Dubai Basketball (EuroLeague Round 20, Tue 29 Dec 2026 21:00, T-6):
 * Watching the game live near Puerta del Sol without a Movistar Arena ticket, and meeting friends afterwards.
 * Verified via EuroLeague live API E2026_195 (re-checked 23 Dec 2026: 2026-12-29T21:00:00, confirmedHour: true, MOVISTAR ARENA).
 * Tuesday opening hours (lib/venue.ts HOURS): 18:00–03:00.
 * Channel not named. No prices. O'Connell St only.
 * Published 23 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const REAL_MADRID_DUBAI_WATCH_WITHOUT_TICKET: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-watch-without-ticket-sol",
    es: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol",
  },
  published: "2026-12-23T10:20:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "EuroLeague Round 20: Real Madrid vs Dubai Basketball",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Watch Real Madrid v Dubai Basketball near Sol without a ticket",
      description:
        "No Movistar Arena ticket for Real Madrid v Dubai Basketball (Tue 29 Dec 2026, 21:00)? Watch live on our screens at O'Connell St, less than a minute from Sol, open 18:00–03:00.",
      eyebrow: "EuroLeague · Round 20 · Tuesday 29 December 2026 · 21:00 Madrid",
      h1: "Watching Real Madrid v Dubai Basketball live near Sol without an arena ticket",
      lead:
        "Real Madrid host Dubai Basketball at Movistar Arena on Tuesday 29 December 2026 at 21:00 (Madrid time). If you do not have a ticket for the arena — or you are visiting Madrid over Christmas week and prefer to stay right in the centre — O'Connell St at Espoz y Mina 7, less than a minute from Sol, is showing the game live on our screens from tip-off.",
      screeningName: "Real Madrid vs Dubai Basketball live on screen near Sol at O'Connell St",
      sections: [
        {
          title: "Tuesday 29 December: live from 21:00 in central Madrid",
          paras: [
            "We open at 18:00 on Tuesday, three hours before tip-off, so you can drop in after sightseeing around Puerta del Sol or Plaza Mayor and settle in well before the 21:00 jump ball.",
            "For visitors checking UAE time, 21:00 in Madrid (CET) is 00:00 in Dubai (GST).",
          ],
        },
        {
          title: "Split group? Meet back up after the final buzzer",
          paras: [
            "If part of your group is going to Movistar Arena while others stay in the centre, O'Connell St works as a single fans' meeting point for both.",
            "After the game ends around 23:00, Metro line 2 runs direct from Goya back to Sol in roughly ten minutes, and we stay open until 03:00.",
          ],
        },
        {
          title: "Easy to reach on foot from Sol",
          paras: [
            "Espoz y Mina 7 is less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol), making it an easy base for both Madridistas and visiting Dubai Basketball fans.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More on Real Madrid v Dubai Basketball",
      links: [
        { href: "/news/real-madrid-dubai-visiting-fans-sol-guide", label: "Visiting Dubai Basketball fans in Madrid: central meeting point near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-sol-hotels-evening-plan", label: "Evening plan from hotels near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-pre-game-arrival-times-sol", label: "Pre-game plan & what time to arrive (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-after-the-game-sol", label: "After the game near Sol" },
        { href: "/news/real-madrid-dubai-arena-to-sol-metro", label: "Movistar Arena to Sol by Metro line 2" },
        { href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol", label: "Dubai Basketball fans' meeting point near Sol" },
        { href: "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol", label: "Tip-off time: Madrid vs Dubai" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol showing Real Madrid v Dubai Basketball live",
    },
    es: {
      title: "Ver el Real Madrid–Dubai sin entrada junto a Sol · 29 dic",
      description:
        "¿Sin entrada en el Movistar Arena para el Real Madrid–Dubai Basketball (mar 29 dic 2026, 21:00)? Velo en directo en O'Connell St, a menos de un minuto de Sol, de 18:00 a 03:00.",
      eyebrow: "EuroLeague · Jornada 20 · Martes 29 de diciembre de 2026 · 21:00 Madrid",
      h1: "Dónde ver el Real Madrid–Dubai Basketball sin entrada junto a la Puerta del Sol",
      lead:
        "El Real Madrid recibe al Dubai Basketball en el Movistar Arena el martes 29 de diciembre de 2026 a las 21:00 (hora de Madrid). Si no tienes entrada para el pabellón —o pasas la semana de Navidad en el centro y prefieres seguir el encuentro sin desplazarte—, en O'Connell St (Espoz y Mina 7, a menos de un minuto de Sol) emitimos el partido en directo desde el salto inicial.",
      screeningName: "Real Madrid–Dubai Basketball en directo en pantalla junto a Sol en O'Connell St",
      sections: [
        {
          title: "Martes 29 de diciembre: en directo desde las 21:00 en el centro",
          paras: [
            "Abrimos el martes a las 18:00, tres horas antes del salto inicial, para que puedas llegar con calma tras pasear por Sol o la Plaza Mayor antes de las 21:00.",
            "Para quienes consultan el horario desde Emiratos, las 21:00 en Madrid (CET) corresponden a las 00:00 en Dubái (GST).",
          ],
        },
        {
          title: "¿Parte del grupo va al pabellón? Punto de encuentro al terminar",
          paras: [
            "Si unos amigos van al Movistar Arena y otros se quedan en el centro, O'Connell St sirve como punto de encuentro común antes y después.",
            "Al acabar el partido sobre las 23:00, la línea 2 de Metro baja directa de Goya a Sol en unos diez minutos y seguimos abiertos hasta las 03:00.",
          ],
        },
        {
          title: "A menos de un minuto a pie de la Puerta del Sol",
          paras: [
            "Espoz y Mina 7 está a menos de un minuto de Sol (Metro líneas 1, 2 y 3, y Cercanías Sol), una base cómoda tanto para madridistas como para aficionados visitantes del Dubai Basketball.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre el Real Madrid–Dubai Basketball",
      links: [
        { href: "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", label: "Aficionados visitantes de Dubai Basketball en Madrid: punto de encuentro en Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", label: "Plan de noche desde hoteles junto a Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", label: "Previa y a qué hora llegar (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-despues-del-partido-sol", label: "Después del partido junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro", label: "De Movistar Arena a Sol en Metro línea 2" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", label: "Punto de encuentro de la afición en Sol" },
        { href: "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol", label: "Hora del partido: Madrid y Dubái" },
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-dubai-watch-without-ticket-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de Sol para ver el Real Madrid–Dubai Basketball en directo",
    },
  },
};
