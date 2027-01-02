import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth article for NFL Week 15 (18 Dec 17:00, T-1/T-2): Americans and visiting US fans in Madrid
 * for the pre-Christmas NFL weekend (Sat 19 & Sun 20 Dec 2026) — US time-zone conversion, walking
 * from Sol, and how both Saturday night and Sunday fit inside O'Connell St hours.
 * Kick-offs re-verified on nfl.com https://www.nfl.com/schedules/2026/REG15/ (read 18 Dec 2026 ~17:15 Madrid),
 * UTC timestamps converted to Madrid CET (UTC+1):
 *   Sat 19 Dec 22:00Z = 23:00 Seahawks at Eagles (5:00 PM ET / 2:00 PM PT)
 *   Sun 20 Dec 01:20Z = 02:20 Bears at Bills (8:20 PM ET / 5:20 PM PT — Sat night hours 16:00–03:30)
 *   Sun 20 Dec 18:00Z = 19:00 eight games (1:00 PM ET / 10:00 AM PT): Bengals at Panthers, Dolphins at Packers,
 *     Jaguars at Texans, Browns at Giants, Ravens at Steelers, Saints at Buccaneers, Colts at Titans, Falcons at Commanders
 *   Sun 20 Dec 21:05Z = 22:05 Jets at Cardinals (4:05 PM ET / 1:05 PM PT)
 *   Sun 20 Dec 21:25Z = 22:25 Cowboys at Rams, Broncos at Raiders (4:25 PM ET / 1:25 PM PT — Sun hours 16:00–03:00)
 * NOT listed (<60 min before 03:00 close): SNF Lions at Vikings Mon 21 02:20; MNF Patriots at Chiefs Tue 22 02:15.
 * JSON-LD: one Event for Seattle Seahawks at Philadelphia Eagles (Lincoln Financial Field, Philadelphia).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 18 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK15_AMERICANS_MADRID: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-15-americans-in-madrid-sol",
    es: "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol",
  },
  published: "2026-12-18T17:20:00+01:00",
  startDate: "2026-12-19T23:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 15: Seattle Seahawks at Philadelphia Eagles",
  homeTeam: "Philadelphia Eagles",
  awayTeam: "Seattle Seahawks",
  venue: "Lincoln Financial Field",
  venueLocality: "Philadelphia",
  copy: {
    en: {
      title: "Americans in Madrid for NFL Week 15: fans' meeting point near Sol (Sat 19 & Sun 20 Dec)",
      description:
        "Visiting Madrid from the US for the pre-Christmas weekend? Watch NFL Week 15 live at O'Connell St, Espoz y Mina 7, less than a minute from Sol: Sat 19 Dec 23:00 Seahawks–Eagles & 02:20 Bears–Bills, Sun 20 Dec from 19:00.",
      eyebrow: "NFL · Week 15 · Sat 19 & Sun 20 Dec 2026 · Madrid time",
      h1: "Americans in Madrid for NFL Week 15: your fans' meeting point near Puerta del Sol",
      lead:
        "In Madrid for the pre-Christmas weekend and wondering where to catch NFL Week 15 without doing time-zone maths in a hotel room? O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point showing Saturday night's double-header and Sunday's full afternoon and late slates live on our screens.",
      screeningName: "NFL Week 15 weekend live on screen for visiting fans at O'Connell St",
      sections: [
        {
          title: "US kick-off times converted to Madrid (CET = ET + 6h / PT + 9h)",
          list: [
            "Sat 19 Dec, 23:00 Madrid (5:00 PM ET / 2:00 PM PT) — Seattle Seahawks at Philadelphia Eagles",
            "Sun 20 Dec, 02:20 Madrid (8:20 PM ET / 5:20 PM PT Sat) — Chicago Bears at Buffalo Bills (Saturday night hours, open until 03:30)",
            "Sun 20 Dec, 19:00 Madrid (1:00 PM ET / 10:00 AM PT) — Bengals–Panthers, Dolphins–Packers, Jaguars–Texans, Browns–Giants, Ravens–Steelers, Saints–Buccaneers, Colts–Titans, Falcons–Commanders",
            "Sun 20 Dec, 22:05 Madrid (4:05 PM ET / 1:05 PM PT) — New York Jets at Arizona Cardinals",
            "Sun 20 Dec, 22:25 Madrid (4:25 PM ET / 1:25 PM PT) — Dallas Cowboys at Los Angeles Rams · Denver Broncos at Las Vegas Raiders",
          ],
          note: "All kick-offs checked on the NFL Week 15 schedule at nfl.com and converted to Madrid time. Saturday hours are 16:00–03:30; Sunday hours are 16:00–03:00.",
        },
        {
          title: "Why Saturday night and Sunday evening both work easily from central Madrid",
          paras: [
            "In December, Spain is six hours ahead of US Eastern Time and nine hours ahead of Pacific Time. That turns Saturday's 5:00 PM ET game (Seahawks at Eagles) into an easy 23:00 kick-off right after dinner in central Madrid, with Bears at Bills following at 02:20 while the pub stays open until 03:30.",
            "On Sunday 20 December, doors open at 16:00. The 1:00 PM ET slate kicks off at 19:00 Madrid time, leading straight into Jets at Cardinals (22:05) and Cowboys at Rams plus Broncos at Raiders (22:25), all finishing well before our 03:00 Sunday close.",
          ],
        },
        {
          title: "Walking from Sol and when to drop in",
          paras: [
            "From Puerta del Sol — served by Metro lines 1, 2 and 3 plus Cercanías trains — turn south-east down Calle de Espoz y Mina. Number 7 is less than a minute from Sol on the right, easy to spot by its red frontage and gold O'CONNELL ST lettering.",
            "For Seahawks at Eagles on Saturday, arriving around 22:15–22:30 gives you time to settle in before kick-off. On Sunday, coming in around 18:15–18:30 sets you up for the 19:00 window, or drop in from 21:30 for the 22:05 and 22:25 games. Ask at the bar which screen is showing your matchup.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-week-15-tonight-weekend-plan-sol", label: "NFL Week 15 tonight & tomorrow near Sol (Sat 19 & Sun 20 Dec)" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/news/nfl-week-15-saturday-night-double-sol", label: "NFL Week 15 Saturday night: Seahawks–Eagles and Bears–Bills" },
        { href: "/news/nfl-week-15-sunday-plan-sol", label: "NFL Week 15: the Sunday plan near Sol" },
        { href: "/news/nfl-week-15-late-games-sunday-sol", label: "NFL Week 15 late games 22:05 & 22:25: Cowboys–Rams, Broncos–Raiders" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid, Sat 26 and Sun 27 Dec" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, fans' meeting point for Americans and visiting NFL fans in Madrid on Week 15",
    },
    es: {
      title: "Estadounidenses en Madrid en la NFL semana 15: punto de encuentro junto a Sol (19 y 20 dic)",
      description:
        "¿De viaje en Madrid el fin de semana previo a Navidad? Vive la NFL semana 15 en directo en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol: sáb 19 dic 23:00 Eagles–Seahawks y 02:20 Bills–Bears, dom 20 desde las 19:00.",
      eyebrow: "NFL · Semana 15 · Sáb 19 y dom 20 dic 2026 · Hora de Madrid",
      h1: "Estadounidenses y viajeros NFL en Madrid: punto de encuentro junto a Sol en la semana 15",
      lead:
        "Si estás de visita en Madrid el fin de semana antes de Navidad y buscas dónde seguir la semana 15 de la NFL en directo sin líos de cambio horario, O'Connell St (Espoz y Mina 7, a menos de un minuto de Sol) es punto de encuentro para aficiones viajeras con el sábado noche y todo el domingo en nuestras pantallas.",
      screeningName: "Fin de semana NFL semana 15 en directo para visitantes en O'Connell St",
      sections: [
        {
          title: "Horarios de EE. UU. pasados a hora de Madrid (ET +6 h / PT +9 h)",
          list: [
            "Sáb 19 dic, 23:00 Madrid (17:00 ET / 14:00 PT) — Philadelphia Eagles – Seattle Seahawks",
            "Dom 20 dic, 02:20 Madrid (20:20 ET / 17:20 PT del sáb) — Buffalo Bills – Chicago Bears (horario de sábado noche hasta las 03:30)",
            "Dom 20 dic, 19:00 Madrid (13:00 ET / 10:00 PT) — Panthers–Bengals, Packers–Dolphins, Texans–Jaguars, Giants–Browns, Steelers–Ravens, Buccaneers–Saints, Titans–Colts y Commanders–Falcons",
            "Dom 20 dic, 22:05 Madrid (16:05 ET / 13:05 PT) — Arizona Cardinals – New York Jets",
            "Dom 20 dic, 22:25 Madrid (16:25 ET / 13:25 PT) — Los Angeles Rams – Dallas Cowboys · Las Vegas Raiders – Denver Broncos",
          ],
          note: "Todos los horarios están verificados en el calendario de la semana 15 de nfl.com y pasados a hora de Madrid. El sábado abrimos de 16:00 a 03:30 y el domingo de 16:00 a 03:00.",
        },
        {
          title: "Cómo encajan el sábado noche y el domingo desde el centro de Madrid",
          paras: [
            "En diciembre Madrid lleva seis horas de ventaja respecto a la costa Este de EE. UU. y nueve respecto al Pacífico. Así, el Eagles–Seahawks del sábado empieza a las 23:00, justo después de cenar por el centro, y el Bills–Bears de las 02:20 entra dentro de nuestro horario de sábado hasta las 03:30.",
            "El domingo 20 de diciembre abrimos a las 16:00. El bloque principal arranca a las 19:00 y enlaza sin pausa con Cardinals–Jets (22:05), Rams–Cowboys y Raiders–Broncos (22:25), todos dentro de nuestro cierre de domingo a las 03:00.",
          ],
        },
        {
          title: "Cómo llegar desde Sol y a qué hora pasarse",
          paras: [
            "Desde la Puerta del Sol (Metro líneas 1, 2 y 3 y Cercanías), la calle de Espoz y Mina sale del extremo sur-este de la plaza. El número 7 está a menos de un minuto de Sol a mano derecha, con fachada roja y letras doradas O'CONNELL ST.",
            "Para Eagles–Seahawks el sábado conviene pasarse sobre las 22:15–22:30. El domingo puedes acercarte a las 18:15–18:30 para el bloque de las 19:00, o desde las 21:30 si vienes directo a los partidos de las 22:05 y 22:25. Pregunta en la barra en qué pantalla ponemos tu partido.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/nfl-semana-15-hoy-y-manana-sol", label: "NFL semana 15 hoy y mañana en Sol (sáb 19 y dom 20 dic)" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/noticias/nfl-semana-15-noche-del-sabado-sol", label: "NFL semana 15, sábado noche: Eagles–Seahawks y Bills–Bears" },
        { href: "/es/noticias/nfl-semana-15-domingo-sol", label: "NFL semana 15: el plan del domingo en Sol" },
        { href: "/es/noticias/nfl-semana-15-partidos-noche-domingo-sol", label: "NFL semana 15, partidos de la noche: Rams–Cowboys y Raiders–Broncos" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid, sáb 26 y dom 27 dic" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/nfl-week-15-americans-in-madrid-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro para estadounidenses y afición viajera de la NFL en Madrid",
    },
  },
};
