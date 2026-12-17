import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fifth angle for Real Madrid v Valencia Basket, EuroLeague (T-2): BEFORE tip-off —
 * start the evening at Sol, then Metro line 2 from Sol to Goya for the Movistar Arena.
 * (Other angles already live: Copa double Thursday, Spanish derby, Valencia fans ES-only, after the game.)
 * Thu 17 Dec 2026, 20:45 Europe/Madrid (19:45Z), Movistar Arena.
 * Verified 2026-12-15 17:09 Madrid: api-live.euroleague.net v2 E2026 game E2026_174
 * (date 2026-12-17T20:45:00, utcDate 19:45Z, confirmedDate/confirmedHour true, MOVISTAR ARENA, round 18).
 * Metro line 2 stops Sol → Sevilla → Banco de España → Retiro → Príncipe de Vergara → Goya
 * (es.wikipedia «Línea 2 (Metro de Madrid)», read 15 Dec 2026). No journey time in minutes claimed,
 * no arena doors time claimed. Copa del Rey Real Ávila v Real Madrid 21:00 (rfef.es, via Radar 15 Dec).
 * Thursday hours 18:00–03:00 (HOURS.monThu). Channel not named. No reservations wording. No prices.
 * O'Connell St only. Published 15 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_VALENCIA_BEFORE_GAME: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-valencia-basket-before-game-sol-to-arena",
    es: "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon",
  },
  published: "2026-12-15T17:30:00+01:00",
  startDate: "2026-12-17T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Valencia Basket (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Valencia Basket",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Before Real Madrid v Valencia, Thu 17 Dec: meet at Sol, then line 2 to Goya",
      description:
        "Real Madrid v Valencia Basket, EuroLeague, Thursday 17 December 2026, 20:45 Madrid time at the Movistar Arena. A pre-game plan: meet the group at O'Connell St, Espoz y Mina 7, less than a minute from Sol, from 18:00, then Metro line 2 from Sol to Goya, five stops, no change.",
      eyebrow: "EuroLeague · Thursday 17 December 2026 · 20:45 Madrid · before the game",
      h1: "Before tip-off: start at Sol, then line 2 to the Movistar Arena",
      lead:
        "Real Madrid v Valencia Basket tips off at 20:45 Madrid time on Thursday 17 December at the Movistar Arena. If your group is coming from different parts of Madrid, or from out of town, Puerta del Sol is the easy place to gather first. O'Connell St, at Espoz y Mina 7, less than a minute from Sol, opens at 18:00 on Thursdays and works as a fans' meeting point before you set off. From Sol, Metro line 2 runs straight to Goya, by the arena. Anyone who stays behind can watch the game live on our screens.",
      screeningName: "Real Madrid v Valencia Basket live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Real Madrid v Valencia Basket, EuroLeague regular season, round 18",
            "Thursday 17 December 2026, tip-off 20:45 Madrid time",
            "Movistar Arena, Madrid",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Date and tip-off as published by the EuroLeague game feed (date and hour confirmed, checked 15 December at 17:09 Madrid time). Check again on the day.",
        },
        {
          title: "A pre-game plan, Madrid time",
          list: [
            "18:00 — we open; the first of the group arrive at Espoz y Mina 7",
            "Early evening — the rest of the group meets up at the same address",
            "Well before 20:45 — walk to Sol station and take line 2 towards Goya",
            "20:45 — tip-off at the Movistar Arena, and live on our screens for anyone who stayed",
            "After the game — line 2 back from Goya to Sol; we are open until 03:00",
          ],
          note: "Leave yourself margin for the Metro ride, the walk from Goya and getting into the arena. Your ticket and the arena's own information tell you when doors open.",
        },
        {
          title: "From Sol to Goya, without changing trains",
          paras: [
            "From our door it is less than a minute to Puerta del Sol: walk north up Calle de Espoz y Mina to the east end of the square and go down into Sol station.",
            "Take Metro line 2 towards Goya: Sevilla, Banco de España, Retiro, Príncipe de Vergara, then Goya — five stops, no change. The Movistar Arena is by Goya station.",
          ],
          note: "Sol is served by Metro lines 1, 2 and 3 and by Cercanías, so it is easy to reach from most of the city.",
        },
        {
          title: "Why gather at Sol first",
          paras: [
            "One address everybody can find: O'Connell St, Espoz y Mina 7, just off Puerta del Sol. The friend who finishes work late, the one arriving on a train and the one who has never been to the Movistar Arena all meet in the same place, and you travel to the game together.",
            "White shirts and Valencia orange are both welcome. O'Connell St is an independent Irish pub, not a one-team bar.",
          ],
        },
        {
          title: "If someone stays behind",
          paras: [
            "Not everyone in the group has a ticket? The game is live on our screens from tip-off, and on the same Thursday Real Madrid's football team plays Real Ávila away in the Copa del Rey at 21:00. Those who stay can follow both, and the group meets up again at Espoz y Mina 7 after the final buzzer.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-valencia-basket-after-game-arena-to-sol", label: "After the game: from the Movistar Arena back to Sol" },
        { href: "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", label: "A Spanish derby in the EuroLeague: Real Madrid v Valencia" },
        { href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol", label: "No ticket? Real Madrid v Valencia Basket and the Copa near Sol" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Valencia Basket fans: Thu 17 Dec near Sol (Spanish)" },
        { href: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol", label: "Visiting Madrid on Thursday? Real Madrid v Valencia and the sports night near Sol" },
        { href: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", label: "By train from Valencia: from the station to Sol and the meeting point" },
        { href: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", label: "Tonight: Real Madrid v Valencia, a last-minute plan near Sol" },
        { href: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", label: "Staying the night in Madrid after Real Madrid v Valencia? The rest of Thursday near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, fans' meeting point before Real Madrid v Valencia Basket on a EuroLeague Thursday",
    },
    es: {
      title: "Antes del Real Madrid–Valencia, jue 17 dic: quedada en Sol y línea 2 a Goya",
      description:
        "Real Madrid–Valencia Basket, Euroliga, jueves 17 de diciembre de 2026, 20:45 hora de Madrid en el Movistar Arena. Plan previo: punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol, desde las 18:00, y luego línea 2 de Metro de Sol a Goya, cinco paradas sin transbordo.",
      eyebrow: "Euroliga · jueves 17 de diciembre de 2026 · 20:45 Madrid · antes del partido",
      h1: "Antes del salto inicial: primero Sol, luego línea 2 al Movistar Arena",
      lead:
        "El Real Madrid–Valencia Basket empieza a las 20:45 hora de Madrid el jueves 17 de diciembre en el Movistar Arena. Si el grupo llega desde distintas partes de Madrid, o de fuera, la Puerta del Sol es el sitio fácil para juntarse primero. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, abre a las 18:00 los jueves y sirve de punto de encuentro antes de salir hacia el pabellón. Desde Sol, la línea 2 de Metro va directa a Goya, junto al pabellón. Quien se quede puede ver el partido en directo en nuestras pantallas.",
      screeningName: "Real Madrid–Valencia Basket en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Real Madrid–Valencia Basket, Euroliga, fase regular, jornada 18",
            "Jueves 17 de diciembre de 2026, salto inicial a las 20:45 hora de Madrid",
            "Movistar Arena, Madrid",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Fecha y hora según el feed de partidos de la Euroliga (fecha y hora confirmadas, consultado el 15 de diciembre a las 17:09 hora de Madrid). Vuelve a comprobarlo el mismo día.",
        },
        {
          title: "Plan previo (hora de Madrid)",
          list: [
            "18:00 — abrimos; los primeros del grupo llegan a Espoz y Mina 7",
            "Al caer la tarde — el resto del grupo se junta en la misma dirección",
            "Con tiempo de sobra antes de las 20:45 — a pie hasta la estación de Sol y línea 2 dirección Goya",
            "20:45 — salto inicial en el Movistar Arena, y en directo en nuestras pantallas para quien se quede",
            "Después del partido — línea 2 de vuelta de Goya a Sol; abrimos hasta las 03:00",
          ],
          note: "Deja margen para el trayecto en Metro, el paseo desde Goya y la entrada al pabellón. La hora de apertura de puertas la indican tu entrada y la información del propio pabellón.",
        },
        {
          title: "De Sol a Goya, sin transbordo",
          paras: [
            "Desde nuestra puerta hay menos de un minuto hasta la Puerta del Sol: sube por la calle de Espoz y Mina hasta el extremo este de la plaza y baja a la estación de Sol.",
            "Toma la línea 2 de Metro dirección Goya: Sevilla, Banco de España, Retiro, Príncipe de Vergara y Goya, cinco paradas sin cambiar de tren. El Movistar Arena está junto a la estación de Goya.",
          ],
          note: "A Sol llegan las líneas 1, 2 y 3 de Metro y Cercanías, así que se llega fácil desde casi cualquier punto de la ciudad.",
        },
        {
          title: "Por qué juntarse antes en Sol",
          paras: [
            "Una dirección que encuentra todo el mundo: O'Connell St, Espoz y Mina 7, junto a la Puerta del Sol. El que sale tarde de trabajar, el que llega en tren y el que nunca ha ido al Movistar Arena quedan en el mismo sitio y vais juntos al partido.",
            "Afición del Valencia Basket que viaja a Madrid: este es vuestro punto de encuentro en el centro antes de ir al pabellón. Camiseta blanca y naranja valencianista, las dos bienvenidas: O'Connell St es un pub irlandés independiente, no un bar de un solo equipo.",
          ],
        },
        {
          title: "Si alguien se queda",
          paras: [
            "¿No todo el grupo tiene entrada? El partido va en directo en nuestras pantallas desde el salto inicial, y ese mismo jueves el Real Madrid de fútbol juega en Ávila contra el Real Ávila en la Copa del Rey a las 21:00. Quien se quede puede seguir los dos, y el grupo se vuelve a juntar en Espoz y Mina 7 después de la bocina final.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol", label: "Después del partido: del Movistar Arena a Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", label: "Duelo español en la Euroliga: Real Madrid–Valencia" },
        { href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol", label: "¿Sin entrada? Real Madrid–Valencia Basket y la Copa en Sol" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Afición del Valencia Basket: jueves 17 dic en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", label: "¿De visita en Madrid el jueves? Real Madrid–Valencia y la noche de deporte en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", label: "En tren desde Valencia: de la estación a Sol y al punto de encuentro" },
        { href: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", label: "Hoy: Real Madrid–Valencia, plan de última hora en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", label: "¿Te quedas a dormir en Madrid tras el Real Madrid–Valencia? El resto del jueves en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-valencia-basket-before-game-sol-to-arena",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro antes del Real Madrid–Valencia Basket en un jueves de Euroliga",
    },
  },
};
