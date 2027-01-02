import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth article for NFL Week 17 (New Year's weekend, Fri 1 Jan – Tue 5 Jan 2027, T-8/T-9):
 * Full confirmed 16-game schedule after Radar's 24 Dec 2026 update (all 4 previously TBD games now confirmed),
 * spotlighting Saturday 2 Jan night (Commanders–Jaguars 22:30, Chiefs–Chargers Sun 02:00) and Sunday 3 Jan.
 * Kick-offs from Radar 24 Dec 2026 (nfl.com/schedules/2026/by-week/week-17), Madrid CET:
 *   Fri 1 Jan 02:15: Ravens at Bengals
 *   Sat 2 Jan 22:30: Commanders at Jaguars; Sun 3 Jan 02:00: Chiefs at Chargers
 *   Sun 3 Jan 19:00 (8 games): Rams–Buccaneers, Saints–Falcons, Seahawks–Panthers, Colts–Browns,
 *     Giants–Cowboys, Bills–Dolphins, Vikings–Jets, Steelers–Titans
 *   Sun 3 Jan 22:05: Raiders–Cardinals; 22:25: Lions–Bears & Eagles–49ers
 *   Mon 4 Jan 02:20: Broncos–Patriots; Tue 5 Jan 02:15: Texans–Packers
 * Hours: Mon–Thu 18:00–03:00; Fri–Sat 16:00–03:30; Sun 16:00–03:00.
 * Channel names, amounts and booking wording omitted.
 * Published 25 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK_17_SATURDAY_NIGHT_FULL_SCHEDULE_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-17-saturday-night-full-schedule-sol",
    es: "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol",
  },
  published: "2026-12-25T10:00:00+01:00",
  startDate: "2027-01-02T22:30:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 17: Saturday Night & Full Confirmed Schedule",
  homeTeam: "Jacksonville Jaguars",
  awayTeam: "Washington Commanders",
  venue: "EverBank Stadium",
  venueLocality: "Jacksonville",
  copy: {
    en: {
      title: "NFL Week 17 full schedule & Sat 2 Jan night near Sol",
      description:
        "All 16 NFL Week 17 kick-offs confirmed in Madrid time (1–5 Jan 2027): Saturday night Commanders–Jaguars 22:30 & Chiefs–Chargers 02:00, plus Sunday 3 Jan live at O'Connell St near Sol.",
      eyebrow: "NFL · Week 17 · New Year's weekend · 1–5 January 2027 · confirmed schedule",
      h1: "NFL Week 17 full confirmed schedule in Madrid: Saturday 2 January night & New Year's Sunday near Sol",
      lead:
        "Every kick-off for NFL Week 17 (1–5 January 2027) is now confirmed in Madrid time, including Saturday night's doubleheader: Washington Commanders at Jacksonville Jaguars at 22:30 and Kansas City Chiefs at Los Angeles Chargers at 02:00 on Sunday morning. O'Connell St, Calle de Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point showing the full New Year's weekend slate live on our screens.",
      screeningName: "NFL Week 17 Saturday night and New Year's Sunday live at O'Connell St near Sol",
      sections: [
        {
          title: "Saturday 2 January night doubleheader (open 16:00–03:30)",
          list: [
            "22:30 CET (4:30 PM ET) — Washington Commanders at Jacksonville Jaguars",
            "02:00 CET, Sunday 3 January (8:00 PM ET) — Kansas City Chiefs at Los Angeles Chargers, within Saturday night opening hours",
          ],
        },
        {
          title: "Sunday 3 January full slate (open 16:00–03:00)",
          list: [
            "19:00 CET (1:00 PM ET) — 8 confirmed early games: Los Angeles Rams at Tampa Bay Buccaneers, New Orleans Saints at Atlanta Falcons, Seattle Seahawks at Carolina Panthers, Indianapolis Colts at Cleveland Browns, New York Giants at Dallas Cowboys, Buffalo Bills at Miami Dolphins, Minnesota Vikings at New York Jets, Pittsburgh Steelers at Tennessee Titans",
            "22:05 CET (4:05 PM ET) — Las Vegas Raiders at Arizona Cardinals",
            "22:25 CET (4:25 PM ET) — Detroit Lions at Chicago Bears & Philadelphia Eagles at San Francisco 49ers",
            "02:20 CET, Monday 4 January — Denver Broncos at New England Patriots (within Sunday night opening hours until 03:00)",
          ],
        },
        {
          title: "Other Week 17 night kick-offs within opening hours",
          list: [
            "Friday 1 January 02:15 CET (Thursday night hours, open until 03:00) — Baltimore Ravens at Cincinnati Bengals",
            "Tuesday 5 January 02:15 CET (Monday night hours, open 18:00–03:00) — Houston Texans at Green Bay Packers",
          ],
          note: "All 16 NFL Week 17 kick-off times verified via Radar on 24 December 2026 (nfl.com/schedules/2026/by-week/week-17), converted to Madrid CET.",
        },
        {
          title: "Planning your New Year's NFL weekend near Sol",
          paras: [
            "With Saturday night running until 03:30 and Sunday until 03:00, O'Connell St covers both prime-time European evening windows and late-night US kick-offs right in the heart of Madrid.",
            "Walk from Puerta del Sol (Metro lines 1, 2 and 3, Cercanías Sol) onto Calle de Espoz y Mina 7 — less than a minute from Sol — and settle in for Week 17 live on our screens.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 17 near Sol",
      links: [
        { href: "/news/nfl-week-17-watching-solo-weekend-sol", label: "Watching NFL Week 17 on your own? Saturday and Sunday near Sol" },
        { href: "/news/nfl-week-17-saturday-beginners-guide-sol", label: "New to the NFL? Saturday 2 Jan beginners' guide near Sol" },
        { href: "/news/nfl-week-17-eagles-49ers-late-sunday-sol", label: "Sun 3 Jan night: Eagles–49ers 22:25 & Broncos–Patriots 02:20" },
        { href: "/news/nfl-week-17-early-sunday-games-19h-sol", label: "Sunday 3 Jan early window at 19:00 near Sol" },
        { href: "/news/nfl-week-17-lions-bears-late-games-sol", label: "Sunday 3 Jan late window: Lions–Bears & Raiders–Cardinals" },
        { href: "/news/nfl-week-17-new-year-sunday-sol", label: "NFL Week 17 New Year's Sunday overview near Sol" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol, fans' meeting point for NFL Week 17 on New Year's weekend in Madrid",
    },
    es: {
      title: "NFL semana 17: horarios confirmados y sáb 2 ene en Sol",
      description:
        "Los 16 partidos de la NFL semana 17 confirmados en hora de Madrid (1–5 ene 2027): sábado noche Commanders–Jaguars 22:30 y Chiefs–Chargers 02:00, más el domingo 3 ene en directo en O'Connell St junto a Sol.",
      eyebrow: "NFL · Semana 17 · Fin de semana de Año Nuevo · 1–5 enero 2027 · horarios confirmados",
      h1: "NFL semana 17 con horarios confirmados en Madrid: noche del sábado 2 de enero y domingo junto a Sol",
      lead:
        "Ya están confirmados todos los horarios de la semana 17 de la NFL (1–5 de enero de 2027) en hora de Madrid, incluida la doble cita de la noche del sábado: Washington Commanders en Jacksonville Jaguars a las 22:30 y Kansas City Chiefs en Los Angeles Chargers a las 02:00 de la madrugada del domingo. O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro para seguir todo el fin de semana de Año Nuevo en directo en nuestras pantallas.",
      screeningName: "NFL semana 17 sábado noche y domingo de Año Nuevo en directo en O'Connell St junto a Sol",
      sections: [
        {
          title: "Doble sesión del sábado 2 de enero por la noche (abierto 16:00–03:30)",
          list: [
            "22:30 CET (16:30 ET) — Washington Commanders en Jacksonville Jaguars",
            "02:00 CET, domingo 3 de enero (20:00 ET) — Kansas City Chiefs en Los Angeles Chargers, dentro del horario de la noche del sábado",
          ],
        },
        {
          title: "Jornada completa del domingo 3 de enero (abierto 16:00–03:00)",
          list: [
            "19:00 CET (13:00 ET) — 8 partidos confirmados: Los Angeles Rams en Tampa Bay Buccaneers, New Orleans Saints en Atlanta Falcons, Seattle Seahawks en Carolina Panthers, Indianapolis Colts en Cleveland Browns, New York Giants en Dallas Cowboys, Buffalo Bills en Miami Dolphins, Minnesota Vikings en New York Jets y Pittsburgh Steelers en Tennessee Titans",
            "22:05 CET (16:05 ET) — Las Vegas Raiders en Arizona Cardinals",
            "22:25 CET (16:25 ET) — Detroit Lions en Chicago Bears y Philadelphia Eagles en San Francisco 49ers",
            "02:20 CET, lunes 4 de enero — Denver Broncos en New England Patriots (dentro del horario de la noche del domingo hasta las 03:00)",
          ],
        },
        {
          title: "Otros partidos nocturnos de la semana 17 dentro de horario",
          list: [
            "Viernes 1 de enero 02:15 CET (noche del jueves, abierto hasta las 03:00) — Baltimore Ravens en Cincinnati Bengals",
            "Martes 5 de enero 02:15 CET (noche del lunes, abierto 18:00–03:00) — Houston Texans en Green Bay Packers",
          ],
          note: "Los 16 horarios de la semana 17 de la NFL están verificados por Radar el 24 de diciembre de 2026 (nfl.com/schedules/2026/by-week/week-17), convertidos a hora de Madrid (CET).",
        },
        {
          title: "Cómo organizar tu fin de semana de NFL de Año Nuevo junto a Sol",
          paras: [
            "Con horario hasta las 03:30 la noche del sábado y hasta las 03:00 el domingo, O'Connell St cubre tanto las franjas de tarde y noche europea como los saques de madrugada en pleno centro de Madrid.",
            "Desde la Puerta del Sol (Metro líneas 1, 2 y 3, Cercanías Sol), baja a Calle de Espoz y Mina 7 — a menos de un minuto de Sol — y sigue la semana 17 en directo en nuestras pantallas.",
          ],
        },
      ],
      find: "Dónde encontrarnos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 17 junto a Sol",
      links: [
        { href: "/es/noticias/nfl-semana-17-ver-partidos-solo-fin-de-semana-sol", label: "¿Ves solo la semana 17 de la NFL? Sábado y domingo junto a Sol" },
        { href: "/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol", label: "¿Nuevo en la NFL? Guía para principiantes del sábado 2 ene junto a Sol" },
        { href: "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol", label: "Domingo 3 ene noche: Eagles–49ers 22:25 y Broncos–Patriots 02:20" },
        { href: "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol", label: "Domingo 3 ene franja de las 19:00 junto a Sol" },
        { href: "/es/noticias/nfl-semana-17-lions-bears-noche-sol", label: "Domingo 3 ene franja nocturna: Lions–Bears y Raiders–Cardinals" },
        { href: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", label: "Resumen NFL semana 17 domingo de Año Nuevo en Sol" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
      ],
      other: {
        href: "/news/nfl-week-17-saturday-night-full-schedule-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol, punto de encuentro para la NFL semana 17 en Madrid",
    },
  },
};
