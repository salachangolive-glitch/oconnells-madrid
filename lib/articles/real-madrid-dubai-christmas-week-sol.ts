import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Second angle for Real Madrid v Dubai Basketball, EuroLeague round 20 (T-19):
 * Christmas week in Madrid, no ticket for the arena — watch near Sol; New Year's Eve two nights later.
 * Tue 29 Dec 2026, 21:00 Europe/Madrid (20:00Z), Movistar Arena.
 * Verified by Radar /workspace/radar/eventos-madrid-2026-12-10.md (feed EuroLeague E2026_195,
 * 21:00, confirmedHour; movistararena.es says 20:00 — the feed applies, DG 23 Nov 2026).
 * Tuesday hours 18:00–03:00 (lib/venue.ts HOURS.monThu); no exception listed for 29 Dec.
 * Channel not named. No reservations wording. O'Connell St only, no other bars.
 * Published 10 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_DUBAI_CHRISTMAS_WEEK: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-basketball-christmas-week-sol",
    es: "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol",
  },
  published: "2026-12-10T10:30:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Dubai Basketball (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Real Madrid v Dubai, Tue 29 Dec 21:00: Christmas week, watch near Sol",
      description:
        "Real Madrid v Dubai Basketball, EuroLeague, Tuesday 29 December 2026, 21:00 Madrid. In Madrid for Christmas without a ticket? Live on our screens at O'Connell St, Espoz y Mina 7, less than a minute from Sol.",
      eyebrow: "EuroLeague · Tuesday 29 December 2026 · 21:00 Madrid · Christmas week",
      h1: "Christmas week in Madrid, no ticket for Real Madrid v Dubai? Watch it less than a minute from Sol",
      lead:
        "Real Madrid host Dubai Basketball in the EuroLeague on Tuesday 29 December, tip-off 21:00 Madrid time, in the quiet days between Christmas and New Year's Eve. In Madrid for the holidays without a ticket for the arena? The game is live on our screens at O'Connell St, Espoz y Mina 7, less than a minute from Sol — a fans' meeting point for visitors and residents, with match talk in English and Spanish, open from 18:00.",
      screeningName: "Real Madrid v Dubai Basketball live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Real Madrid v Dubai Basketball, EuroLeague regular season, round 20",
            "Tuesday 29 December 2026, tip-off 21:00 Madrid time",
            "Played at the Movistar Arena, Madrid",
            "Live on our screens at O'Connell St, Espoz y Mina 7 — open 18:00 to 03:00",
          ],
          note: "Date and tip-off as published by the EuroLeague (game centre, round 20, hour confirmed). Some ticketing listings show a different time; we follow the EuroLeague. Check again closer to the day.",
        },
        {
          title: "A Christmas-week evening around Sol",
          paras: [
            "Between Christmas and New Year the centre around Puerta del Sol is lit up and busy in the evening. We open at 18:00 on Tuesday: take a walk around the centre first, then come in before the 21:00 tip-off.",
            "Easy to find for friends and family: \"O'Connell St, Espoz y Mina 7, just off Sol\". From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
        {
          title: "Following Dubai Basketball from Madrid",
          paras: [
            "Dubai Basketball, the EuroLeague club from the United Arab Emirates, plays in Madrid that night. Visiting supporters, residents from the Gulf or anyone curious about the matchup are welcome at the same meeting point as the madridistas — the game is on our screens from tip-off.",
          ],
        },
        {
          title: "After the final buzzer",
          paras: [
            "On Tuesday we stay open until 03:00, so there is no need to leave with the final buzzer: stay for the post-game chat. Sol station is at Puerta del Sol; if you take the Metro home, check the last train for your line.",
          ],
        },
        {
          title: "Two nights later: New Year's Eve at Sol",
          paras: [
            "Staying in Madrid until the 31st? Puerta del Sol is where Madrid sees the new year in. Our practical guide to New Year's Eve at Sol covers the night.",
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
        { href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol", label: "Real Madrid v Dubai: fans' meeting point before and after the arena" },
        { href: "/news/new-years-eve-sol-practical-guide", label: "New Year's Eve at Sol: practical guide" },
        { href: "/news/real-madrid-dubai-first-euroleague-game-guide-sol", label: "First EuroLeague game? Real Madrid v Dubai explained" },
        { href: "/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol", label: "Real Madrid v Dubai: 21:00 in Madrid, midnight in Dubai" },
        { href: "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol", label: "Plan ahead: organise Tuesday 29 Dec, Real Madrid v Dubai near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol in Christmas week, on a EuroLeague night",
    },
    es: {
      title: "Real Madrid–Dubai, mar 29 dic 21:00: semana de Navidad, en Sol",
      description:
        "Real Madrid–Dubai Basketball, Euroliga, martes 29 de diciembre de 2026, 21:00. ¿En Madrid por Navidad y sin entrada? En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol.",
      eyebrow: "Euroliga · martes 29 de diciembre de 2026 · 21:00 Madrid · semana de Navidad",
      h1: "Semana de Navidad en Madrid y sin entrada para el Real Madrid–Dubai: míralo a menos de un minuto de Sol",
      lead:
        "El Real Madrid recibe al Dubai Basketball en la Euroliga el martes 29 de diciembre, a las 21:00 hora de Madrid, en los días entre Navidad y Nochevieja. ¿Pasas las fiestas en Madrid y no tienes entrada para el pabellón? El partido va en directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol: un punto de encuentro para visitantes y vecinos, con charla de partido en español y en inglés, abierto desde las 18:00.",
      screeningName: "Real Madrid–Dubai Basketball en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Real Madrid–Dubai Basketball, Euroliga, fase regular, jornada 20",
            "Martes 29 de diciembre de 2026, salto inicial a las 21:00 hora de Madrid",
            "Se juega en el Movistar Arena, Madrid",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7: abrimos de 18:00 a 03:00",
          ],
          note: "Fecha y hora según la Euroliga (ficha del partido, jornada 20, hora confirmada). Alguna web de entradas muestra otra hora; seguimos la de la Euroliga. Compruébalo más cerca del día.",
        },
        {
          title: "Una tarde de semana navideña por Sol",
          paras: [
            "Entre Navidad y Año Nuevo, el centro alrededor de la Puerta del Sol está iluminado y con mucho ambiente por la tarde. Los martes abrimos a las 18:00: da un paseo por el centro y entra antes del salto inicial de las 21:00.",
            "Fácil de encontrar para amigos y familia: «O'Connell St, Espoz y Mina 7, al lado de Sol». Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
        },
        {
          title: "Seguir al Dubai Basketball desde Madrid",
          paras: [
            "El Dubai Basketball, el club de Euroliga de los Emiratos Árabes Unidos, juega esa noche en Madrid. Su afición visitante, los residentes del Golfo o cualquiera con curiosidad por el partido tienen el mismo punto de encuentro que los madridistas, con el partido en nuestras pantallas desde el salto inicial.",
          ],
        },
        {
          title: "Después de la bocina final",
          paras: [
            "Los martes seguimos abiertos hasta las 03:00, así que no hace falta irse con la bocina final: quédate a comentar el partido. La estación de Sol está en la misma Puerta del Sol; si vuelves en metro, mira a qué hora pasa el último de tu línea.",
          ],
        },
        {
          title: "Dos noches después: Nochevieja en Sol",
          paras: [
            "¿Te quedas en Madrid hasta el 31? La Puerta del Sol es donde Madrid despide el año. Nuestra guía práctica de Nochevieja en Sol te cuenta la noche.",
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
        { href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", label: "Real Madrid–Dubai: punto de encuentro antes y después del pabellón" },
        { href: "/es/noticias/nochevieja-sol-guia-practica", label: "Nochevieja en Sol: guía práctica" },
        { href: "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol", label: "¿Primera Euroliga? El Real Madrid–Dubai explicado" },
        { href: "/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol", label: "Real Madrid–Dubai: 21:00 en Madrid, medianoche en Dubái" },
        { href: "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol", label: "Organiza el plan: martes 29 dic, Real Madrid–Dubai en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-dubai-basketball-christmas-week-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en la semana de Navidad, en una noche de Euroliga",
    },
  },
};
