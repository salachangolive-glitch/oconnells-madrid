import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * First article for NFL Week 17 (T-16): New Year's Sunday, 3 January 2027 near Sol.
 * Kick-offs verified on nfl.com https://www.nfl.com/schedules/2026/by-week/week-17 (read 18 Dec 2026 ~10:25 Madrid,
 * and Radar /workspace/radar/eventos-madrid-2026-12-17.md), US Eastern (EST, UTC-5) + 6 h = Madrid (CET):
 *   Sun 3 Jan 2027 1:00 PM ET = 19:00: Saints at Falcons, Seahawks at Panthers, Colts at Browns,
 *     Giants at Cowboys, Bills at Dolphins, Vikings at Jets, Steelers at Titans (7 confirmed games).
 *   Sun 3 Jan 2027 4:05 PM ET = 22:05: Raiders at Cardinals.
 *   Sun 3 Jan 2027 4:25 PM ET = 22:25: Lions at Bears.
 * Sunday opening hours: 16:00-03:00 (lib/venue.ts HOURS).
 * NOT included:
 *   - 4 TBD games on nfl.com (no times invented or listed).
 *   - Eagles at 49ers Mon 4 Jan 02:20 (<60 min before Sun 03:00 close).
 *   - Texans at Packers Tue 5 Jan 02:15 (<60 min before Mon 03:00 close).
 *   - Ravens at Bengals Fri 1 Jan 02:15 (New Year's Eve/Day night hours not fixed for 02:15).
 * JSON-LD: one Event for Detroit Lions at Chicago Bears (Soldier Field, Chicago).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 18 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK17_NEW_YEAR_SUNDAY: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-17-new-year-sunday-sol",
    es: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol",
  },
  published: "2026-12-18T10:30:00+01:00",
  startDate: "2027-01-03T22:25:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 17: Detroit Lions at Chicago Bears",
  homeTeam: "Chicago Bears",
  awayTeam: "Detroit Lions",
  venue: "Soldier Field",
  venueLocality: "Chicago",
  copy: {
    en: {
      title: "NFL Week 17 New Year's Sunday near Sol: 3 January 2027 in Madrid time",
      description:
        "NFL Week 17 on Sunday 3 January 2027 in Madrid time: eight games at 19:00 incl. Giants at Cowboys and Bills at Dolphins, Raiders at Cardinals 22:05, Lions at Bears 22:25. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol.",
      eyebrow: "NFL · Week 17 · Sunday 3 January 2027 · 19:00 / 22:05 / 22:25 Madrid",
      h1: "NFL Week 17 on New Year's Sunday: fans' meeting point near Sol, 3 January 2027",
      lead:
        "The first Sunday of 2027 is NFL Week 17 — eleven confirmed games across the evening in Madrid time. On Sunday 3 January, eight kick-offs start at 19:00, followed by Raiders at Cardinals at 22:05 and Lions at Bears at 22:25. O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point open from 16:00 to 03:00, with the games live on our screens.",
      screeningName: "NFL Week 17 Sunday games live on screen at O'Connell St",
      sections: [
        {
          title: "Sunday 3 January 2027, Madrid time",
          list: [
            "16:00 — doors open",
            "19:00 — Saints at Falcons, Seahawks at Panthers, Colts at Browns, Giants at Cowboys, Bills at Dolphins, Vikings at Jets, Steelers at Titans and Rams at Buccaneers",
            "22:05 — Las Vegas Raiders at Arizona Cardinals",
            "22:25 — Detroit Lions at Chicago Bears",
            "03:00 — closing time on Sunday",
          ],
          note: "Confirmed kick-off times from the NFL Week 17 schedule on nfl.com (1:00 PM, 4:05 PM and 4:25 PM US Eastern), converted to Madrid time (+6 hours). Check What's On closer to the day for any schedule updates.",
        },
        {
          title: "Starting 2027 with the penultimate Sunday of the regular season",
          paras: [
            "Week 17 lands right in the middle of the New Year holiday weekend in Madrid, with divisional games shaping the final playoff spots: Giants at Cowboys and Bills at Dolphins headline the eight-game 19:00 slate, and NFC North rivals Lions and Bears close the Sunday late window at 22:25 after Raiders at Cardinals at 22:05.",
            "Whether you are visiting Madrid for New Year's or back in town before Three Kings, drop in any time from 16:00 and ask at the bar which screen is showing your team.",
          ],
        },
        {
          title: "Getting to Espoz y Mina 7 from Puerta del Sol",
          paras: [
            "From Puerta del Sol — Metro lines 1, 2 and 3, plus Cercanías — walk south-east down Calle de Espoz y Mina. Number 7 is less than a minute from Sol on the right, easy to spot by the red frontage and gold O'CONNELL ST lettering.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-17-sunday-american-expats-madrid-sol", label: "NFL Sunday 3 January for Americans in Madrid" },
        { href: "/news/nfl-week-17-sunday-mixed-fans-groups-sol", label: "NFL Sun 3 Jan: guide for friends supporting different teams" },
        { href: "/news/nfl-week-17-eagles-49ers-late-sunday-sol", label: "Sun 3 Jan night: Eagles–49ers 22:25 & Broncos–Patriots 02:20" },
        { href: "/news/nfl-week-17-saturday-night-full-schedule-sol", label: "NFL Week 17 full confirmed schedule & Sat 2 Jan night near Sol" },
        { href: "/news/nfl-week-17-early-sunday-games-19h-sol", label: "Early Sunday window (19:00): eight confirmed Week 17 games" },
        { href: "/news/nfl-week-17-lions-bears-late-games-sol", label: "Late window: Raiders–Cardinals 22:05 & Lions–Bears 22:25" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, fans' meeting point for NFL Week 17 on New Year's Sunday 3 January 2027",
    },
    es: {
      title: "NFL semana 17, domingo de Año Nuevo en Sol: 3 de enero de 2027 en hora de Madrid",
      description:
        "NFL semana 17 el domingo 3 de enero de 2027 en hora de Madrid: ocho partidos a las 19:00 con Cowboys–Giants y Dolphins–Bills, Cardinals–Raiders 22:05 y Bears–Lions 22:25. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 17 · Domingo 3 de enero de 2027 · 19:00 / 22:05 / 22:25 Madrid",
      h1: "NFL semana 17 el domingo de Año Nuevo: punto de encuentro junto a Sol, 3 de enero de 2027",
      lead:
        "El primer domingo de 2027 trae la semana 17 de la NFL con once partidos con hora confirmada en horario de Madrid. El domingo 3 de enero arrancan ocho partidos a las 19:00, seguidos de Cardinals–Raiders a las 22:05 y Bears–Lions a las 22:25. O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro abierto de 16:00 a 03:00, con los partidos en directo en nuestras pantallas.",
      screeningName: "Partidos del domingo de la semana 17 de la NFL en directo en O'Connell St",
      sections: [
        {
          title: "Domingo 3 de enero de 2027, hora de Madrid",
          list: [
            "16:00 — apertura",
            "19:00 — Falcons–Saints, Panthers–Seahawks, Browns–Colts, Cowboys–Giants, Dolphins–Bills, Jets–Vikings, Titans–Steelers y Buccaneers–Rams",
            "22:05 — Arizona Cardinals – Las Vegas Raiders",
            "22:25 — Chicago Bears – Detroit Lions",
            "03:00 — cierre del domingo",
          ],
          note: "Horarios confirmados en el calendario de la semana 17 en nfl.com (13:00, 16:05 y 16:25 hora del Este de EE. UU.), pasados a hora de Madrid (+6 horas). Revisa la Agenda más cerca de la fecha por si hubiera ajustes.",
        },
        {
          title: "Arrancar 2027 con la penúltima jornada de temporada regular",
          paras: [
            "La semana 17 cae en pleno fin de semana de Año Nuevo en Madrid, con duelos divisionales clave antes de los playoffs: Cowboys–Giants y Dolphins–Bills destacan en el turno de las 19:00, mientras que el choque de la NFC Norte entre Bears y Lions cierra la franja de la noche a las 22:25 tras Cardinals–Raiders a las 22:05.",
            "Tanto si estás de visita en Madrid por Año Nuevo como si ya has vuelto antes de Reyes, puedes pasar a partir de las 16:00 y preguntar en la barra en qué pantalla ponen a tu equipo.",
          ],
        },
        {
          title: "Cómo llegar a Espoz y Mina 7 desde la Puerta del Sol",
          paras: [
            "Desde la Puerta del Sol — líneas 1, 2 y 3 de Metro y Cercanías — la calle de Espoz y Mina sale del extremo sur-este de la plaza. El número 7 está a menos de un minuto de Sol a mano derecha, con la fachada roja y las letras doradas O'CONNELL ST.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-17-domingo-americanos-en-madrid-sol", label: "NFL del domingo 3 de enero para estadounidenses en Madrid" },
        { href: "/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol", label: "NFL dom 3 ene: guía para amigos de distintos equipos" },
        { href: "/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol", label: "Domingo 3 ene noche: Eagles–49ers 22:25 y Broncos–Patriots 02:20" },
        { href: "/es/noticias/nfl-semana-17-sabado-noche-horarios-sol", label: "NFL semana 17: horarios confirmados y noche del sáb 2 ene en Sol" },
        { href: "/es/noticias/nfl-semana-17-partidos-domingo-19h-sol", label: "Franja de las 19:00: los ocho partidos confirmados de la semana 17" },
        { href: "/es/noticias/nfl-semana-17-lions-bears-noche-sol", label: "Franja nocturna: Raiders–Cardinals 22:05 y Lions–Bears 22:25" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-17-new-year-sunday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro de la semana 17 de la NFL el domingo de Año Nuevo",
    },
  },
};
