import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * New angle for Real Madrid v Valencia Basket, EuroLeague (day of the game, 17:00 pass): Valencia supporters who
 * STAY THE NIGHT in Madrid — after the final buzzer, no train back tonight, the rest of the evening in the centre until 03:00.
 * The proposed "after the game / después del partido" angle already exists
 * (real-madrid-valencia-after-game-arena-to-sol: Goya→Sol on line 2, meeting point, open until 03:00), so a new,
 * non-duplicating angle was chosen. Other angles already live: Copa double Thursday / no ticket, Spanish derby,
 * Valencia fans ES-only, after the game arena→Sol, before the game Sol→arena, visitors' sports night hour by hour,
 * by train from Valencia (arrival), tonight last-minute plan.
 * Verified 2026-12-17 ~17:17 Madrid:
 *   api-live.euroleague.net v2 E2026 game E2026_174: 2026-12-17T20:45:00 (19:45Z), round 18, MOVISTAR ARENA,
 *     confirmedDate/confirmedHour true, gameStatus Confirmed.
 * Thursday hours 18:00–03:00 (HOURS.monThu). No end time, no train or metro times. Channel not named.
 * No prices, no reservations wording. O'Connell St only.
 * Published 17 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_VALENCIA_STAYING_THE_NIGHT: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol",
    es: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol",
  },
  published: "2026-12-17T17:30:00+01:00",
  startDate: "2026-12-17T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Valencia Basket (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Valencia Basket",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Staying the night in Madrid after Real Madrid v Valencia? The rest of Thursday near Sol",
      description:
        "Valencia Basket fans staying overnight in Madrid after Real Madrid v Valencia Basket (EuroLeague, Thursday 17 December 2026, 20:45): after the final buzzer, O'Connell St, Espoz y Mina 7, a fans' meeting point less than a minute from Sol, is open until 03:00.",
      eyebrow: "EuroLeague · Thursday 17 December 2026 · 20:45 Madrid · staying the night",
      h1: "Staying the night in Madrid: the evening after Real Madrid v Valencia Basket, near Sol",
      lead:
        "Have you come up from Valencia for Real Madrid v Valencia Basket in the EuroLeague, tonight, Thursday 17 December 2026 (tip-off 20:45 Madrid time, Movistar Arena), and you are not going back tonight? Then the game is only half of the plan. When the final buzzer sounds, there is still a long Thursday evening ahead, and no train to catch. O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Puerta del Sol, is a fans' meeting point for the hours after the game: open from 18:00 until 03:00 on Thursday, with the game live on our screens for anyone who stays in the centre.",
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
          note: "Date and tip-off as published by the EuroLeague game feed (date and hour confirmed, checked again on 17 December at about 17:17 Madrid time).",
        },
        {
          title: "No train back tonight? The evening does not end with the buzzer",
          paras: [
            "Many Valencia supporters make a night of it and sleep in Madrid. If that is you, you do not have to rush anywhere when the game ends: the night can carry on at walking pace in the centre, around Sol, where most of the city's visitors pass at some point.",
            "A EuroLeague game has four quarters of ten minutes, plus five-minute overtime periods if the score is level, so the end time depends on the game. Whatever time the buzzer sounds, we stay open until 03:00.",
          ],
        },
        {
          title: "After the final buzzer: back to Sol",
          paras: [
            "If you watched at the Movistar Arena, the arena is next to Goya station, and Metro line 2 runs from Goya straight to Sol without changing trains. Our earlier guide explains that trip step by step. From Sol, walk to the east end of the square and down Calle de Espoz y Mina heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "If someone in your group stayed in the centre and watched with us, they are already here: this is where both halves of the group can meet up again.",
          ],
          note: "If you head back to where you are staying later on, check the last train of your line on the day.",
        },
        {
          title: "The rest of Thursday, until 03:00",
          list: [
            "After the final buzzer — back in the centre, around Sol",
            "The post-game chat — win or lose, talk it through with friends from both sides",
            "03:00 — we close on Thursday night",
          ],
          note: "No exact end time is given for the game: it depends on stoppages and possible overtime.",
        },
        {
          title: "Orange shirts welcome in an independent pub",
          paras: [
            "O'Connell St is an independent Irish pub, not a one-team bar: Valencia fans who travelled, Madrid fans and neutrals share the same room, and the chat after the game happens in Spanish, English or whatever language your group speaks. If you travelled on your own, it is an easy place to find people who came for the same game.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", label: "Tonight: Real Madrid v Valencia, a last-minute plan near Sol" },
        { href: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", label: "By train from Valencia: from the station to Sol and the meeting point" },
        { href: "/news/real-madrid-valencia-basket-after-game-arena-to-sol", label: "After the game: from the Movistar Arena back to Sol" },
        { href: "/news/real-madrid-valencia-basket-before-game-sol-to-arena", label: "Before the game: meet at Sol, then line 2 to the Movistar Arena" },
        { href: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol", label: "Visiting Madrid on Thursday? Real Madrid v Valencia and a sports night near Sol" },
        { href: "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", label: "A Spanish derby in the EuroLeague: Real Madrid v Valencia" },
        { href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol", label: "No ticket? Real Madrid v Valencia Basket and the Copa near Sol" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Valencia Basket fans: Thu 17 Dec near Sol (Spanish)" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol after Real Madrid v Valencia Basket in the EuroLeague",
    },
    es: {
      title: "¿Te quedas a dormir en Madrid tras el Real Madrid–Valencia? El resto del jueves en Sol",
      description:
        "Afición del Valencia Basket que se queda a dormir en Madrid tras el Real Madrid–Valencia Basket (Euroliga, jueves 17 de diciembre de 2026, 20:45): al terminar el partido, O'Connell St, Espoz y Mina 7, punto de encuentro a menos de un minuto de Sol, abre hasta las 03:00.",
      eyebrow: "Euroliga · jueves 17 de diciembre de 2026 · 20:45 Madrid · quedarse a dormir",
      h1: "Si te quedas a dormir en Madrid: la noche después del Real Madrid–Valencia Basket, junto a Sol",
      lead:
        "¿Has subido desde Valencia para el Real Madrid–Valencia Basket de Euroliga de hoy, jueves 17 de diciembre de 2026 (salto inicial a las 20:45 hora de Madrid, Movistar Arena), y no vuelves esta noche? Entonces el partido es solo la mitad del plan. Cuando suena la bocina final, queda todavía una larga noche de jueves por delante y ningún tren que coger. O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, es punto de encuentro para las horas de después del partido: el jueves abre de 18:00 a 03:00 y da el partido en directo en nuestras pantallas para quien se quede en el centro.",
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
          note: "Fecha y hora según el feed de partidos de la Euroliga (fecha y hora confirmadas, reconfirmado el 17 de diciembre hacia las 17:17 hora de Madrid).",
        },
        {
          title: "¿Sin tren de vuelta esta noche? La noche no acaba con la bocina",
          paras: [
            "Mucha afición del Valencia aprovecha el viaje y duerme en Madrid. Si es tu caso, no tienes que correr a ningún sitio al terminar el partido: la noche puede seguir con calma por el centro, alrededor de Sol, por donde pasa en algún momento casi todo el que visita la ciudad.",
            "Un partido de Euroliga tiene cuatro cuartos de diez minutos, más prórrogas de cinco si hay empate, así que la hora de final depende del partido. Sea cual sea la hora de la bocina, seguimos abiertos hasta las 03:00.",
          ],
        },
        {
          title: "Al terminar el partido: de vuelta a Sol",
          paras: [
            "Si lo has visto en el Movistar Arena, el pabellón está junto a la estación de Goya, y la línea 2 de Metro va de Goya directa a Sol, sin transbordo. Nuestra guía anterior explica ese trayecto paso a paso. Desde Sol, ve al extremo este de la plaza y baja por la calle de Espoz y Mina hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "Si alguien de tu grupo se quedó en el centro y lo vio con nosotros, ya está aquí: este es el sitio donde las dos partes del grupo pueden volver a juntarse.",
          ],
          note: "Si luego vuelves a tu alojamiento, comprueba ese día el último tren de tu línea.",
        },
        {
          title: "El resto del jueves, hasta las 03:00",
          list: [
            "Al terminar el partido — de vuelta al centro, alrededor de Sol",
            "La charla de después — se gane o se pierda, coméntalo con amigos de las dos aficiones",
            "03:00 — cerramos la noche del jueves",
          ],
          note: "No damos una hora exacta de final del partido: depende de las interrupciones y de posibles prórrogas.",
        },
        {
          title: "Camiseta naranja bienvenida en un pub independiente",
          paras: [
            "O'Connell St es un pub irlandés independiente, no un bar de un solo equipo: afición valencianista que ha viajado, madridistas y neutrales comparten sala, y la charla de después se hace en español, en inglés o en el idioma de tu grupo. Si has viajado solo, es un sitio fácil para encontrar a gente que ha venido al mismo partido.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", label: "Hoy: Real Madrid–Valencia, plan de última hora en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", label: "En tren desde Valencia: de la estación a Sol y al punto de encuentro" },
        { href: "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol", label: "Después del partido: del Movistar Arena a Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon", label: "Antes del partido: quedada en Sol y línea 2 al Movistar Arena" },
        { href: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", label: "¿De visita en Madrid el jueves? Real Madrid–Valencia y la noche de deporte en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", label: "Duelo español en la Euroliga: Real Madrid–Valencia" },
        { href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol", label: "¿Sin entrada? Real Madrid–Valencia Basket y la Copa en Sol" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Afición del Valencia Basket: jueves 17 dic en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, después del Real Madrid–Valencia Basket de Euroliga",
    },
  },
};
