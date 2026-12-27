import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Seventh article for Real Madrid v Dubai Basketball (T-8): after the game near Sol (Tue 29 Dec 2026).
 * Verified via EuroLeague live API E2026_195 (re-checked 21 Dec 2026) and Radar 21 Dec 2026:
 *   Tue 29 Dec 2026, 21:00 Madrid (20:00 UTC), Movistar Arena, EuroLeague Round 20.
 * Tuesday opening hours at O'Connell St: 18:00-03:00 (lib/venue.ts HOURS).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 21 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_DUBAI_AFTER_THE_GAME: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-dubai-after-the-game-sol",
    es: "/es/noticias/real-madrid-dubai-despues-del-partido-sol",
  },
  published: "2026-12-21T10:25:00+01:00",
  startDate: "2026-12-29T21:00:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Dubai Basketball (EuroLeague Round 20)",
  homeTeam: "Real Madrid",
  awayTeam: "Dubai Basketball",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "After Real Madrid v Dubai Basketball: late drinks near Sol, Tue 29 Dec",
      description:
        "Where to go after Real Madrid v Dubai Basketball (Tue 29 Dec 2026, 21:00 at Movistar Arena): Metro line 2 Goya to Sol and O'Connell St at Espoz y Mina 7, less than a minute from Sol, open until 03:00.",
      eyebrow: "EuroLeague · Round 20 · Tuesday 29 December 2026 · 21:00 Madrid",
      h1: "After Real Madrid v Dubai Basketball: continuing the night near Puerta del Sol",
      lead:
        "With tip-off at 21:00 on Tuesday 29 December at Movistar Arena, Real Madrid v Dubai Basketball wraps up around 23:00 — right in the middle of Christmas week in Madrid. Four direct stops on Metro line 2 from Goya bring you straight to Puerta del Sol, where O'Connell St at Espoz y Mina 7 (less than a minute from Sol) stays open until 03:00 as a fans' meeting point for both visiting Dubai supporters and local basketball fans.",
      screeningName: "Real Madrid v Dubai Basketball live on screen and post-game meeting point at O'Connell St",
      sections: [
        {
          title: "Post-game timeline on Tuesday 29 December",
          list: [
            "21:00 — tip-off at Movistar Arena (and live on our screens near Sol)",
            "~23:00 — final buzzer at Movistar Arena",
            "Goya → Sol on Metro line 2 (towards Cuatro Caminos): 4 direct stops, no changes",
            "Less than a minute on foot from Sol to Espoz y Mina 7",
            "03:00 — Tuesday closing time at O'Connell St",
          ],
          note: "Fixture verified in the EuroLeague Round 20 schedule (game E2026/195: Tuesday 29 December 2026, 21:00 Madrid / 20:00 UTC, Movistar Arena).",
        },
        {
          title: "Why head back to Sol after the buzzer",
          paras: [
            "Most hotels and apartments for fans visiting Madrid between Christmas and New Year sit around Sol, Gran Vía, Las Letras and Ópera. Coming back from Goya to Sol on line 2 puts your group right in the centre before the night winds down.",
            "Whether you want to talk over the game with travelling Dubai Basketball supporters or meet friends who watched the game in town, Espoz y Mina 7 is an easy landmark less than a minute from Puerta del Sol.",
          ],
        },
        {
          title: "Watching near Sol without an arena ticket",
          paras: [
            "Not going to Movistar Arena? O'Connell St opens at 18:00 on Tuesday and shows Real Madrid v Dubai Basketball live on our screens from 21:00, so friends with and without tickets can meet up in the same place after the final buzzer.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More on Real Madrid v Dubai Basketball",
      links: [
        { href: "/news/real-madrid-laguna-tenerife-after-game-arena-to-sol", label: "After Real Madrid v Laguna Tenerife: from Movistar Arena to Sol" },
        { href: "/news/real-madrid-dubai-visiting-fans-sol-guide", label: "Visiting Dubai Basketball fans in Madrid: central meeting point near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-sol-hotels-evening-plan", label: "Evening plan from hotels near Sol (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-watch-without-ticket-sol", label: "Watch live near Sol without an arena ticket (Tue 29 Dec, 21:00)" },
        { href: "/news/real-madrid-dubai-pre-game-arrival-times-sol", label: "Pre-game plan & what time to arrive (Tue 29 Dec)" },
        { href: "/news/real-madrid-dubai-arena-to-sol-metro", label: "Movistar Arena to Sol by Metro line 2" },
        { href: "/news/real-madrid-dubai-basketball-fans-meeting-point-sol", label: "Fans' meeting point near Sol" },
        { href: "/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol", label: "Plan ahead for Tuesday 29 December" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-dubai-despues-del-partido-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, open until 03:00 after Real Madrid v Dubai Basketball",
    },
    es: {
      title: "Después del Real Madrid–Dubai Basketball: dónde seguir junto a Sol, mar 29 dic",
      description:
        "Plan tras el Real Madrid–Dubai Basketball (mar 29 dic 2026, 21:00 en Movistar Arena): Metro línea 2 de Goya a Sol y O'Connell St en Espoz y Mina 7, a menos de un minuto de Sol, abierto hasta las 03:00.",
      eyebrow: "Euroliga · Jornada 20 · Martes 29 de diciembre de 2026 · 21:00 Madrid",
      h1: "Después del Real Madrid–Dubai Basketball: continuar la noche junto a la Puerta del Sol",
      lead:
        "Con salto inicial a las 21:00 el martes 29 de diciembre en el Movistar Arena, el Real Madrid–Dubai Basketball termina en torno a las 23:00, en plena semana de Navidad en Madrid. Cuatro paradas directas en la línea 2 de Metro desde Goya te dejan en la Puerta del Sol, donde O'Connell St (Espoz y Mina 7, a menos de un minuto de Sol) sigue abierto hasta las 03:00 como punto de encuentro para aficionados visitantes y locales.",
      screeningName: "Real Madrid–Dubai Basketball en directo en pantalla y punto de encuentro postpartido en O'Connell St",
      sections: [
        {
          title: "Horarios tras el partido del martes 29 de diciembre",
          list: [
            "21:00 — salto inicial en el Movistar Arena (y en directo en nuestras pantallas junto a Sol)",
            "~23:00 — bocina final en el Movistar Arena",
            "Goya → Sol en Metro línea 2 (dirección Cuatro Caminos): 4 paradas directas sin transbordo",
            "Menos de un minuto a pie desde Sol hasta Espoz y Mina 7",
            "03:00 — cierre de los martes en O'Connell St",
          ],
          note: "Partido comprobado en el calendario de la Euroliga (jornada 20, partido E2026/195: martes 29 de diciembre de 2026, 21:00 hora de Madrid / 20:00 UTC, Movistar Arena).",
        },
        {
          title: "Por qué volver a Sol tras la bocina final",
          paras: [
            "Gran parte de los hoteles y alojamientos de quienes visitan Madrid entre Navidad y Nochevieja están alrededor de Sol, Gran Vía, Las Letras y Ópera. Bajar de Goya a Sol en la línea 2 deja a todo el grupo en el centro para comentar el partido sin rodeos.",
            "Tanto si vienes del pabellón como si te reúnes con amigos que se quedaron por el centro, Espoz y Mina 7 es una referencia directa a menos de un minuto de la Puerta del Sol.",
          ],
        },
        {
          title: "Ver el partido junto a Sol sin entrada",
          paras: [
            "¿No vas al Movistar Arena? O'Connell St abre a las 18:00 los martes y emite el Real Madrid–Dubai Basketball en directo desde las 21:00, para que quienes tienen entrada y quienes lo ven en pantalla coincidan después en el mismo punto de encuentro.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre el Real Madrid–Dubai Basketball",
      links: [
        { href: "/es/noticias/real-madrid-laguna-tenerife-despues-partido-sol", label: "Después del Real Madrid–Laguna Tenerife: del Movistar Arena a Sol" },
        { href: "/es/noticias/real-madrid-dubai-aficionados-visitantes-sol", label: "Aficionados visitantes de Dubai Basketball en Madrid: punto de encuentro en Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-plan-noche-centro-sol", label: "Plan de noche desde hoteles junto a Sol (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-ver-sin-entrada-sol", label: "Ver el partido en directo junto a Sol sin entrada (mar 29 dic, 21:00)" },
        { href: "/es/noticias/real-madrid-dubai-previa-hora-llegada-sol", label: "Previa y a qué hora llegar (mar 29 dic)" },
        { href: "/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro", label: "De Movistar Arena a Sol en Metro línea 2" },
        { href: "/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol", label: "Punto de encuentro junto a Sol" },
        { href: "/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol", label: "Organiza el martes 29 de diciembre" },
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-dubai-after-the-game-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol, abierto hasta las 03:00 tras el Real Madrid–Dubai Basketball",
    },
  },
};
