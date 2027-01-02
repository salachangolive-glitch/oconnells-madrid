import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth angle for Real Madrid v Dubai Basketball, EuroLeague (T-14): what time is tip-off —
 * 21:00 in Madrid is midnight in Dubai — for visitors from the Gulf and English speakers in Madrid
 * between Christmas and New Year's Eve. English (and Spanish twin); no Arabic copy (Radar: small EN/AR crowd).
 * Tue 29 Dec 2026, 21:00 Europe/Madrid (20:00Z), Movistar Arena.
 * Verified 2026-12-15 ~10:16 Madrid: api-live.euroleague.net v2 E2026 game E2026_195
 * (date 2026-12-29T21:00:00, utcDate 20:00Z, confirmedDate/confirmedHour true, MOVISTAR ARENA, round 20).
 * Feed beats movistararena.es (DG 23 Nov). Time zones: Madrid CET UTC+1, UAE GST UTC+4 (no DST),
 * UK GMT UTC+0 → 20:00Z = 21:00 Madrid = 00:00 Wed 30 Dec Dubai = 20:00 London.
 * Tuesday hours 18:00–03:00 (HOURS.monThu). Channel not named. No reservations wording. No prices.
 * O'Connell St only. Published 15 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_DUBAI_TIME_ZONES: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol",
    es: "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol",
  },
  published: "2026-12-15T10:30:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Dubai Basketball (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Real Madrid v Dubai, Tue 29 Dec: 21:00 in Madrid, midnight in Dubai",
      description:
        "What time is Real Madrid v Dubai Basketball? EuroLeague, Tuesday 29 December 2026: 21:00 Madrid time, which is 00:00 on Wednesday 30 December in Dubai and 20:00 in London. Watch it at O'Connell St, Espoz y Mina 7, a fans' meeting point less than a minute from Sol.",
      eyebrow: "EuroLeague · Tuesday 29 December 2026 · 21:00 Madrid · 00:00 Dubai",
      h1: "Real Madrid v Dubai Basketball: what time is tip-off where you are?",
      lead:
        "Real Madrid host Dubai Basketball in the EuroLeague on Tuesday 29 December, tip-off 21:00 Madrid time at the Movistar Arena. If you are visiting from the Gulf, that is midnight back home — the game starts at 00:00 on Wednesday 30 December in Dubai. In Madrid for the holidays? Watch it live on our screens at O'Connell St, Espoz y Mina 7, less than a minute from Sol: a fans' meeting point with match talk in English, open from 18:00.",
      screeningName: "Real Madrid v Dubai Basketball live on screen at O'Connell St",
      sections: [
        {
          title: "Tip-off, in three time zones",
          list: [
            "Madrid: Tuesday 29 December, 21:00",
            "Dubai and Abu Dhabi: Wednesday 30 December, 00:00 (midnight)",
            "London: Tuesday 29 December, 20:00",
          ],
          note: "Date and tip-off as published by the EuroLeague game feed (round 20, hour confirmed, checked 15 December). Some ticketing listings have shown a different time; we follow the EuroLeague. Madrid is three hours behind the UAE in winter.",
        },
        {
          title: "Telling friends back home",
          paras: [
            "Friends and family in the Emirates will be following at midnight their time. If you are in Madrid, you are three hours earlier: dinner time, which is exactly when Madrid goes out. Send them the score from Sol.",
            "Easy address to share: \"O'Connell St, Espoz y Mina 7, just off Puerta del Sol\".",
          ],
        },
        {
          title: "Tuesday evening, Madrid time",
          list: [
            "18:00 — we open",
            "21:00 — tip-off, live on our screens (00:00 in Dubai)",
            "Around 23:00 — final buzzer, depending on stoppages and overtime",
            "03:00 — we close",
          ],
        },
        {
          title: "Between Christmas and New Year",
          paras: [
            "29 December falls in the quiet days between Christmas and New Year's Eve, when the centre around Puerta del Sol is busy with visitors. Dubai supporters, Gulf residents in Madrid, madridistas and the plain curious share the same meeting point — O'Connell St is an independent Irish pub, not a one-team bar.",
          ],
        },
        {
          title: "Going to the arena?",
          paras: [
            "From Sol, Metro line 2 runs direct to Goya, by the Movistar Arena, with no change, and brings you back after the game. From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; we are at number 7.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-dubai-visiting-fans-sol-guide", label: "Visiting Dubai Basketball fans in Madrid: central meeting point near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-sol-hotels-evening-plan", label: "Evening plan from hotels near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-watch-without-ticket-sol", label: "Watch live near Sol without an arena ticket (Tue 29 Dec, 21:00)" },
        { href: "/news/real-madrid-dubai-pre-game-arrival-times-sol", label: "Pre-game plan & what time to arrive (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-after-the-game-sol", label: "After the game: continuing the night near Sol" },
        { href: "/news/real-madrid-dubai-arena-to-sol-metro", label: "From Movistar Arena to Sol (Metro L2): Real Madrid v Dubai, Tue 29 Dec" },
        { href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol", label: "Real Madrid v Dubai: fans' meeting point near Sol" },
        { href: "/news/real-madrid-dubai-basketball-christmas-week-sol", label: "Christmas week: watch Real Madrid v Dubai near Sol" },
        { href: "/news/real-madrid-dubai-first-euroleague-game-guide-sol", label: "First EuroLeague game? Real Madrid v Dubai explained" },
        { href: "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol", label: "Plan ahead: organise Tuesday 29 Dec, Real Madrid v Dubai near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, fans' meeting point for Real Madrid v Dubai Basketball",
    },
    es: {
      title: "Real Madrid–Dubai, mar 29 dic: 21:00 en Madrid, medianoche en Dubái",
      description:
        "¿A qué hora es el Real Madrid–Dubai Basketball? Euroliga, martes 29 de diciembre de 2026: 21:00 hora de Madrid, que son las 00:00 del miércoles 30 en Dubái y las 20:00 en Londres. Míralo en O'Connell St, Espoz y Mina 7, punto de encuentro a menos de un minuto de Sol.",
      eyebrow: "Euroliga · martes 29 de diciembre de 2026 · 21:00 Madrid · 00:00 Dubái",
      h1: "Real Madrid–Dubai Basketball: ¿a qué hora es el salto inicial según dónde estés?",
      lead:
        "El Real Madrid recibe al Dubai Basketball en la Euroliga el martes 29 de diciembre, a las 21:00 hora de Madrid en el Movistar Arena. Para quien viene del Golfo, en casa será medianoche: el partido empieza a las 00:00 del miércoles 30 de diciembre en Dubái. ¿Pasas las fiestas en Madrid? Míralo en directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol: punto de encuentro con ambiente en inglés y en español, abierto desde las 18:00.",
      screeningName: "Real Madrid–Dubai Basketball en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El salto inicial, en tres husos horarios",
          list: [
            "Madrid: martes 29 de diciembre, 21:00",
            "Dubái y Abu Dabi: miércoles 30 de diciembre, 00:00 (medianoche)",
            "Londres: martes 29 de diciembre, 20:00",
          ],
          note: "Fecha y hora según el feed de partidos de la Euroliga (jornada 20, hora confirmada, consultado el 15 de diciembre). Algunas webs de entradas han mostrado otra hora; seguimos a la Euroliga. En invierno Madrid va tres horas por detrás de los Emiratos.",
        },
        {
          title: "Para avisar a los de casa",
          paras: [
            "Amigos y familia en los Emiratos lo seguirán a medianoche. En Madrid son tres horas menos: hora de cenar, justo cuando Madrid sale. Mándales el resultado desde Sol.",
            "Una dirección fácil de compartir: «O'Connell St, Espoz y Mina 7, junto a la Puerta del Sol».",
          ],
        },
        {
          title: "El martes por la noche (hora de Madrid)",
          list: [
            "18:00 — abrimos",
            "21:00 — salto inicial, en directo en nuestras pantallas (00:00 en Dubái)",
            "Hacia las 23:00 — bocina final, según interrupciones y prórrogas",
            "03:00 — cerramos",
          ],
        },
        {
          title: "Entre Navidad y Nochevieja",
          paras: [
            "El 29 de diciembre cae en los días tranquilos entre Navidad y Nochevieja, con el centro alrededor de la Puerta del Sol lleno de visitantes. Aficionados del Dubai, residentes del Golfo en Madrid, madridistas y curiosos comparten el mismo punto de encuentro: O'Connell St es un pub irlandés independiente, no un bar de un solo equipo.",
          ],
        },
        {
          title: "¿Vas al pabellón?",
          paras: [
            "Desde Sol, la línea 2 de Metro va directa a Goya, junto al Movistar Arena, sin transbordo, y te trae de vuelta después del partido. Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; estamos en el número 7.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", label: "Aficionados visitantes de Dubai Basketball en Madrid: punto de encuentro en Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", label: "Plan de noche desde hoteles junto a Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol", label: "Ver el partido en directo junto a Sol sin entrada (mar 29 dic, 21:00)" },
        { href: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", label: "Previa y a qué hora llegar (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-despues-del-partido-sol", label: "Después del partido: continuar la noche junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro", label: "De Movistar Arena a Sol (Metro L2): Real Madrid–Dubai, mar 29 dic" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", label: "Real Madrid–Dubai: punto de encuentro junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol", label: "Semana de Navidad: el Real Madrid–Dubai en Sol" },
        { href: "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol", label: "¿Primera Euroliga? El Real Madrid–Dubai explicado" },
        { href: "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol", label: "Organiza el plan: martes 29 dic, Real Madrid–Dubai en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro para el Real Madrid–Dubai Basketball",
    },
  },
};
