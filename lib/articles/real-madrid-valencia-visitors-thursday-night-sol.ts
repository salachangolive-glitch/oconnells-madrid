import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Sixth angle for Real Madrid v Valencia Basket, EuroLeague (T-1): for VISITORS who happen to be in Madrid
 * on Thursday 17 December — no arena plans, just a sports night in the centre, hour by hour.
 * (Other angles already live: Copa double Thursday / no ticket, Spanish derby, Valencia fans ES-only,
 * after the game arena→Sol, before the game Sol→arena.)
 * Verified 2026-12-16 ~10:20 Madrid:
 *   api-live.euroleague.net v2 E2026 game E2026_174: 2026-12-17T20:45:00 (19:45Z), round 18, MOVISTAR ARENA,
 *     confirmedDate/confirmedHour true.
 *   rfef.es dieciseisavos page (HTTP 200): «Jueves, 17 de diciembre I 19:00 h. CÁDIZ CF - REAL SPORTING DE GIJÓN»,
 *     «19:00 h. FC ANDORRA - CD TENERIFE», «21:00 h. GRANADA CF - ATHLETIC CLUB», «21:00 h. REAL ÁVILA CF - REAL MADRID CF».
 *   match.uefa.com v5 (Conference League, competitionId 2019): 18 games on 2026-12-17T20:00Z = 21:00 Madrid, incl. Ajax–Getafe.
 * Thursday hours 18:00–03:00 (HOURS.monThu). Channel not named. No prices, no reservations wording.
 * O'Connell St only. Published 16 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_VALENCIA_VISITORS_THURSDAY: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol",
    es: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol",
  },
  published: "2026-12-16T10:30:00+01:00",
  startDate: "2026-12-17T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Valencia Basket (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Valencia Basket",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Visiting Madrid on Thu 17 Dec? Real Madrid v Valencia and a sports night near Sol",
      description:
        "In Madrid on Thursday 17 December 2026? Real Madrid v Valencia Basket tips off at 20:45 (EuroLeague), with Copa del Rey and Conference League football from 19:00 and 21:00. Watch near Sol at O'Connell St, Espoz y Mina 7, a fans' meeting point less than a minute from Sol, open 18:00–03:00.",
      eyebrow: "EuroLeague · Thursday 17 December 2026 · 20:45 Madrid · for visitors",
      h1: "In Madrid for the night? Real Madrid v Valencia Basket, watched in the centre",
      lead:
        "Here on a city break, a work trip or a stopover, and Thursday 17 December is your night in Madrid? Real Madrid play Valencia Basket in the EuroLeague at 20:45 Madrid time at the Movistar Arena, and you do not need a ticket or a trip across town to follow it. O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Puerta del Sol, opens at 18:00 and shows the game live on our screens — with Spanish Copa del Rey and Conference League football on the same night. A fans' meeting point in the middle of the city, a short walk from most central hotels.",
      screeningName: "Real Madrid v Valencia Basket live on screen at O'Connell St",
      sections: [
        {
          title: "The game in one minute",
          list: [
            "Real Madrid v Valencia Basket, EuroLeague regular season, round 18",
            "Thursday 17 December 2026, tip-off 20:45 Madrid time",
            "Played at the Movistar Arena (Madrid); live on our screens at Espoz y Mina 7",
            "Two Spanish clubs meeting in Europe's top basketball competition",
          ],
          note: "Date and tip-off as published by the EuroLeague game feed (date and hour confirmed, checked 16 December at about 10:20 Madrid time). Check again on the day.",
        },
        {
          title: "Never watched European basketball?",
          paras: [
            "A EuroLeague game has four quarters of ten minutes. If the score is level at the end, five-minute overtime periods are played until there is a winner. With time-outs and stoppages, a game usually fills about two hours of the evening, so a 20:45 tip-off finishes well before the night is over.",
            "You do not need to know the rules to enjoy it: the pace is fast, the scoring is constant and the last minutes are usually the loudest part of the night. Ask anyone at the bar which side they are on.",
          ],
        },
        {
          title: "Thursday 17 December, hour by hour (Madrid time)",
          list: [
            "18:00 — we open",
            "19:00 — Copa del Rey: Cádiz v Sporting Gijón and Andorra v Tenerife",
            "20:45 — Real Madrid v Valencia Basket, EuroLeague",
            "21:00 — Copa del Rey: Real Ávila v Real Madrid and Granada v Athletic Club",
            "21:00 — UEFA Conference League, final league-phase night, incl. Ajax v Getafe",
            "03:00 — we close",
          ],
          note: "Copa del Rey times from rfef.es; Conference League times from UEFA's match data (21:00 Madrid); EuroLeague time from the EuroLeague game feed — all checked on 16 December. Screens are shared on a busy night: tell us at the bar which game you came for.",
        },
        {
          title: "Why the centre works for visitors",
          paras: [
            "Puerta del Sol is the heart of Madrid — the Kilometre Zero plaque for Spain's road network is set in the square — and most visitors pass through it at least once. Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "Sol station is served by Metro lines 1, 2 and 3 and by Cercanías trains, so getting back to your hotel afterwards is easy. On Thursday we are open until 03:00.",
          ],
        },
        {
          title: "Both colours, and every accent, welcome",
          paras: [
            "O'Connell St is an independent Irish pub, not a one-team bar: Madrid fans, Valencia fans who travelled for the game and visitors who just want to see what Spanish basketball is about share the same room. If you are in town alone, this is an easy place to watch with other people.",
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
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Valencia Basket fans: Thu 17 Dec near Sol (Spanish)" },
        { href: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", label: "By train from Valencia: from the station to Sol and the meeting point" },
        { href: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", label: "Tonight: Real Madrid v Valencia, a last-minute plan near Sol" },
        { href: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", label: "Staying the night in Madrid after Real Madrid v Valencia? The rest of Thursday near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a EuroLeague Thursday night, Real Madrid v Valencia Basket on screen",
    },
    es: {
      title: "¿De visita en Madrid el jue 17 dic? Real Madrid–Valencia y noche de deporte en Sol",
      description:
        "¿Estás en Madrid el jueves 17 de diciembre de 2026? El Real Madrid–Valencia Basket empieza a las 20:45 (Euroliga), con Copa del Rey y Conference League a las 19:00 y a las 21:00. Míralo en O'Connell St, Espoz y Mina 7, punto de encuentro a menos de un minuto de Sol, de 18:00 a 03:00.",
      eyebrow: "Euroliga · jueves 17 de diciembre de 2026 · 20:45 Madrid · para quien está de visita",
      h1: "¿Una noche en Madrid? El Real Madrid–Valencia Basket, en pleno centro",
      lead:
        "¿Estás en Madrid de escapada, por trabajo o de paso, y el jueves 17 de diciembre es tu noche libre? El Real Madrid juega contra el Valencia Basket en la Euroliga a las 20:45 hora de Madrid en el Movistar Arena, y no necesitas entrada ni cruzar la ciudad para seguirlo. O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, abre a las 18:00 y da el partido en directo en nuestras pantallas, con fútbol de Copa del Rey y de Conference League esa misma noche. Un punto de encuentro en mitad de la ciudad, a un paseo de la mayoría de hoteles del centro.",
      screeningName: "Real Madrid–Valencia Basket en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido en un minuto",
          list: [
            "Real Madrid–Valencia Basket, Euroliga, fase regular, jornada 18",
            "Jueves 17 de diciembre de 2026, salto inicial a las 20:45 hora de Madrid",
            "Se juega en el Movistar Arena (Madrid); en directo en nuestras pantallas en Espoz y Mina 7",
            "Dos clubes españoles frente a frente en la gran competición europea de baloncesto",
          ],
          note: "Fecha y hora según el feed de partidos de la Euroliga (fecha y hora confirmadas, consultado el 16 de diciembre hacia las 10:20 hora de Madrid). Vuelve a comprobarlo el mismo día.",
        },
        {
          title: "¿Nunca has visto baloncesto europeo?",
          paras: [
            "Un partido de Euroliga tiene cuatro cuartos de diez minutos. Si hay empate al final, se juegan prórrogas de cinco minutos hasta que haya ganador. Con tiempos muertos y paradas, un partido suele ocupar unas dos horas, así que con el salto a las 20:45 termina con mucha noche por delante.",
            "No hace falta saberse el reglamento: el ritmo es rápido, el marcador no para y los últimos minutos suelen ser lo más ruidoso de la noche. Pregunta en la barra de qué equipo es cada uno.",
          ],
        },
        {
          title: "Jueves 17 de diciembre, hora a hora (hora de Madrid)",
          list: [
            "18:00 — abrimos",
            "19:00 — Copa del Rey: Cádiz–Sporting de Gijón y Andorra–Tenerife",
            "20:45 — Real Madrid–Valencia Basket, Euroliga",
            "21:00 — Copa del Rey: Real Ávila–Real Madrid y Granada–Athletic Club",
            "21:00 — UEFA Conference League, última jornada de la fase liga, con el Ajax–Getafe",
            "03:00 — cerramos",
          ],
          note: "Horas de Copa del Rey según rfef.es; Conference League según los datos de partidos de la UEFA (21:00 en Madrid); Euroliga según el feed de partidos de la Euroliga, todo consultado el 16 de diciembre. En una noche así las pantallas se reparten: dinos en la barra qué partido vienes a ver.",
        },
        {
          title: "Por qué el centro es cómodo si estás de visita",
          paras: [
            "La Puerta del Sol es el corazón de Madrid (en la plaza está la placa del Kilómetro Cero de las carreteras españolas) y casi todo el que visita la ciudad pasa por ella. La calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "A la estación de Sol llegan las líneas 1, 2 y 3 de Metro y Cercanías, así que volver al hotel después es sencillo. El jueves abrimos hasta las 03:00.",
          ],
        },
        {
          title: "Los dos colores, y todos los acentos, bienvenidos",
          paras: [
            "O'Connell St es un pub irlandés independiente, no un bar de un solo equipo: afición madridista, afición del Valencia que ha viajado para el partido y visitantes que solo quieren ver de qué va el baloncesto español comparten el mismo sitio. Si estás solo en la ciudad, aquí es fácil ver el partido acompañado.",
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
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Afición del Valencia Basket: jueves 17 dic en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", label: "En tren desde Valencia: de la estación a Sol y al punto de encuentro" },
        { href: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", label: "Hoy: Real Madrid–Valencia, plan de última hora en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", label: "¿Te quedas a dormir en Madrid tras el Real Madrid–Valencia? El resto del jueves en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en una noche de jueves de Euroliga con el Real Madrid–Valencia Basket en pantalla",
    },
  },
};
