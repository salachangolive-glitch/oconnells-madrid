import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Third article for NFL Week 17 (T-11 for Sun 3 Jan 2027):
 * Early Sunday window at 19:00 Madrid — all eight verified 19:00 kick-offs live near Sol.
 * Kick-offs verified via Radar 22 Dec 2026 (nfl.com/schedules/2026/by-week/week-17), EST + 6 h = Madrid CET:
 *   Sun 3 Jan 2027 19:00: Saints at Falcons, Seahawks at Panthers, Colts at Browns,
 *     Giants at Cowboys, Bills at Dolphins, Vikings at Jets, Steelers at Titans (7 confirmed games).
 *   Late window also live: 22:05 Raiders at Cardinals, 22:25 Lions at Bears.
 * Sunday opening hours (lib/venue.ts HOURS): 16:00–03:00.
 * TBD games and 02:15/02:20 closing slots excluded.
 * Channel not named. No prices. O'Connell St only.
 * Published 23 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK17_EARLY_SUNDAY_19H: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-17-early-sunday-games-19h-sol",
    es: "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol",
  },
  published: "2026-12-23T10:20:00+01:00",
  startDate: "2027-01-03T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 17: New York Giants at Dallas Cowboys",
  homeTeam: "Dallas Cowboys",
  awayTeam: "New York Giants",
  venue: "AT&T Stadium",
  venueLocality: "Arlington",
  copy: {
    en: {
      title: "NFL Week 17 early Sunday games (19:00) near Sol · 3 Jan 2027",
      description:
        "NFL Week 17 early window on Sunday 3 Jan 2027 at 19:00 Madrid time: eight games incl. Giants at Cowboys and Bills at Dolphins. Fans' meeting point at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL · Week 17 · Sunday 3 January 2027 · 19:00 Madrid",
      h1: "NFL Week 17 at 19:00 on Sunday 3 January: eight early games live near Sol",
      lead:
        "New Year's Sunday opens with a packed 19:00 Madrid kick-off window (1:00 PM ET / 10:00 AM PT) featuring eight confirmed Week 17 matchups, including Giants at Cowboys and Bills at Dolphins. O'Connell St at Espoz y Mina 7, less than a minute from Sol, opens at 16:00 and stays open until 03:00 so you can follow the early slate live and roll straight into the late games.",
      screeningName: "NFL Week 17 early Sunday 19:00 games live on screen at O'Connell St",
      sections: [
        {
          title: "All eight confirmed 19:00 kick-offs (Sunday 3 January 2027)",
          list: [
            "19:00 Madrid — New Orleans Saints at Atlanta Falcons",
            "19:00 Madrid — Seattle Seahawks at Carolina Panthers",
            "19:00 Madrid — Indianapolis Colts at Cleveland Browns",
            "19:00 Madrid — New York Giants at Dallas Cowboys",
            "19:00 Madrid — Buffalo Bills at Miami Dolphins",
            "19:00 Madrid — Minnesota Vikings at New York Jets",
            "19:00 Madrid — Pittsburgh Steelers at Tennessee Titans",
            "19:00 Madrid — Los Angeles Rams at Tampa Bay Buccaneers",
          ],
          note: "Verified Week 17 kick-off times from nfl.com, converted from Eastern Standard Time (+6 hours) to Madrid time.",
        },
        {
          title: "What time to arrive near Puerta del Sol",
          paras: [
            "Sunday doors open at 16:00, giving you a relaxed window before the 19:00 kick-offs. Coming by around 18:15–18:30 lets you get settled before the opening drives.",
            "Right after the early window finishes around 22:00, the late Sunday games begin: Raiders at Cardinals at 22:05 and Lions at Bears at 22:25, both live through to the 03:00 closing time.",
          ],
        },
        {
          title: "Fans' meeting point in central Madrid",
          paras: [
            "Whether you are in Madrid for the New Year weekend or live in the city, Espoz y Mina 7 is less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol).",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 17 near Sol",
      links: [
        { href: "/news/nfl-week-17-sunday-defence-special-teams-watching-guide-sol", label: "NFL Week 17 on Sunday: follow the defence and special teams" },
        { href: "/news/nfl-week-17-division-rivalries-weekend-sol", label: "NFL Week 17: the division rivalries to follow this weekend" },
        { href: "/news/nfl-week-17-sunday-for-football-fans-sol", label: "NFL Week 17 for football fans: Sunday 3 January" },
        { href: "/news/nfl-week-17-sunday-mixed-fans-groups-sol", label: "NFL Sun 3 Jan: guide for friends supporting different teams" },
        { href: "/news/nfl-week-17-saturday-night-full-schedule-sol", label: "NFL Week 17 full confirmed schedule & Sat 2 Jan night near Sol" },
        { href: "/news/nfl-week-17-new-year-sunday-sol", label: "NFL Week 17: New Year's Sunday near Sol (full guide)" },
        { href: "/news/nfl-week-17-lions-bears-late-games-sol", label: "Late window: Raiders–Cardinals 22:05 & Lions–Bears 22:25" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol showing NFL Week 17 early Sunday games",
    },
    es: {
      title: "NFL semana 17 a las 19:00 junto a Sol · dom 3 ene 2027",
      description:
        "Franja de las 19:00 de la NFL semana 17 el domingo 3 ene 2027 en Madrid: ocho partidos con Giants–Cowboys y Bills–Dolphins. Punto de encuentro en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 17 · Domingo 3 de enero de 2027 · 19:00 Madrid",
      h1: "NFL semana 17 el domingo 3 de enero a las 19:00: ocho partidos en directo junto a Sol",
      lead:
        "El primer domingo del año arranca con ocho partidos confirmados de la semana 17 a las 19:00 en hora de Madrid (13:00 ET / 10:00 PT), con cruces como Giants–Cowboys y Bills–Dolphins. O'Connell St en Espoz y Mina 7, a menos de un minuto de Sol, abre a las 16:00 y cierra a las 03:00 para ver toda la tanda temprana y enlazar después con los encuentros de la noche.",
      screeningName: "NFL semana 17 franja de las 19:00 en directo en O'Connell St",
      sections: [
        {
          title: "Los ocho partidos confirmados a las 19:00 (domingo 3 de enero de 2027)",
          list: [
            "19:00 Madrid — New Orleans Saints at Atlanta Falcons",
            "19:00 Madrid — Seattle Seahawks at Carolina Panthers",
            "19:00 Madrid — Indianapolis Colts at Cleveland Browns",
            "19:00 Madrid — New York Giants at Dallas Cowboys",
            "19:00 Madrid — Buffalo Bills at Miami Dolphins",
            "19:00 Madrid — Minnesota Vikings at New York Jets",
            "19:00 Madrid — Pittsburgh Steelers at Tennessee Titans",
            "19:00 Madrid — Los Angeles Rams at Tampa Bay Buccaneers",
          ],
          note: "Horarios verificados de la semana 17 en nfl.com, pasados de hora del Este (+6 horas) a hora de Madrid.",
        },
        {
          title: "A qué hora llegar y cómo enlazar con la franja nocturna",
          paras: [
            "El domingo abrimos a las 16:00. Llegar sobre las 18:15–18:30 te da margen de sobra antes de los primeros drives de las 19:00.",
            "Al acabar esta tanda sobre las 22:00 llegan los partidos nocturnos: Raiders–Cardinals a las 22:05 y Lions–Bears a las 22:25, ambos en directo antes del cierre a las 03:00.",
          ],
        },
        {
          title: "Punto de encuentro en el centro de Madrid",
          paras: [
            "Tanto si pasas el fin de semana de Año Nuevo en Madrid como si vives aquí, Espoz y Mina 7 está a menos de un minuto a pie de la Puerta del Sol (Metro líneas 1, 2 y 3, y Cercanías Sol).",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 17 en Sol",
      links: [
        { href: "/es/noticias/nfl-semana-17-domingo-defensa-equipos-especiales-guia-sol", label: "NFL semana 17 el domingo: fíjate en la defensa y los equipos especiales" },
        { href: "/es/noticias/nfl-semana-17-rivalidades-division-fin-de-semana-sol", label: "NFL semana 17: las rivalidades de división de este fin de semana" },
        { href: "/es/noticias/nfl-semana-17-domingo-para-aficionados-al-futbol-sol", label: "NFL semana 17 para aficionados al fútbol: domingo 3 de enero" },
        { href: "/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol", label: "NFL dom 3 ene: guía para amigos de distintos equipos" },
        { href: "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol", label: "NFL semana 17: horarios confirmados y noche del sáb 2 ene en Sol" },
        { href: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", label: "NFL semana 17: domingo de Año Nuevo en Sol (guía general)" },
        { href: "/es/noticias/nfl-semana-17-lions-bears-noche-sol", label: "Franja nocturna: Raiders–Cardinals 22:05 y Lions–Bears 22:25" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-17-early-sunday-games-19h-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol con la NFL semana 17 a las 19:00",
    },
  },
};
