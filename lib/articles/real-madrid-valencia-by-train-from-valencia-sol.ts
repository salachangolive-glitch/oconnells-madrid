import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Seventh angle for Real Madrid v Valencia Basket, EuroLeague (T-1): for supporters and visitors arriving
 * BY TRAIN FROM VALENCIA on Thursday 17 December — from the Madrid arrival station to Sol and the meeting point.
 * (Other angles already live: Copa double Thursday / no ticket, Spanish derby, Valencia fans ES-only,
 * after the game arena→Sol, before the game Sol→arena, visitors' sports night hour by hour.)
 * Verified 2026-12-16 ~17:17 Madrid:
 *   api-live.euroleague.net v2 E2026 game E2026_174: 2026-12-17T20:45:00 (19:45Z), round 18, MOVISTAR ARENA,
 *     confirmedDate/confirmedHour true.
 * Transport facts used (no train times, no fares): high-speed trains from Valencia arrive at Madrid
 *   Chamartín-Clara Campoamor or Puerta de Atocha-Almudena Grandes depending on the service (timetable
 *   aggregators, 16 Dec); Metro line 1 serves Chamartín, Sol and Atocha without changes; Cercanías C-3 and C-4
 *   run Chamartín–Nuevos Ministerios–Sol–Atocha through the Sol tunnel (CRTM line data); Metro line 2 Sol→Goya
 *   for the Movistar Arena (already used in earlier articles). Readers are told to check their ticket and
 *   Renfe/Metro notices on the day.
 * Thursday hours 18:00–03:00 (HOURS.monThu). Channel not named. No prices, no reservations wording.
 * O'Connell St only. Published 16 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_VALENCIA_BY_TRAIN: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol",
    es: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol",
  },
  published: "2026-12-16T17:30:00+01:00",
  startDate: "2026-12-17T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Valencia Basket (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Valencia Basket",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "By train from Valencia on Thu 17 Dec: station to Sol before Real Madrid v Valencia",
      description:
        "Coming up from Valencia by train for Real Madrid v Valencia Basket (EuroLeague, Thursday 17 December 2026, 20:45)? From Chamartín or Atocha to Sol on Metro line 1 or Cercanías, then the fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol.",
      eyebrow: "EuroLeague · Thursday 17 December 2026 · 20:45 Madrid · arriving by train",
      h1: "Up from Valencia by train: from the station to Sol and the meeting point",
      lead:
        "Valencia Basket play Real Madrid in the EuroLeague on Thursday 17 December at 20:45 Madrid time, at the Movistar Arena. If you are making the trip from Valencia by train, the simplest plan is to head straight from the station to Puerta del Sol: it is the centre of the city, it has Metro and Cercanías connections from both main stations, and Metro line 2 runs from Sol to Goya, by the arena. O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Sol, opens at 18:00 on Thursday as a fans' meeting point — and the game is live on our screens for anyone who stays in the centre.",
      screeningName: "Real Madrid v Valencia Basket live on screen at O'Connell St",
      sections: [
        {
          title: "The game in one minute",
          list: [
            "Real Madrid v Valencia Basket, EuroLeague regular season, round 18",
            "Thursday 17 December 2026, tip-off 20:45 Madrid time",
            "Played at the Movistar Arena (Madrid); live on our screens at Espoz y Mina 7",
          ],
          note: "Date and tip-off as published by the EuroLeague game feed (date and hour confirmed, checked 16 December at about 17:15 Madrid time). Check again on the day.",
        },
        {
          title: "First: which Madrid station is on your ticket?",
          paras: [
            "High-speed trains from Valencia arrive in Madrid at one of two stations, depending on the service: Madrid Chamartín-Clara Campoamor, in the north of the city, or Madrid Puerta de Atocha-Almudena Grandes, south of the centre. Look at your ticket before you set off — both are well connected to Sol.",
          ],
        },
        {
          title: "From Chamartín to Sol",
          list: [
            "Metro line 1: direct from Chamartín to Sol, no change",
            "Cercanías C-3 or C-4: Chamartín, Nuevos Ministerios, then Sol, through the Sol tunnel",
          ],
          note: "Check the Renfe Cercanías and Metro de Madrid notices on the day in case of works or incidents.",
        },
        {
          title: "From Atocha to Sol",
          list: [
            "Metro line 1: direct from Atocha to Sol, no change",
            "Cercanías C-3 or C-4: one stop from Atocha to Sol",
            "On foot: a walk of roughly a kilometre and a half through the centre",
          ],
          note: "Train times and arrival stations change by service and date: confirm them on your operator's website or app.",
        },
        {
          title: "From Sol to Espoz y Mina 7",
          paras: [
            "Metro and Cercanías at Sol both come out onto Puerta del Sol. Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering. One address that everyone in the group can find, whichever train they caught.",
          ],
        },
        {
          title: "Planning Thursday around a 20:45 tip-off",
          list: [
            "18:00 — O'Connell St opens: meet up, drop the train talk, get the group together",
            "Going to the arena: Metro line 2 from Sol to Goya, no change — leave yourself plenty of margin before 20:45",
            "Staying in the centre: the game is live on our screens at Espoz y Mina 7",
            "After the game: line 2 back from Goya to Sol; we are open until 03:00",
          ],
          note: "Heading back to Valencia the same night? Check the time of your return train and the last Metro before you settle in.",
        },
        {
          title: "Orange shirts welcome",
          paras: [
            "O'Connell St is an independent Irish pub, not a one-team bar: travelling Valencia fans, Madrid supporters and neutrals share the same room. If you came up on your own, it is an easy place to find other people going to, or watching, the same game.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-valencia-basket-before-game-sol-to-arena", label: "Before the game: meet at Sol, then line 2 to the Movistar Arena" },
        { href: "/news/real-madrid-valencia-basket-after-game-arena-to-sol", label: "After the game: from the Movistar Arena back to Sol" },
        { href: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol", label: "Visiting Madrid on Thursday? Real Madrid v Valencia and the sports night near Sol" },
        { href: "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", label: "A Spanish derby in the EuroLeague: Real Madrid v Valencia" },
        { href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol", label: "No ticket? Real Madrid v Valencia Basket and the Copa near Sol" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Valencia Basket fans: Thu 17 Dec near Sol (Spanish)" },
        { href: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", label: "Tonight: Real Madrid v Valencia, a last-minute plan near Sol" },
        { href: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", label: "Staying the night in Madrid after Real Madrid v Valencia? The rest of Thursday near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, meeting point for fans arriving by train for Real Madrid v Valencia Basket",
    },
    es: {
      title: "En tren desde Valencia el jue 17 dic: de la estación a Sol para el Real Madrid–Valencia",
      description:
        "¿Subes de Valencia en tren para el Real Madrid–Valencia Basket (Euroliga, jueves 17 de diciembre de 2026, 20:45)? De Chamartín o Atocha a Sol en la línea 1 de Metro o en Cercanías, y punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol.",
      eyebrow: "Euroliga · jueves 17 de diciembre de 2026 · 20:45 Madrid · llegando en tren",
      h1: "De Valencia a Madrid en tren: de la estación a Sol y al punto de encuentro",
      lead:
        "El Valencia Basket juega contra el Real Madrid en la Euroliga el jueves 17 de diciembre a las 20:45, hora de Madrid, en el Movistar Arena. Si haces el viaje desde Valencia en tren, el plan más sencillo es ir directo de la estación a la Puerta del Sol: es el centro de la ciudad, tiene Metro y Cercanías desde las dos grandes estaciones, y la línea 2 de Metro va de Sol a Goya, junto al pabellón. O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de Sol, abre el jueves a las 18:00 como punto de encuentro, y el partido se ve en directo en nuestras pantallas para quien se quede en el centro.",
      screeningName: "Real Madrid–Valencia Basket en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido en un minuto",
          list: [
            "Real Madrid–Valencia Basket, Euroliga, fase regular, jornada 18",
            "Jueves 17 de diciembre de 2026, salto inicial a las 20:45 (hora de Madrid)",
            "Se juega en el Movistar Arena (Madrid); en directo en nuestras pantallas en Espoz y Mina 7",
          ],
          note: "Fecha y hora según el feed de partidos de la Euroliga (fecha y hora confirmadas, consultado el 16 de diciembre hacia las 17:15 hora de Madrid). Vuelve a comprobarlo el mismo día.",
        },
        {
          title: "Lo primero: ¿a qué estación de Madrid llega tu tren?",
          paras: [
            "Los trenes de alta velocidad desde Valencia llegan a Madrid a una de dos estaciones, según el servicio: Madrid Chamartín-Clara Campoamor, en el norte de la ciudad, o Madrid Puerta de Atocha-Almudena Grandes, al sur del centro. Míralo en tu billete antes de salir: las dos están bien conectadas con Sol.",
          ],
        },
        {
          title: "De Chamartín a Sol",
          list: [
            "Metro línea 1: directo de Chamartín a Sol, sin transbordo",
            "Cercanías C-3 o C-4: Chamartín, Nuevos Ministerios y Sol, por el túnel de Sol",
          ],
          note: "Consulta ese día los avisos de Cercanías Renfe y de Metro de Madrid por si hay obras o incidencias.",
        },
        {
          title: "De Atocha a Sol",
          list: [
            "Metro línea 1: directo de Atocha a Sol, sin transbordo",
            "Cercanías C-3 o C-4: una parada de Atocha a Sol",
            "A pie: un paseo de un kilómetro y medio, más o menos, por el centro",
          ],
          note: "Los horarios y la estación de llegada cambian según el servicio y la fecha: confírmalos en la web o la app de tu operador.",
        },
        {
          title: "De Sol a Espoz y Mina 7",
          paras: [
            "El Metro y el Cercanías de Sol salen a la Puerta del Sol. La calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; en el número 7 verás la fachada roja con las letras doradas O'CONNELL ST. Una dirección que encuentra todo el grupo, venga en el tren que venga.",
          ],
        },
        {
          title: "Organizar el jueves con el salto a las 20:45",
          list: [
            "18:00: abre O'Connell St; os juntáis y se reúne el grupo",
            "Si vais al pabellón: línea 2 de Metro de Sol a Goya, sin transbordo; salid con margen de sobra antes de las 20:45",
            "Si os quedáis en el centro: el partido se ve en directo en nuestras pantallas en Espoz y Mina 7",
            "Después del partido: línea 2 de vuelta de Goya a Sol; abrimos hasta las 03:00",
          ],
          note: "¿Vuelves a Valencia esa misma noche? Comprueba la hora de tu tren de regreso y del último Metro antes de acomodarte.",
        },
        {
          title: "Camiseta naranja bienvenida",
          paras: [
            "O'Connell St es un pub irlandés independiente, no un bar de un solo equipo: afición valencianista que viaja, madridistas y neutrales comparten sala. Si has subido solo, es un sitio fácil para encontrar a gente que va al mismo partido o que lo ve aquí.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Afición del Valencia Basket: jueves 17 dic en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon", label: "Antes del partido: quedada en Sol y línea 2 al Movistar Arena" },
        { href: "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol", label: "Después del partido: del Movistar Arena a Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", label: "¿De visita en Madrid el jueves? Real Madrid–Valencia y la noche de deporte en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", label: "Duelo español en la Euroliga: Real Madrid–Valencia" },
        { href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol", label: "¿Sin entrada? Real Madrid–Valencia Basket y la Copa en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", label: "Hoy: Real Madrid–Valencia, plan de última hora en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", label: "¿Te quedas a dormir en Madrid tras el Real Madrid–Valencia? El resto del jueves en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro para la afición que llega en tren al Real Madrid–Valencia Basket",
    },
  },
};
