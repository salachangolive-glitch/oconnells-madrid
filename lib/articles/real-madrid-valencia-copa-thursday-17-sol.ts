import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Second angle for Real Madrid v Valencia Basket, EuroLeague (T-6): no ticket for the Movistar Arena —
 * watch near Sol on a Thursday with two Real Madrid games: EuroLeague 20:45 + Copa del Rey 21:00.
 * Thu 17 Dec 2026, 20:45 Europe/Madrid, Movistar Arena (Radar /workspace/radar/eventos-madrid-2026-12-10.md,
 * EuroLeague feed E2026_174; lib/fixtures 2026-12-17-realmadrid-valencia-basket, realmadrid.com).
 * Copa del Rey round of 32: Real Ávila v Real Madrid, Thu 17 Dec 21:00, Estadio Adolfo Suárez (Ávila) —
 * already in the What's On agenda (lib/fixtures 2026-12-17-avila-real-madrid; rfef.es + realmadrid.com, read 9 Dec).
 * Round number of the EuroLeague game omitted (repo fixture note and Radar differ). Thursday hours 18:00–03:00
 * (lib/venue.ts HOURS.monThu). Thursday €1 shots (FACTS.thursdayShots). Channel not named.
 * No reservations wording. O'Connell St only. Existing ES-only Valencia fans article: aficion-valencia-basket-jueves-movistar-sol.
 * Published 11 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_VALENCIA_COPA_THURSDAY: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-valencia-basket-copa-thursday-17-sol",
    es: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol",
  },
  published: "2026-12-11T10:30:00+01:00",
  startDate: "2026-12-17T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Valencia Basket (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Valencia Basket",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "No ticket? Real Madrid v Valencia Basket and the Copa, Thursday 17 Dec near Sol",
      description:
        "Thursday 17 December 2026: Real Madrid v Valencia Basket (EuroLeague, 20:45, Movistar Arena) and Real Ávila v Real Madrid (Copa del Rey, 21:00). Both live on our screens at O'Connell St, less than a minute from Sol. Thursday €1 shots.",
      eyebrow: "EuroLeague 20:45 · Copa del Rey 21:00 · Thursday 17 December 2026 · Madrid time",
      h1: "No ticket for the Movistar Arena? A Thursday with two Real Madrid games, near Sol",
      lead:
        "Thursday 17 December is a double night for Real Madrid: the basketball team hosts Valencia Basket in the EuroLeague at the Movistar Arena at 20:45, and fifteen minutes later the football team plays Real Ávila away in the Copa del Rey at 21:00. No ticket for the arena — or you simply want both games in one place? O'Connell St at Espoz y Mina 7, less than a minute from Sol, has them live on our screens. Open from 18:00, and Thursday means Thursday €1 shots.",
      screeningName: "Real Madrid v Valencia Basket live on screen at O'Connell St",
      sections: [
        {
          title: "Thursday 17 December, Madrid time",
          list: [
            "18:00 — we open",
            "20:45 — Real Madrid v Valencia Basket, EuroLeague, Movistar Arena (Madrid)",
            "21:00 — Real Ávila v Real Madrid, Copa del Rey round of 32, Estadio Adolfo Suárez (Ávila)",
            "03:00 — we close",
          ],
          note: "EuroLeague time from the EuroLeague game feed and realmadrid.com; Copa del Rey time from rfef.es and realmadrid.com. Times can move — check again on the day.",
        },
        {
          title: "Basketball and football, side by side",
          paras: [
            "The two games overlap almost completely: tip-off at 20:45, kick-off at 21:00. With several screens in the bar you do not have to choose — tell us at the bar which game you came for and ask which screen has it.",
            "A basketball game runs about two hours with stoppages; a Copa tie can go to extra time. Either way, on Thursday we are open until 03:00, so nobody has to leave at the final buzzer.",
          ],
        },
        {
          title: "Without a ticket for the Movistar Arena",
          paras: [
            "Big EuroLeague nights at the Movistar Arena are popular. If you could not get in, watching in the centre is the next thing to being there: a room following the game, and the Copa on another screen for when the basketball pauses.",
            "Going to the arena after all? Espoz y Mina 7 works as a meeting point before you set off and for the post-game talk afterwards.",
          ],
        },
        {
          title: "Valencia fans welcome",
          paras: [
            "Valencia Basket supporters in Madrid for the game are welcome too: O'Connell St is an independent Irish pub, not a one-team bar, and both sets of fans share the room.",
          ],
        },
        {
          title: "Thursday at O'Connell St",
          paras: [
            "Thursday is also student night here, with Thursday €1 shots — our fixed Thursday offer.",
            "From Puerta del Sol, Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Valencia Basket fans: Thursday 17 December near Sol (Español)" },
        { href: "/thursday-1-euro-shots", label: "Thursday student night: Thursday €1 shots" },
        { href: "/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", label: "A Spanish derby in the EuroLeague: Real Madrid v Valencia" },
        { href: "/news/real-madrid-valencia-basket-after-game-arena-to-sol", label: "After the game: from the Movistar Arena back to Sol" },
        { href: "/news/real-madrid-valencia-basket-before-game-sol-to-arena", label: "Before the game: meet at Sol, then line 2 to the Movistar Arena" },
        { href: "/news/real-madrid-valencia-basket-visitors-thursday-night-sol", label: "Visiting Madrid on Thursday? Real Madrid v Valencia and the sports night near Sol" },
        { href: "/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", label: "By train from Valencia: from the station to Sol and the meeting point" },
        { href: "/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", label: "Tonight: Real Madrid v Valencia, a last-minute plan near Sol" },
        { href: "/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", label: "Staying the night in Madrid after Real Madrid v Valencia? The rest of Thursday near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch sport in Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a Thursday night of basketball and football",
    },
    es: {
      title: "¿Sin entrada? Real Madrid–Valencia Basket y la Copa, jueves 17 dic en Sol",
      description:
        "Jueves 17 de diciembre de 2026: Real Madrid–Valencia Basket (Euroliga, 20:45, Movistar Arena) y Real Ávila–Real Madrid (Copa del Rey, 21:00). Los dos en directo en nuestras pantallas en O'Connell St, a menos de un minuto de Sol. Chupitos a 1 € los jueves.",
      eyebrow: "Euroliga 20:45 · Copa del Rey 21:00 · jueves 17 de diciembre de 2026 · hora de Madrid",
      h1: "¿Sin entrada para el Movistar Arena? Un jueves con dos partidos del Real Madrid, junto a Sol",
      lead:
        "El jueves 17 de diciembre es noche doble para el Real Madrid: el equipo de baloncesto recibe al Valencia Basket en la Euroliga en el Movistar Arena a las 20:45, y un cuarto de hora después el de fútbol juega en Ávila contra el Real Ávila en la Copa del Rey, a las 21:00. ¿No tienes entrada para el pabellón, o simplemente quieres los dos partidos en el mismo sitio? En O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, van en directo en nuestras pantallas. Abrimos a las 18:00 y el jueves hay chupitos a 1 €.",
      screeningName: "Real Madrid–Valencia Basket en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Jueves 17 de diciembre, hora de Madrid",
          list: [
            "18:00 — abrimos",
            "20:45 — Real Madrid–Valencia Basket, Euroliga, Movistar Arena (Madrid)",
            "21:00 — Real Ávila–Real Madrid, dieciseisavos de la Copa del Rey, Estadio Adolfo Suárez (Ávila)",
            "03:00 — cerramos",
          ],
          note: "Hora de la Euroliga según el feed de partidos de la EuroLeague y realmadrid.com; hora de la Copa según rfef.es y realmadrid.com. Los horarios pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Baloncesto y fútbol, a la vez",
          paras: [
            "Los dos partidos se solapan casi por completo: salto inicial a las 20:45 y saque a las 21:00. Con varias pantallas en el bar no hace falta elegir: dinos en la barra a qué partido vienes y pregunta en qué pantalla está.",
            "Un partido de baloncesto dura unas dos horas con las interrupciones; una eliminatoria de Copa puede ir a la prórroga. En cualquier caso, el jueves abrimos hasta las 03:00, así que nadie tiene que irse con la bocina final.",
          ],
        },
        {
          title: "Sin entrada para el Movistar Arena",
          paras: [
            "Las grandes noches de Euroliga en el Movistar Arena tienen mucha demanda. Si no has conseguido entrar, verlo en el centro es lo más parecido a estar allí: una sala pendiente del partido, y la Copa en otra pantalla para cuando el baloncesto se para.",
            "¿Al final vas al pabellón? Espoz y Mina 7 sirve de punto de encuentro antes de salir y para comentar el partido a la vuelta.",
          ],
        },
        {
          title: "Afición del Valencia, bienvenida",
          paras: [
            "La afición del Valencia Basket que venga a Madrid para el partido también es bienvenida: O'Connell St es un pub irlandés independiente, no un bar de un solo equipo, y las dos aficiones comparten sala.",
          ],
        },
        {
          title: "El jueves en O'Connell St",
          paras: [
            "El jueves es además nuestra noche universitaria, con chupitos a 1 €: nuestra oferta fija de los jueves.",
            "Desde la Puerta del Sol, la calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/aficion-valencia-basket-jueves-movistar-sol", label: "Afición del Valencia Basket: jueves 17 de diciembre en Sol" },
        { href: "/es/thursday-1-euro-shots", label: "Noche universitaria: chupitos a 1 € los jueves" },
        { href: "/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", label: "Duelo español en la Euroliga: Real Madrid–Valencia" },
        { href: "/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol", label: "Después del partido: del Movistar Arena a Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon", label: "Antes del partido: quedada en Sol y línea 2 al Movistar Arena" },
        { href: "/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", label: "¿De visita en Madrid el jueves? Real Madrid–Valencia y la noche de deporte en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", label: "En tren desde Valencia: de la estación a Sol y al punto de encuentro" },
        { href: "/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", label: "Hoy: Real Madrid–Valencia, plan de última hora en Sol" },
        { href: "/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", label: "¿Te quedas a dormir en Madrid tras el Real Madrid–Valencia? El resto del jueves en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver deporte en Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-valencia-basket-copa-thursday-17-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en una noche de jueves de baloncesto y fútbol",
    },
  },
};
