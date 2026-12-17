import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * New angle for Real Madrid v Valencia Basket, EuroLeague (day of the game, T-0): TONIGHT — a last-minute plan
 * for anyone deciding today where to spend Thursday evening: what time to come, and the evening in three steps.
 * (Other angles already live: Copa double Thursday / no ticket, Spanish derby, Valencia fans ES-only,
 * after the game arena→Sol, before the game Sol→arena, visitors' sports night hour by hour, by train from Valencia.)
 * Verified 2026-12-17 ~10:17 Madrid:
 *   api-live.euroleague.net v2 E2026 game E2026_174: 2026-12-17T20:45:00 (19:45Z), round 18, MOVISTAR ARENA,
 *     confirmedDate/confirmedHour true, gameStatus Confirmed.
 * Thursday hours 18:00–03:00 (HOURS.monThu). Channel not named. No prices, no reservations wording.
 * O'Connell St only. Published 17 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_VALENCIA_TONIGHT_LAST_MINUTE: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol",
    es: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol",
  },
  published: "2026-12-17T10:30:00+01:00",
  startDate: "2026-12-17T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Valencia Basket (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Valencia Basket",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Tonight: Real Madrid v Valencia Basket, 20:45 — a last-minute plan near Sol",
      description:
        "Deciding today? Real Madrid v Valencia Basket is on tonight, Thursday 17 December 2026, at 20:45 (EuroLeague). A simple last-minute plan: come to O'Connell St, Espoz y Mina 7, a fans' meeting point less than a minute from Sol, open 18:00–03:00, and watch live on our screens.",
      eyebrow: "EuroLeague · tonight, Thursday 17 December 2026 · 20:45 Madrid · last-minute plan",
      h1: "Tonight's game: a last-minute plan for Real Madrid v Valencia Basket, near Sol",
      lead:
        "Still deciding what to do this Thursday evening? Real Madrid play Valencia Basket in the EuroLeague tonight, Thursday 17 December 2026, with tip-off at 20:45 Madrid time at the Movistar Arena. If you have not made plans yet, here is a simple one that takes a minute to organise: come to O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Puerta del Sol, and watch the game live on our screens. We open at 18:00 and stay open until 03:00 — a fans' meeting point in the centre, easy to reach at the last minute.",
      screeningName: "Real Madrid v Valencia Basket live on screen at O'Connell St",
      sections: [
        {
          title: "Tonight in one minute",
          list: [
            "Real Madrid v Valencia Basket, EuroLeague regular season, round 18",
            "Tonight, Thursday 17 December 2026, tip-off 20:45 Madrid time",
            "Played at the Movistar Arena (Madrid); live on our screens at Espoz y Mina 7",
            "O'Connell St open tonight 18:00–03:00",
          ],
          note: "Date and tip-off as published by the EuroLeague game feed (date and hour confirmed, checked again on 17 December at about 10:17 Madrid time).",
        },
        {
          title: "What time should I come?",
          paras: [
            "We open at 18:00, so there is time to come early, settle in and catch the build-up before the 20:45 tip-off. If your evening only frees up later, you can still come for the second half or the closing minutes — and if you arrive after the final buzzer, we are open until 03:00.",
            "A EuroLeague game has four quarters of ten minutes, plus five-minute overtime periods if the score is level, so with a 20:45 start there is plenty of the night left afterwards.",
          ],
        },
        {
          title: "The last-minute plan, in three steps",
          list: [
            "1. Head for Puerta del Sol — Metro lines 1, 2 and 3 and Cercanías trains stop at Sol station.",
            "2. From the east end of the square, take Calle de Espoz y Mina heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "3. Tell us at the bar that you came for Real Madrid v Valencia, and stay for the post-game chat.",
          ],
        },
        {
          title: "Going to the arena instead?",
          paras: [
            "If you have a ticket for the Movistar Arena, our earlier guides cover the trip: before the game, from Sol to the arena on Metro line 2 to Goya; after the final buzzer, the same line brings you back to Sol, where we are open until 03:00.",
          ],
        },
        {
          title: "Deciding at the last minute, alone or with friends",
          paras: [
            "O'Connell St is an independent Irish pub, not a one-team bar: Madrid fans, Valencia fans and anyone who simply wants a good game on a Thursday night share the same room. It is an easy plan to suggest to friends at short notice — the address is short and everyone knows where Sol is.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol", label: "No ticket? Real Madrid v Valencia Basket and the Copa near Sol" },
        { href: "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", label: "A Spanish derby in the EuroLeague: Real Madrid v Valencia" },
        { href: "/news/real-madrid-valencia-basket-before-game-sol-to-arena", label: "Before the game: meet at Sol, then line 2 to the Movistar Arena" },
        { href: "/news/real-madrid-valencia-basket-after-game-arena-to-sol", label: "After the game: from the Movistar Arena back to Sol" },
        { href: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol", label: "Visiting Madrid on Thursday? Real Madrid v Valencia and a sports night near Sol" },
        { href: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", label: "By train from Valencia: from the station to Sol and the meeting point" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Valencia Basket fans: Thu 17 Dec near Sol (Spanish)" },
        { href: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", label: "Staying the night in Madrid after Real Madrid v Valencia? The rest of Thursday near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on the night of Real Madrid v Valencia Basket in the EuroLeague",
    },
    es: {
      title: "Hoy: Real Madrid–Valencia Basket, 20:45 — plan de última hora en Sol",
      description:
        "¿Lo decides hoy? El Real Madrid–Valencia Basket se juega esta noche, jueves 17 de diciembre de 2026, a las 20:45 (Euroliga). Un plan sencillo de última hora: ven a O'Connell St, Espoz y Mina 7, punto de encuentro a menos de un minuto de Sol, de 18:00 a 03:00, y míralo en directo en nuestras pantallas.",
      eyebrow: "Euroliga · hoy, jueves 17 de diciembre de 2026 · 20:45 Madrid · plan de última hora",
      h1: "El partido de hoy: plan de última hora para el Real Madrid–Valencia Basket, junto a Sol",
      lead:
        "¿Todavía decides qué hacer este jueves por la noche? El Real Madrid juega contra el Valencia Basket en la Euroliga hoy, jueves 17 de diciembre de 2026, con salto inicial a las 20:45 hora de Madrid en el Movistar Arena. Si aún no tienes plan, aquí va uno sencillo que se organiza en un minuto: ven a O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, y mira el partido en directo en nuestras pantallas. Abrimos a las 18:00 y seguimos abiertos hasta las 03:00: un punto de encuentro en el centro, fácil de alcanzar a última hora.",
      screeningName: "Real Madrid–Valencia Basket en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Esta noche en un minuto",
          list: [
            "Real Madrid–Valencia Basket, Euroliga, fase regular, jornada 18",
            "Hoy, jueves 17 de diciembre de 2026, salto inicial a las 20:45 hora de Madrid",
            "Se juega en el Movistar Arena (Madrid); en directo en nuestras pantallas en Espoz y Mina 7",
            "O'Connell St abre esta noche de 18:00 a 03:00",
          ],
          note: "Fecha y hora según el feed de partidos de la Euroliga (fecha y hora confirmadas, reconfirmado el 17 de diciembre hacia las 10:17 hora de Madrid).",
        },
        {
          title: "¿A qué hora vengo?",
          paras: [
            "Abrimos a las 18:00, así que hay tiempo para llegar pronto, acomodarte y vivir la previa antes del salto de las 20:45. Si tu tarde se libera más tarde, puedes venir para la segunda parte o los minutos finales; y si llegas después de la bocina final, seguimos abiertos hasta las 03:00.",
            "Un partido de Euroliga tiene cuatro cuartos de diez minutos, más prórrogas de cinco si hay empate, así que con un inicio a las 20:45 queda mucha noche por delante después.",
          ],
        },
        {
          title: "El plan de última hora, en tres pasos",
          list: [
            "1. Ve a la Puerta del Sol: a la estación de Sol llegan las líneas 1, 2 y 3 de Metro y Cercanías.",
            "2. Desde el extremo este de la plaza, toma la calle de Espoz y Mina hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "3. Dinos en la barra que vienes por el Real Madrid–Valencia y quédate a comentar el partido.",
          ],
        },
        {
          title: "¿Vas al pabellón?",
          paras: [
            "Si tienes entrada para el Movistar Arena, nuestras guías anteriores explican el trayecto: antes del partido, de Sol al pabellón en la línea 2 de Metro hasta Goya; después de la bocina final, la misma línea te devuelve a Sol, donde seguimos abiertos hasta las 03:00.",
          ],
        },
        {
          title: "Para decidir a última hora, solo o con amigos",
          paras: [
            "O'Connell St es un pub irlandés independiente, no un bar de un solo equipo: afición madridista, afición del Valencia y quien simplemente quiera un buen partido un jueves por la noche comparten el mismo sitio. Es un plan fácil de proponer a los amigos con poca antelación: la dirección es corta y todo el mundo sabe dónde está Sol.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol", label: "¿Sin entrada? Real Madrid–Valencia Basket y la Copa en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", label: "Duelo español en la Euroliga: Real Madrid–Valencia" },
        { href: "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon", label: "Antes del partido: quedada en Sol y línea 2 al Movistar Arena" },
        { href: "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol", label: "Después del partido: del Movistar Arena a Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", label: "¿De visita en Madrid el jueves? Real Madrid–Valencia y la noche de deporte en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", label: "En tren desde Valencia: de la estación a Sol y al punto de encuentro" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Afición del Valencia Basket: jueves 17 dic en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", label: "¿Te quedas a dormir en Madrid tras el Real Madrid–Valencia? El resto del jueves en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, la noche del Real Madrid–Valencia Basket de Euroliga",
    },
  },
};
