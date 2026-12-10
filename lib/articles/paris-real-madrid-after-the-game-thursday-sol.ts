import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth angle for Paris Basketball v Real Madrid (EuroLeague round 16): after the
 * final buzzer — the rest of Thursday night near Sol, and what comes next on the agenda.
 * Thu 10 Dec 2026, 20:45 Europe/Madrid (19:45Z), Adidas Arena, Paris (away game).
 * Verified by Radar 2026-12-08 (eventos-madrid-2026-12-08.md): EuroLeague feed E2026 game 154,
 * confirmed hour. Thursday hours 18:00–03:00, Friday/Saturday 16:00–03:30 (lib/venue.ts HOURS).
 * Next fixtures only as already listed on /whats-on (Leinster v Sale Sat 12 Dec 18:30,
 * epcrugby 293332; Real Madrid v Bayern Tue 15 Dec 20:45). No end time promised, no channel
 * named, no walking minutes, no Metro timetable quoted.
 * Published 9 Dec 2026 17:00 (T-1), routine «OC eventos importantes con antelación».
 */
export const PARIS_RM_AFTER_GAME: MatchArticleData = {
  paths: {
    en: "/news/paris-real-madrid-after-the-game-thursday-night-sol",
    es: "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol",
  },
  published: "2026-12-09T17:30:00+01:00",
  startDate: "2026-12-10T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Paris Basketball v Real Madrid (EuroLeague)",
  homeTeam: "Paris Basketball",
  awayTeam: "Real Madrid",
  venue: "Adidas Arena",
  venueLocality: "Paris",
  copy: {
    en: {
      title: "After Paris v Real Madrid: Thursday night near Sol until 03:00",
      description:
        "Paris Basketball v Real Madrid, Thursday 10 December 2026, 20:45 Madrid. After the final buzzer, O'Connell St at Espoz y Mina 7, less than a minute from Sol, stays open until 03:00.",
      eyebrow: "EuroLeague · Thursday 10 December 2026 · after the game · tip-off 20:45 Madrid",
      h1: "After Paris v Real Madrid: the rest of Thursday night, less than a minute from Sol",
      lead:
        "Paris Basketball v Real Madrid tips off at 20:45 Madrid time on Thursday 10 December. The game does not have to be the end of the night: O'Connell St, Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point in the centre with the game live on our screens, and on Thursdays we stay open until 03:00.",
      screeningName: "Paris Basketball v Real Madrid live on screen at O'Connell St",
      sections: [
        {
          title: "Key facts",
          list: [
            "Paris Basketball v Real Madrid, EuroLeague regular season, round 16",
            "Thursday 10 December 2026, tip-off 20:45 Madrid time (Adidas Arena, Paris — an away game for Real Madrid)",
            "Live on our screens at O'Connell St, Espoz y Mina 7 — we open at 18:00",
            "Thursday closing time: 03:00",
          ],
          note: "Date and tip-off as published by the EuroLeague (game 154, hour confirmed). Times can move — check again on the day.",
        },
        {
          title: "When the final buzzer goes",
          paras: [
            "A EuroLeague game is four 10-minute quarters, but with time-outs, breaks and half-time the real clock runs a lot longer, and overtime is always possible. So there is no fixed finishing time to plan around — just stay for the ending.",
            "Whatever the result, there is no rush to leave: on Thursday nights O'Connell St stays open until 03:00, so you can go over the key plays, the result and what it means for the rest of the season without watching the clock.",
          ],
        },
        {
          title: "Meeting up after the game",
          paras: [
            "Could not make tip-off? Friends finishing work late or coming from another plan can still meet you after the game: \"O'Connell St, Espoz y Mina 7, just off Sol\" is easy to find in the centre.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of Puerta del Sol heading south — number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
        {
          title: "Getting home from Sol",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) is right at Puerta del Sol, which makes the centre an easy place to end a weeknight. If you plan to take the Metro or Cercanías home, check the last train times for your line before the night gets late.",
          ],
        },
        {
          title: "Next on our screens",
          paras: [
            "Friday we open at 16:00. On Saturday 12 December we open at 16:00, with Leinster v Sale Sharks in the Champions Cup at 18:30 alongside the Premier League. And Real Madrid are back in the EuroLeague on Tuesday 15 December at 20:45 against Bayern München. Full times are on What's On.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/paris-real-madrid-basketball-thursday-night-sol", label: "Paris v Real Madrid: the game guide" },
        { href: "/news/paris-real-madrid-thursday-evening-plan-sol", label: "Thursday evening plan: 18:00 to 20:45" },
        { href: "/news/paris-real-madrid-madridistas-meeting-point-sol", label: "Real Madrid fans: meeting point for the away game" },
        { href: "/news/saturday-12-december-rugby-premier-league-sol", label: "Saturday 12 December hour by hour: rugby and Premier League" },
        { href: "/news/paris-real-madrid-tonight-first-euroleague-night-sol", label: "Tonight: a first EuroLeague night near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, open late on Thursday after Paris v Real Madrid",
    },
    es: {
      title: "Tras el Paris–Real Madrid: el jueves en Sol hasta las 03:00",
      description:
        "Paris Basketball–Real Madrid, jueves 10 de diciembre de 2026, 20:45. Tras la bocina final, O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, sigue abierto hasta las 03:00.",
      eyebrow: "Euroliga · jueves 10 de diciembre de 2026 · después del partido · salto inicial 20:45 Madrid",
      h1: "Después del Paris–Real Madrid: el resto del jueves por la noche, a menos de un minuto de Sol",
      lead:
        "El Paris Basketball–Real Madrid empieza a las 20:45 hora de Madrid el jueves 10 de diciembre. El partido no tiene por qué ser el final de la noche: O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es un punto de encuentro en el centro con el partido en directo en nuestras pantallas, y los jueves seguimos abiertos hasta las 03:00.",
      screeningName: "Paris Basketball–Real Madrid en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Lo esencial",
          list: [
            "Paris Basketball–Real Madrid, Euroliga, fase regular, jornada 16",
            "Jueves 10 de diciembre de 2026, salto inicial 20:45 hora de Madrid (Adidas Arena, París: partido a domicilio del Real Madrid)",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7; abrimos a las 18:00",
            "Cierre del jueves: 03:00",
          ],
          note: "Fecha y hora según la Euroliga (partido 154, hora confirmada). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "Cuando suena la bocina final",
          paras: [
            "Un partido de Euroliga son cuatro cuartos de 10 minutos, pero con tiempos muertos, pausas y descanso el reloj real se alarga bastante, y siempre puede haber prórroga. No hay una hora de final fija con la que contar: quédate hasta el último segundo.",
            "Gane o pierda el Madrid, no hay prisa por irse: los jueves O'Connell St sigue abierto hasta las 03:00, así que hay tiempo para repasar las jugadas clave, el resultado y lo que supone para el resto de la temporada sin mirar el reloj.",
          ],
        },
        {
          title: "Quedar después del partido",
          paras: [
            "¿No llegas al salto inicial? Los amigos que salen tarde de trabajar o vienen de otro plan pueden unirse al terminar: «O'Connell St, Espoz y Mina 7, al lado de Sol» es fácil de encontrar en el centro.",
            "Desde la Puerta del Sol, la Calle de Espoz y Mina sale del extremo este de la Puerta del Sol hacia el sur: el número 7 tiene fachada roja con el rótulo dorado O'CONNELL ST.",
          ],
        },
        {
          title: "Volver a casa desde Sol",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) está en la misma Puerta del Sol, así que el centro es un buen sitio para terminar una noche entre semana. Si vas a volver en Metro o Cercanías, consulta el horario del último tren de tu línea antes de que se haga tarde.",
          ],
        },
        {
          title: "Lo próximo en nuestras pantallas",
          paras: [
            "El viernes abrimos a las 16:00. El sábado 12 de diciembre abrimos a las 16:00, con el Leinster–Sale Sharks de Champions Cup de rugby a las 18:30 junto a la Premier League. Y el Real Madrid vuelve a la Euroliga el martes 15 de diciembre a las 20:45 contra el Bayern de Múnich. Todos los horarios, en la Agenda.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/paris-real-madrid-baloncesto-jueves-sol", label: "Paris–Real Madrid: la guía del partido" },
        { href: "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol", label: "Plan de tarde del jueves: de 18:00 a 20:45" },
        { href: "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol", label: "Madridistas: punto de encuentro para el partido a domicilio" },
        { href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol", label: "El sábado 12 de diciembre hora a hora: rugby y Premier" },
        { href: "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol", label: "Esta noche: tu primera Euroliga en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/paris-real-madrid-after-the-game-thursday-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a Sol, abierto el jueves por la noche después del Paris–Real Madrid",
    },
  },
};
