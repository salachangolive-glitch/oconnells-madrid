import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Second article for NFL Week 17 (T-13): late Sunday window (22:05 Raiders at Cardinals, 22:25 Lions at Bears)
 * & US ET/PT to Madrid CET time-zone guide for New Year's Sunday, 3 Jan 2027.
 * Kick-offs verified via Radar 21 Dec 2026 & nfl.com/schedules/2026/by-week/week-17, US Eastern (EST, UTC-5) + 6 h = Madrid (CET):
 *   Sun 3 Jan 2027 1:00 PM ET = 19:00 Madrid (7 confirmed games).
 *   Sun 3 Jan 2027 4:05 PM ET = 22:05 Madrid: Las Vegas Raiders at Arizona Cardinals.
 *   Sun 3 Jan 2027 4:25 PM ET = 22:25 Madrid: Detroit Lions at Chicago Bears.
 * Sunday opening hours at O'Connell St: 16:00-03:00 (lib/venue.ts HOURS).
 * Not included: 4 TBD games on nfl.com; Eagles at 49ers Mon 4 Jan 02:20 (<60 min before Sun 03:00 close).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 21 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK17_LIONS_BEARS_LATE: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-17-lions-bears-late-games-sol",
    es: "/es/noticias/nfl-semana-17-lions-bears-noche-sol",
  },
  published: "2026-12-21T10:25:00+01:00",
  startDate: "2027-01-03T22:25:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 17: Detroit Lions at Chicago Bears",
  homeTeam: "Chicago Bears",
  awayTeam: "Detroit Lions",
  venue: "Soldier Field",
  venueLocality: "Chicago",
  copy: {
    en: {
      title: "NFL Week 17 late games near Sol: Raiders–Cardinals 22:05 & Lions–Bears 22:25",
      description:
        "NFL Week 17 Sunday 3 January 2027 late window in Madrid time: Raiders at Cardinals (22:05) and Lions at Bears (22:25), plus US ET/PT conversion. Fans' meeting point at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL · Week 17 · Sunday 3 January 2027 · 22:05 & 22:25 Madrid",
      h1: "NFL Week 17 late window near Sol: Raiders at Cardinals (22:05) and Lions at Bears (22:25)",
      lead:
        "If you are in Madrid for New Year's weekend and planning around the late Sunday NFL slate on 3 January 2027, the prime evening window starts with Las Vegas Raiders at Arizona Cardinals at 22:05 Madrid time and Detroit Lions at Chicago Bears at 22:25. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point open Sunday from 16:00 until 03:00 with the games live on our screens.",
      screeningName: "NFL Week 17 late Sunday games live on screen at O'Connell St",
      sections: [
        {
          title: "US Eastern & Pacific times converted to Madrid (Sun 3 Jan 2027)",
          list: [
            "16:00 Madrid — O'Connell St opens near Puerta del Sol",
            "19:00 Madrid (1:00 PM ET / 10:00 AM PT) — seven early games, including Giants at Cowboys and Bills at Dolphins",
            "22:05 Madrid (4:05 PM ET / 1:05 PM PT) — Las Vegas Raiders at Arizona Cardinals",
            "22:25 Madrid (4:25 PM ET / 1:25 PM PT) — Detroit Lions at Chicago Bears",
            "03:00 Madrid — Sunday closing time (plenty of time for the full 22:25 game)",
          ],
          note: "Confirmed kick-off times from the NFL Week 17 schedule on nfl.com, converted from US Eastern (EST, +6 hours) and US Pacific (PST, +9 hours) to Madrid (CET).",
        },
        {
          title: "Why the 22:05 / 22:25 window works so well in Madrid",
          paras: [
            "Sunday 3 January falls right at the end of New Year's weekend in Madrid. You can spend the afternoon in the centre, drop into Espoz y Mina 7 for the 19:00 slate or arrive after dinner ahead of Raiders at Cardinals (22:05) and the NFC North clash between Lions and Bears (22:25).",
            "Because we stay open until 03:00 on Sunday night, both late games finish well before closing time.",
          ],
        },
        {
          title: "Easy to reach from anywhere in central Madrid",
          paras: [
            "O'Connell St sits at Espoz y Mina 7, less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, Cercanías Sol) — a straightforward meeting point for travelling US fans and Madrid regulars alike.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 17 near Sol",
      links: [
        { href: "/news/nfl-week-17-saturday-night-full-schedule-sol", label: "NFL Week 17 full confirmed schedule & Sat 2 Jan night near Sol" },
        { href: "/news/nfl-week-17-early-sunday-games-19h-sol", label: "Early Sunday window (19:00): seven confirmed Week 17 games" },
        { href: "/news/nfl-week-17-new-year-sunday-sol", label: "NFL Week 17 New Year's Sunday: full 3 Jan schedule" },
        { href: "/nfl-madrid", label: "NFL in Madrid hub" },
        { href: "/whats-on", label: "What's On" },
        { href: "/sports-bar-sol", label: "Sports bar near Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-17-lions-bears-noche-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol for NFL Week 17 late Sunday games in Madrid",
    },
    es: {
      title: "NFL semana 17 noche en Sol: Raiders–Cardinals 22:05 y Lions–Bears 22:25",
      description:
        "Franja nocturna de la NFL semana 17 el domingo 3 de enero de 2027 en hora de Madrid: Raiders–Cardinals (22:05) y Lions–Bears (22:25), con conversión horaria de EE. UU. Punto de encuentro en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 17 · Domingo 3 de enero de 2027 · 22:05 y 22:25 Madrid",
      h1: "NFL semana 17 por la noche junto a Sol: Raiders–Cardinals (22:05) y Lions–Bears (22:25)",
      lead:
        "El domingo 3 de enero de 2027, cierre del fin de semana de Año Nuevo en Madrid, la franja tardía de la semana 17 de la NFL trae Las Vegas Raiders en Arizona Cardinals a las 22:05 y Detroit Lions en Chicago Bears a las 22:25 (hora de Madrid). O'Connell St, en Espoz y Mina 7 y a menos de un minuto de Sol, es punto de encuentro abierto el domingo de 16:00 a 03:00 con los partidos en directo en nuestras pantallas.",
      screeningName: "Partidos de la franja nocturna NFL semana 17 en directo en O'Connell St",
      sections: [
        {
          title: "Conversión de horarios de EE. UU. a hora de Madrid (dom 3 ene 2027)",
          list: [
            "16:00 Madrid — apertura de O'Connell St junto a la Puerta del Sol",
            "19:00 Madrid (1:00 PM ET / 10:00 AM PT) — siete partidos iniciales, con Giants–Cowboys y Bills–Dolphins",
            "22:05 Madrid (4:05 PM ET / 1:05 PM PT) — Las Vegas Raiders en Arizona Cardinals",
            "22:25 Madrid (4:25 PM ET / 1:25 PM PT) — Detroit Lions en Chicago Bears",
            "03:00 Madrid — cierre del domingo (margen de sobra para ver entero el turno de las 22:25)",
          ],
          note: "Horarios confirmados del calendario de la semana 17 en nfl.com, convertidos de hora del Este (EST, +6 horas) y del Pacífico (PST, +9 horas) a hora de Madrid (CET).",
        },
        {
          title: "Un domingo de Año Nuevo pensado para la franja de las 22:05 y 22:25",
          paras: [
            "Puedes pasar la tarde por el centro, empezar con la franja de las 19:00 o acercarte tras la cena para el Raiders–Cardinals (22:05) y el duelo de la NFC Norte entre Lions y Bears (22:25).",
            "Al cerrar los domingos a las 03:00, ambos partidos de la noche se siguen hasta el final sin mirar el reloj.",
          ],
        },
        {
          title: "Cómo llegar desde cualquier punto del centro",
          paras: [
            "O'Connell St está en Espoz y Mina 7, a menos de un minuto a pie de la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías Sol): punto de encuentro sencillo para viajeros estadounidenses y aficionados locales en Madrid.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 17 en Sol",
      links: [
        { href: "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol", label: "NFL semana 17: horarios confirmados y noche del sáb 2 ene en Sol" },
        { href: "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol", label: "Franja de las 19:00: los siete partidos confirmados de la semana 17" },
        { href: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", label: "NFL semana 17 domingo de Año Nuevo: horarios completos" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/sports-bar-sol", label: "Sports bar junto a Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-17-lions-bears-late-games-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol para los partidos de noche de la NFL semana 17",
    },
  },
};
