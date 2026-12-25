import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Second article for Real Madrid v Olympiacos, EuroLeague round 21 (19 Dec 10:00, T-19):
 * GETTING THERE & BACK — Metro line 2 direct Sol <-> Goya for Thu 7 Jan 2027 (20:45 Madrid / 21:45 Athens),
 * pre-game from 18:00 and after the final buzzer until 03:00 near Puerta del Sol.
 * Verified 2026-12-19 ~10:20 Madrid:
 *   api-live.euroleague.net v2 E2026 game 210 (E2026_210): 2027-01-07T20:45:00 (19:45Z),
 *   confirmedDate/confirmedHour true, gameStatus Confirmed, venue MOVISTAR ARENA.
 * Thursday hours 18:00–03:00 (HOURS.monThu). Channel not named. No prices, no reservations wording.
 * O'Connell St only. Published 19 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_OLYMPIACOS_SOL_TO_ARENA_METRO: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-olympiacos-sol-to-arena-metro",
    es: "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro",
  },
  published: "2026-12-19T10:25:00+01:00",
  startDate: "2027-01-07T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Olympiacos (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Olympiacos",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Sol to Movistar Arena for Real Madrid v Olympiacos, Thu 7 Jan 20:45",
      description:
        "How to get from Puerta del Sol to Movistar Arena (and back) for Real Madrid v Olympiacos on Thursday 7 January 2027 at 20:45: direct Metro line 2 Sol–Goya. Meet before or after at O'Connell St, open 18:00–03:00.",
      eyebrow: "EuroLeague · Thursday 7 January 2027 · 20:45 Madrid · Metro Sol–Goya",
      h1: "How to get from Sol to Movistar Arena (and back) for Real Madrid v Olympiacos",
      lead:
        "Real Madrid host Olympiacos in the EuroLeague on Thursday 7 January 2027, with tip-off at 20:45 Madrid time (21:45 Athens time) at Movistar Arena. Whether you are visiting Madrid from Greece or heading to the game from the city centre, Metro line 2 runs straight between Sol and Goya with no transfers. O'Connell St at Calle de Espoz y Mina 7 — less than a minute from Puerta del Sol — is open from 18:00 until 03:00 as a fans' meeting point before and after the game.",
      screeningName: "Real Madrid v Olympiacos live on screen at O'Connell St",
      sections: [
        {
          title: "Direct Metro route: Sol ↔ Goya (Line 2)",
          list: [
            "To the arena: take Metro line 2 from Sol (direction Las Rosas) to Goya — four stops, no changes.",
            "Walk from Goya: a couple of minutes to Movistar Arena on Avenida de Felipe II.",
            "Back to the centre: take Metro line 2 from Goya (direction Cuatro Caminos) back to Sol, then walk less than a minute to Espoz y Mina 7.",
          ],
          note: "Verified via EuroLeague (round 21, game E2026/210: Thursday 7 January 2027, 20:45 Madrid / 19:45 UTC, Movistar Arena, date and hour confirmed).",
        },
        {
          title: "Thursday evening timeline near Sol",
          paras: [
            "We open at 18:00 on Thursday. Meeting at O'Connell St around 18:30–19:00 gives you plenty of time with your group before taking line 2 to Goya ahead of the 20:45 tip-off.",
            "After the final buzzer around 22:45, line 2 brings you straight back to Sol and our doors stay open until 03:00.",
          ],
        },
        {
          title: "Watching the game near Sol without an arena ticket",
          paras: [
            "Staying in the centre for the game? Real Madrid v Olympiacos is live on our screens from 20:45, with both visiting and local basketball fans welcome.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More on Real Madrid v Olympiacos",
      links: [
        { href: "/news/real-madrid-olympiacos-watch-live-sol-without-ticket", label: "Watch Real Madrid v Olympiacos live near Sol without a ticket (Thu 7 Jan)" },
        { href: "/news/real-madrid-olympiacos-after-the-game-sol", label: "After the game near Sol: Movistar Arena to Sol on Metro line 2" },
        { href: "/news/real-madrid-olympiacos-pre-game-sol-thursday", label: "Pre-game plan & what time to arrive (Thu 7 Jan)" },
        { href: "/news/real-madrid-olympiacos-fans-meeting-point-sol", label: "Olympiacos fans in Madrid: meeting point near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/sports-bar-sol", label: "Sports bar near Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, a direct Metro line 2 ride from Movistar Arena",
    },
    es: {
      title: "De Sol al Movistar Arena para el Real Madrid–Olympiacos, jue 7 ene 20:45",
      description:
        "Cómo ir de la Puerta del Sol al Movistar Arena (y volver) en el Real Madrid–Olympiacos del jueves 7 de enero de 2027 a las 20:45: Metro línea 2 directa Sol–Goya. Punto de encuentro en O'Connell St, abierto 18:00–03:00.",
      eyebrow: "Euroliga · jueves 7 de enero de 2027 · 20:45 Madrid · Metro Sol–Goya",
      h1: "Cómo ir de Sol al Movistar Arena (y volver) para el Real Madrid–Olympiacos",
      lead:
        "El Real Madrid recibe al Olympiacos en la Euroliga el jueves 7 de enero de 2027 a las 20:45 hora de Madrid (21:45 en Atenas) en el Movistar Arena. Tanto si viajas desde Grecia como si sales desde el centro de Madrid, la línea 2 de Metro une Sol y Goya de forma directa, sin trasbordos. O'Connell St, en la calle de Espoz y Mina 7 — a menos de un minuto de la Puerta del Sol —, abre de 18:00 a 03:00 como punto de encuentro antes y después del partido.",
      screeningName: "Real Madrid–Olympiacos en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Trayecto directo en Metro: Sol ↔ Goya (línea 2)",
          list: [
            "Ida al pabellón: línea 2 desde Sol (dirección Las Rosas) hasta Goya — cuatro paradas sin trasbordo.",
            "Desde Goya: un par de minutos andando hasta el Movistar Arena en la avenida de Felipe II.",
            "Vuelta al centro: línea 2 desde Goya (dirección Cuatro Caminos) hasta Sol y menos de un minuto a pie hasta Espoz y Mina 7.",
          ],
          note: "Partido comprobado en la Euroliga (jornada 21, partido E2026/210: jueves 7 de enero de 2027, 20:45 hora de Madrid / 19:45 UTC, Movistar Arena, fecha y hora confirmadas).",
        },
        {
          title: "Horarios del jueves junto a Sol",
          paras: [
            "Los jueves abrimos a las 18:00. Quedar en O'Connell St sobre las 18:30–19:00 te da margen con tu grupo antes de subir en la línea 2 a Goya con tiempo para el salto inicial de las 20:45.",
            "Tras el final del partido hacia las 22:45, la línea 2 te devuelve directo a Sol y seguimos abiertos hasta las 03:00.",
          ],
        },
        {
          title: "Ver el partido junto a Sol sin entrada",
          paras: [
            "¿Te quedas en el centro? El Real Madrid–Olympiacos se emite en directo en nuestras pantallas desde las 20:45, con aficionados locales y visitantes bienvenidos.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre el Real Madrid–Olympiacos",
      links: [
        { href: "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol", label: "Ver Real Madrid–Olympiacos en directo junto a Sol sin entrada (jue 7 ene)" },
        { href: "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol", label: "Después del partido junto a Sol: del Movistar Arena en Metro línea 2" },
        { href: "/es/noticias/real-madrid-olympiacos-previa-jueves-sol", label: "Previa y a qué hora llegar (jue 7 ene)" },
        { href: "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol", label: "Afición del Olympiacos en Madrid: punto de encuentro en Sol" },
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/sports-bar-sol", label: "Sports bar junto a Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-olympiacos-sol-to-arena-metro",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol, a cuatro paradas directas en línea 2 de Metro del Movistar Arena",
    },
  },
};
