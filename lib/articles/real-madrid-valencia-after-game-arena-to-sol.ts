import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth angle for Real Madrid v Valencia Basket, EuroLeague (T-2): after the final buzzer —
 * from the Movistar Arena back to Sol and the rest of Thursday night near Puerta del Sol.
 * Thu 17 Dec 2026, 20:45 Europe/Madrid (19:45Z), Movistar Arena.
 * Verified 2026-12-15 ~10:16 Madrid: api-live.euroleague.net v2 E2026 game E2026_174
 * (date 2026-12-17T20:45:00, utcDate 19:45Z, confirmedDate/confirmedHour true, MOVISTAR ARENA, round 18).
 * Metro line 2 stops Goya → Príncipe de Vergara → Retiro → Banco de España → Sevilla → Sol
 * (es.wikipedia «Línea 2 (Metro de Madrid)», read 15 Dec 2026). No last-train time claimed.
 * Thursday hours 18:00–03:00 (HOURS.monThu). Channel not named. No reservations wording. No prices.
 * O'Connell St only. Published 15 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_VALENCIA_AFTER_GAME: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-valencia-basket-after-game-arena-to-sol",
    es: "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol",
  },
  published: "2026-12-15T10:30:00+01:00",
  startDate: "2026-12-17T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Valencia Basket (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Valencia Basket",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "After Real Madrid v Valencia, Thu 17 Dec: from the arena back to Sol",
      description:
        "Real Madrid v Valencia Basket, EuroLeague, Thursday 17 December 2026, 20:45 Madrid time at the Movistar Arena. After the final buzzer: Metro line 2 from Goya straight back to Sol, and a fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol, open until 03:00.",
      eyebrow: "EuroLeague · Thursday 17 December 2026 · 20:45 Madrid · after the game",
      h1: "After the final buzzer: from the Movistar Arena back to Sol on Thursday night",
      lead:
        "Real Madrid v Valencia Basket tips off at 20:45 Madrid time on Thursday 17 December at the Movistar Arena. The game ends, the arena empties, and the night is still young: Metro line 2 runs straight from Goya to Sol, and O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a meeting point for both sets of fans after the game. Not going to the arena? The game is live on our screens from tip-off.",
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
          note: "Date and tip-off as published by the EuroLeague game feed (hour confirmed, checked 15 December). Check again on the day.",
        },
        {
          title: "From Goya to Sol, without changing trains",
          paras: [
            "The Movistar Arena sits by Goya station. Metro line 2 takes you from Goya to Sol directly, with no change: Príncipe de Vergara, Retiro, Banco de España, Sevilla, then Sol — five stops.",
            "Come up into Puerta del Sol, walk to the east end of the square and turn south into Calle de Espoz y Mina. Number 7, with the red facade and gold O'CONNELL ST. lettering, is less than a minute away.",
          ],
          note: "If you are heading home later by Metro, check the last train for your line on the day.",
        },
        {
          title: "Thursday night, Madrid time",
          list: [
            "18:00 — we open",
            "20:45 — tip-off, live on our screens",
            "Around 22:45 — final buzzer, depending on stoppages and overtime",
            "After the game — line 2 from Goya back to Sol",
            "03:00 — we close",
          ],
        },
        {
          title: "One room for both sides",
          paras: [
            "Madridistas and Valencia supporters leave the same arena and can end up in the same bar. O'Connell St is an independent Irish pub, not a one-team bar: white and orange shirts share the room, and the post-game talk is in Spanish, English and whatever the group speaks.",
            "Watched it with us instead? Stay on after the final buzzer — on Thursday we are open until 03:00, so there is no rush.",
          ],
        },
        {
          title: "Meeting friends after the game",
          paras: [
            "One address that everyone knows: O'Connell St, Espoz y Mina 7, just off Puerta del Sol. Useful if half the group went to the arena and the other half watched in the centre.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", label: "A Spanish derby in the EuroLeague: Real Madrid v Valencia" },
        { href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol", label: "No ticket? Real Madrid v Valencia Basket and the Copa near Sol" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Valencia Basket fans: Thu 17 Dec near Sol (Spanish)" },
        { href: "/news/real-madrid-valencia-basket-before-game-sol-to-arena", label: "Before the game: meet at Sol, then line 2 to the Movistar Arena" },
        { href: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol", label: "Visiting Madrid on Thursday? Real Madrid v Valencia and the sports night near Sol" },
        { href: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", label: "By train from Valencia: from the station to Sol and the meeting point" },
        { href: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", label: "Tonight: Real Madrid v Valencia, a last-minute plan near Sol" },
        { href: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", label: "Staying the night in Madrid after Real Madrid v Valencia? The rest of Thursday near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, meeting point after Real Madrid v Valencia Basket on a EuroLeague Thursday",
    },
    es: {
      title: "Después del Real Madrid–Valencia, jue 17 dic: del pabellón a Sol",
      description:
        "Real Madrid–Valencia Basket, Euroliga, jueves 17 de diciembre de 2026, 20:45 hora de Madrid en el Movistar Arena. Tras la bocina final: línea 2 de Metro de Goya a Sol sin transbordo y punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol, abierto hasta las 03:00.",
      eyebrow: "Euroliga · jueves 17 de diciembre de 2026 · 20:45 Madrid · después del partido",
      h1: "Después de la bocina: del Movistar Arena a Sol en la noche del jueves",
      lead:
        "El Real Madrid–Valencia Basket empieza a las 20:45 hora de Madrid el jueves 17 de diciembre en el Movistar Arena. Acaba el partido, se vacía el pabellón y la noche sigue: la línea 2 de Metro va directa de Goya a Sol, y O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro para las dos aficiones después del partido. ¿No vas al pabellón? El partido va en directo en nuestras pantallas desde el salto inicial.",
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
          note: "Fecha y hora según el feed de partidos de la Euroliga (hora confirmada, consultado el 15 de diciembre). Vuelve a comprobarlo el mismo día.",
        },
        {
          title: "De Goya a Sol, sin transbordo",
          paras: [
            "El Movistar Arena está junto a la estación de Goya. La línea 2 de Metro te lleva de Goya a Sol directamente, sin cambiar de tren: Príncipe de Vergara, Retiro, Banco de España, Sevilla y Sol, cinco paradas.",
            "Sal a la Puerta del Sol, ve al extremo este de la plaza y baja hacia el sur por la calle de Espoz y Mina. El número 7, con la fachada roja y las letras doradas O'CONNELL ST., está a menos de un minuto.",
          ],
          note: "Si luego vuelves a casa en Metro, comprueba ese día el último tren de tu línea.",
        },
        {
          title: "La noche del jueves (hora de Madrid)",
          list: [
            "18:00 — abrimos",
            "20:45 — salto inicial, en directo en nuestras pantallas",
            "Hacia las 22:45 — bocina final, según interrupciones y prórrogas",
            "Después del partido — línea 2 de Goya a Sol",
            "03:00 — cerramos",
          ],
        },
        {
          title: "Un mismo pub para las dos aficiones",
          paras: [
            "Madridistas y valencianistas salen del mismo pabellón y pueden acabar en el mismo bar. O'Connell St es un pub irlandés independiente, no un bar de un solo equipo: camisetas blancas y naranjas comparten sala, y la charla de después se hace en español, en inglés o en lo que hable el grupo.",
            "¿Lo has visto con nosotros? Quédate después de la bocina: el jueves abrimos hasta las 03:00, sin prisas.",
          ],
        },
        {
          title: "Quedar con los amigos después del partido",
          paras: [
            "Una dirección que conoce todo el mundo: O'Connell St, Espoz y Mina 7, junto a la Puerta del Sol. Práctico si medio grupo ha ido al pabellón y la otra mitad lo ha visto en el centro.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", label: "Duelo español en la Euroliga: Real Madrid–Valencia" },
        { href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol", label: "¿Sin entrada? Real Madrid–Valencia Basket y la Copa en Sol" },
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Afición del Valencia Basket: jueves 17 dic en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon", label: "Antes del partido: quedada en Sol y línea 2 al Movistar Arena" },
        { href: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", label: "¿De visita en Madrid el jueves? Real Madrid–Valencia y la noche de deporte en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", label: "En tren desde Valencia: de la estación a Sol y al punto de encuentro" },
        { href: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", label: "Hoy: Real Madrid–Valencia, plan de última hora en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", label: "¿Te quedas a dormir en Madrid tras el Real Madrid–Valencia? El resto del jueves en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-valencia-basket-after-game-arena-to-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro después del Real Madrid–Valencia Basket en un jueves de Euroliga",
    },
  },
};
