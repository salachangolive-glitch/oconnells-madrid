import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fifth angle for Paris Basketball v Real Madrid (EuroLeague round 16), match day:
 * a first EuroLeague night for newcomers, visitors and students on Thursday student night.
 * Thu 10 Dec 2026, 20:45 Europe/Madrid (19:45Z), Adidas Arena, Paris (away game).
 * Verified by Radar /workspace/radar/eventos-madrid-2026-12-10.md (feed EuroLeague E2026_154).
 * Thursday hours 18:00–03:00 (lib/venue.ts HOURS.monThu). Thursday €1 shots = fixed OC promo
 * (/thursday-1-euro-shots). Rules: 4×10 min quarters, 5-min overtime, 24-second shot clock.
 * No channel named, no other prices, no reservations wording, no other bars.
 * Published 10 Dec 2026 10:00 pass (day of event), routine «OC eventos importantes con antelación».
 */
export const PARIS_RM_FIRST_TIMERS: MatchArticleData = {
  paths: {
    en: "/news/paris-real-madrid-tonight-first-euroleague-night-sol",
    es: "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol",
  },
  published: "2026-12-10T10:30:00+01:00",
  startDate: "2026-12-10T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Paris Basketball v Real Madrid (EuroLeague)",
  homeTeam: "Paris Basketball",
  awayTeam: "Real Madrid",
  venue: "Adidas Arena",
  venueLocality: "Paris",
  copy: {
    en: {
      title: "Paris v Real Madrid tonight, 20:45: your first EuroLeague night near Sol",
      description:
        "Paris Basketball v Real Madrid tonight, Thursday 10 December 2026, 20:45 Madrid. New to EuroLeague? Watch it live at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Thursday €1 shots.",
      eyebrow: "EuroLeague · tonight, Thursday 10 December 2026 · tip-off 20:45 Madrid · new to basketball?",
      h1: "Paris v Real Madrid tonight: a first EuroLeague night, less than a minute from Sol",
      lead:
        "Never watched a EuroLeague game? Tonight is an easy place to start. Paris Basketball v Real Madrid tips off at 20:45 Madrid time on Thursday 10 December, live on our screens at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Thursday is also student night here, with Thursday €1 shots — a fans' meeting point for visitors, students and anyone new in Madrid.",
      screeningName: "Paris Basketball v Real Madrid live on screen at O'Connell St",
      sections: [
        {
          title: "Tonight in brief",
          list: [
            "Paris Basketball v Real Madrid, EuroLeague regular season, round 16",
            "Tip-off 20:45 Madrid time (Adidas Arena, Paris — an away game for Real Madrid)",
            "We open at 18:00 and stay open until 03:00",
            "Thursday €1 shots — our fixed Thursday offer",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Date and tip-off as published by the EuroLeague (game 154, hour confirmed). Times can move — check again before you leave.",
        },
        {
          title: "Basketball in two minutes",
          paras: [
            "A game has four quarters of 10 minutes of playing time, with a break at half-time. The clock stops for fouls, time-outs and whenever the ball goes out, so on the wall clock a game lasts a lot longer than 40 minutes. If the score is level after the fourth quarter, five-minute overtimes follow until there is a winner.",
            "Each attack has 24 seconds to take a shot. A basket is worth two points, three from behind the arc, and each free throw is worth one. That is why the last two minutes can take a while — and can turn the whole game around.",
          ],
        },
        {
          title: "Who is playing",
          paras: [
            "Real Madrid, the city's EuroLeague club, play away tonight against Paris Basketball in Paris. You do not need to support anyone to enjoy it: ask the people next to you at the bar what is going on — basketball fans tend to like explaining the game.",
          ],
        },
        {
          title: "Coming with classmates or new friends",
          paras: [
            "Meeting people from your course or your flat? \"O'Connell St, Espoz y Mina 7, just off Sol\" is easy to share. From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south — number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "Arriving a little before 20:45 gives you time to settle in and order before tip-off.",
          ],
        },
        {
          title: "After the final buzzer",
          paras: [
            "On Thursday we stay open until 03:00, so the night does not have to end with the game. If you are taking the Metro home, check the last train for your line from Sol.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/thursday-1-euro-shots", label: "Thursday student night: Thursday €1 shots" },
        { href: "/news/paris-real-madrid-basketball-thursday-night-sol", label: "Paris v Real Madrid: the game guide" },
        { href: "/news/paris-real-madrid-thursday-evening-plan-sol", label: "Thursday evening plan: 18:00 to 20:45" },
        { href: "/news/paris-real-madrid-madridistas-meeting-point-sol", label: "Real Madrid fans: meeting point for the away game" },
        { href: "/news/paris-real-madrid-after-the-game-thursday-night-sol", label: "After the game: Thursday night near Sol until 03:00" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a Thursday EuroLeague night",
    },
    es: {
      title: "Paris–Real Madrid esta noche, 20:45: tu primera noche de Euroliga en Sol",
      description:
        "Paris Basketball–Real Madrid esta noche, jueves 10 de diciembre de 2026, 20:45. ¿Nuevo en la Euroliga? En directo en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Chupitos a 1 € los jueves.",
      eyebrow: "Euroliga · esta noche, jueves 10 de diciembre de 2026 · salto inicial 20:45 Madrid · ¿nuevo en el baloncesto?",
      h1: "Paris–Real Madrid esta noche: tu primera noche de Euroliga, a menos de un minuto de Sol",
      lead:
        "¿Nunca has visto un partido de Euroliga? Esta noche es un buen momento para empezar. El Paris Basketball–Real Madrid arranca a las 20:45 hora de Madrid el jueves 10 de diciembre, en directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. El jueves es además nuestra noche universitaria, con chupitos a 1 €: un punto de encuentro para visitantes, estudiantes y recién llegados a Madrid.",
      screeningName: "Paris Basketball–Real Madrid en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Esta noche, en resumen",
          list: [
            "Paris Basketball–Real Madrid, Euroliga, fase regular, jornada 16",
            "Salto inicial a las 20:45 hora de Madrid (Adidas Arena, París; el Real Madrid juega fuera)",
            "Abrimos a las 18:00 y cerramos a las 03:00",
            "Chupitos a 1 € los jueves: nuestra oferta fija de los jueves",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Fecha y hora según la Euroliga (partido 154, hora confirmada). Los horarios pueden cambiar: compruébalo antes de salir.",
        },
        {
          title: "El baloncesto en dos minutos",
          paras: [
            "Un partido tiene cuatro cuartos de 10 minutos de juego, con descanso a la mitad. El reloj se para con las faltas, los tiempos muertos y cada vez que el balón sale, así que en el reloj de pared el partido dura bastante más de 40 minutos. Si hay empate al final del cuarto periodo, se juegan prórrogas de cinco minutos hasta que haya ganador.",
            "Cada ataque tiene 24 segundos para tirar. Una canasta vale dos puntos, tres desde detrás de la línea, y cada tiro libre vale uno. Por eso los dos últimos minutos se hacen largos y pueden darle la vuelta a todo.",
          ],
        },
        {
          title: "Quién juega",
          paras: [
            "El Real Madrid, el equipo de Euroliga de la ciudad, juega esta noche fuera de casa contra el Paris Basketball, en París. No hace falta ser de ningún equipo para disfrutarlo: pregunta a quien tengas al lado en la barra qué está pasando, que a los aficionados al baloncesto les suele gustar explicarlo.",
          ],
        },
        {
          title: "Si vienes con compañeros de clase o amigos nuevos",
          paras: [
            "¿Has quedado con gente de clase o del piso? «O'Connell St, Espoz y Mina 7, al lado de Sol» es fácil de compartir. Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "Llegar un poco antes de las 20:45 te da tiempo a acomodarte y pedir antes del salto inicial.",
          ],
        },
        {
          title: "Después de la bocina final",
          paras: [
            "Los jueves seguimos abiertos hasta las 03:00, así que la noche no tiene por qué acabar con el partido. Si vuelves a casa en metro, mira a qué hora pasa el último de tu línea en Sol.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/thursday-1-euro-shots", label: "Noche universitaria: chupitos a 1 € los jueves" },
        { href: "/es/noticias/paris-real-madrid-baloncesto-jueves-sol", label: "Paris–Real Madrid: la guía del partido" },
        { href: "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol", label: "Plan de tarde del jueves: de 18:00 a 20:45" },
        { href: "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol", label: "Madridistas: punto de encuentro para el partido a domicilio" },
        { href: "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol", label: "Después del partido: el jueves en Sol hasta las 03:00" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/paris-real-madrid-tonight-first-euroleague-night-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en una noche de Euroliga de jueves",
    },
  },
};
