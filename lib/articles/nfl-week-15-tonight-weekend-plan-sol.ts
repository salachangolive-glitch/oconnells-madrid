import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fifth article for NFL Week 15 (19 Dec 10:00, T-0/T-1): tonight & tomorrow —
 * last-minute Saturday 19 Dec and Sunday 20 Dec game-day guide near Puerta del Sol.
 * Kick-offs verified on nfl.com (REG15):
 *   Sat 19 Dec 23:00 Seahawks at Eagles (5:00 PM ET)
 *   Sun 20 Dec 02:20 Bears at Bills (8:20 PM ET — Sat night hours 16:00–03:30)
 *   Sun 20 Dec 19:00 eight games (1:00 PM ET): Bengals at Panthers, Dolphins at Packers,
 *     Jaguars at Texans, Browns at Giants, Ravens at Steelers, Saints at Buccaneers,
 *     Colts at Titans, Falcons at Commanders
 *   Sun 20 Dec 22:05 Jets at Cardinals; 22:25 Cowboys at Rams & Broncos at Raiders (Sun 16:00–03:00)
 * NOT listed (<60 min before 03:00 close): SNF Lions at Vikings Mon 21 02:20; MNF Patriots at Chiefs Tue 22 02:15.
 * JSON-LD: one Event for Seattle Seahawks at Philadelphia Eagles (Lincoln Financial Field, Philadelphia).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 19 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK15_TONIGHT_WEEKEND: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-15-tonight-weekend-plan-sol",
    es: "/es/noticias/nfl-semana-15-hoy-y-manana-sol",
  },
  published: "2026-12-19T10:25:00+01:00",
  startDate: "2026-12-19T23:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 15: Seattle Seahawks at Philadelphia Eagles",
  homeTeam: "Philadelphia Eagles",
  awayTeam: "Seattle Seahawks",
  venue: "Lincoln Financial Field",
  venueLocality: "Philadelphia",
  copy: {
    en: {
      title: "NFL Week 15 tonight & tomorrow near Sol: Sat 19 & Sun 20 Dec",
      description:
        "Game day in Madrid: tonight Sat 19 Dec Seahawks at Eagles (23:00) and Bears at Bills (02:20), plus Sunday 20 Dec from 19:00 to 22:25. Live on our screens at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL Week 15 · Saturday 19 & Sunday 20 December 2026 · game day",
      h1: "NFL Week 15 tonight and tomorrow near Sol: Saturday 19 and Sunday 20 December",
      lead:
        "NFL Week 15 kicks off in Madrid tonight, Saturday 19 December, with Seattle Seahawks at Philadelphia Eagles at 23:00 and Chicago Bears at Buffalo Bills at 02:20, followed tomorrow by Sunday's full slate from 19:00 through the 22:05 and 22:25 late window. If you are deciding where to watch at the last minute, O'Connell St at Calle de Espoz y Mina 7 — less than a minute from Puerta del Sol — is an easy fans' meeting point right in the centre, with live NFL on our screens all weekend.",
      screeningName: "NFL Week 15 live on screen at O'Connell St (Sat 19 & Sun 20 Dec)",
      sections: [
        {
          title: "Tonight, Saturday 19 December (open 16:00–03:30)",
          list: [
            "23:00 Madrid — Seattle Seahawks at Philadelphia Eagles",
            "02:20 Madrid (into Sunday morning) — Chicago Bears at Buffalo Bills",
          ],
          note: "Saturday opening hours run from 16:00 until 03:30, so you can walk in after dinner in the centre for the 23:00 kick-off and stay into the late slot.",
        },
        {
          title: "Tomorrow, Sunday 20 December (open 16:00–03:00)",
          list: [
            "19:00 Madrid (eight games) — Bengals at Panthers, Dolphins at Packers, Jaguars at Texans, Browns at Giants, Ravens at Steelers, Saints at Buccaneers, Colts at Titans, Falcons at Commanders",
            "22:05 Madrid — New York Jets at Arizona Cardinals",
            "22:25 Madrid — Dallas Cowboys at Los Angeles Rams, and Denver Broncos at Las Vegas Raiders",
          ],
          note: "Kick-offs verified on nfl.com (Week 15 regular season, Madrid time). Monday 02:20 and Tuesday 02:15 slots fall too close to our 03:00 closing time.",
        },
        {
          title: "When to arrive and how to meet up",
          paras: [
            "Both Saturday and Sunday we open at 16:00. Tonight, coming in around 22:15–22:30 gives you time to settle in before the 23:00 Eagles–Seahawks kick-off. Tomorrow, arriving between 18:15 and 18:45 is ideal for the 19:00 window, or around 21:45 if you are coming specifically for Cowboys–Rams and Broncos–Raiders.",
            "Because we are less than a minute from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol), friends coming from different neighbourhoods can meet at one simple address without crossing the city.",
          ],
        },
        {
          title: "Which games are on the screens",
          paras: [
            "Live NFL is on our screens across both nights. With eight games kicking off together at 19:00 on Sunday, ask at the bar when you arrive which match is on each screen.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More on NFL Week 15",
      links: [
        { href: "/news/nfl-week-15-saturday-night-double-sol", label: "NFL Week 15 Saturday night near Sol" },
        { href: "/news/nfl-week-15-sunday-plan-sol", label: "NFL Week 15: Sunday 20 Dec plan near Sol" },
        { href: "/news/nfl-week-15-late-games-sunday-sol", label: "Sunday late games 22:05 & 22:25 near Sol" },
        { href: "/news/nfl-week-15-americans-in-madrid-sol", label: "Americans in Madrid: Week 15 meeting point" },
        { href: "/nfl-madrid", label: "NFL bar Madrid (hub)" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-15-hoy-y-manana-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Sports screens and bar at O'Connell St Irish pub near Puerta del Sol on an NFL weekend night",
    },
    es: {
      title: "NFL semana 15 hoy y mañana en Sol: sáb 19 y dom 20 dic",
      description:
        "Día de partido en Madrid: hoy sáb 19 dic Seahawks–Eagles (23:00) y Bears–Bills (02:20), y mañana dom 20 dic desde las 19:00 hasta las 22:25. En directo en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL semana 15 · sábado 19 y domingo 20 de diciembre de 2026 · día de partido",
      h1: "NFL semana 15 hoy y mañana junto a Sol: sábado 19 y domingo 20 de diciembre",
      lead:
        "La semana 15 de la NFL arranca esta noche en Madrid, sábado 19 de diciembre, con Seattle Seahawks en casa de Philadelphia Eagles a las 23:00 y Chicago Bears en Buffalo Bills a las 02:20, antes del domingo completo de mañana desde las 19:00 hasta las franjas de las 22:05 y 22:25. Si buscas plan de última hora en el centro, O'Connell St en la calle de Espoz y Mina 7 — a menos de un minuto de la Puerta del Sol — es punto de encuentro para aficionados con NFL en directo en nuestras pantallas todo el fin de semana.",
      screeningName: "NFL semana 15 en directo en pantalla en O'Connell St (sáb 19 y dom 20 dic)",
      sections: [
        {
          title: "Hoy, sábado 19 de diciembre (abierto 16:00–03:30)",
          list: [
            "23:00 Madrid — Seattle Seahawks at Philadelphia Eagles",
            "02:20 Madrid (madrugada del domingo) — Chicago Bears at Buffalo Bills",
          ],
          note: "Los sábados abrimos de 16:00 a 03:30, así que puedes acercarte tras cenar por el centro para el saque de las 23:00 y seguir con el partido de madrugada.",
        },
        {
          title: "Mañana, domingo 20 de diciembre (abierto 16:00–03:00)",
          list: [
            "19:00 Madrid (ocho partidos) — Bengals–Panthers, Dolphins–Packers, Jaguars–Texans, Browns–Giants, Ravens–Steelers, Saints–Buccaneers, Colts–Titans y Falcons–Commanders",
            "22:05 Madrid — New York Jets at Arizona Cardinals",
            "22:25 Madrid — Dallas Cowboys at Los Angeles Rams y Denver Broncos at Las Vegas Raiders",
          ],
          note: "Horarios comprobados en nfl.com (semana 15 de temporada regular, hora de Madrid). Las madrugadas del lunes 02:20 y martes 02:15 quedan demasiado cerca del cierre de las 03:00.",
        },
        {
          title: "A qué hora llegar y cómo quedar",
          paras: [
            "Tanto hoy sábado como mañana domingo abrimos a las 16:00. Esta noche, llegar sobre las 22:15–22:30 te da margen antes del Eagles–Seahawks de las 23:00. Mañana domingo conviene acercarse entre las 18:15 y las 18:45 para el turno de las 19:00, o sobre las 21:45 si vienes directo a Cowboys–Rams y Broncos–Raiders.",
            "Al estar a menos de un minuto de la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías Sol), es una dirección directa para quedar con amigos desde cualquier barrio.",
          ],
        },
        {
          title: "Qué partidos se ven en pantalla",
          paras: [
            "Emitimos la NFL en directo en nuestras pantallas las dos noches. Con ocho partidos a la vez el domingo a las 19:00, pregunta en barra al llegar qué encuentro está en cada pantalla.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 15",
      links: [
        { href: "/es/noticias/nfl-semana-15-noche-del-sabado-sol", label: "NFL semana 15: noche del sábado en Sol" },
        { href: "/es/noticias/nfl-semana-15-domingo-sol", label: "NFL semana 15: plan del domingo 20 dic" },
        { href: "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol", label: "Partidos de la noche 22:05 y 22:25" },
        { href: "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol", label: "Estadounidenses en Madrid: punto de encuentro" },
        { href: "/es/nfl-madrid", label: "Bar NFL Madrid (guía)" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: {
        href: "/news/nfl-week-15-tonight-weekend-plan-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas deportivas y barra de O'Connell St junto a la Puerta del Sol en fin de semana de NFL",
    },
  },
};
