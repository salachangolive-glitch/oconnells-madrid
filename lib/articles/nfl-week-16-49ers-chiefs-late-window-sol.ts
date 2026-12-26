import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Seventh article for NFL Week 16 (T-3 for Sat 26 / T-4 for Sun 27):
 * Sunday 27 December 2026 late window near Puerta del Sol — Titans at Raiders (22:05)
 * and San Francisco 49ers at Kansas City Chiefs (22:25), after-dinner arrival and full finish before 03:00 close.
 * Kick-offs verified via Radar 22 Dec 2026 (nfl.com/schedules REG16), EST + 6 h = Madrid CET:
 *   Sun 27 Dec 22:05: Tennessee Titans at Las Vegas Raiders.
 *   Sun 27 Dec 22:25: San Francisco 49ers at Kansas City Chiefs.
 * Sunday opening hours (lib/venue.ts HOURS): 16:00–03:00.
 * Channel not named. No prices. O'Connell St only.
 * Published 23 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_WEEK16_LATE_WINDOW_49ERS_CHIEFS: MatchArticleData = {
  paths: {
    en: "/news/nfl-week-16-49ers-chiefs-late-window-sol",
    es: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol",
  },
  published: "2026-12-23T10:20:00+01:00",
  startDate: "2026-12-27T22:25:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16: San Francisco 49ers at Kansas City Chiefs",
  homeTeam: "Kansas City Chiefs",
  awayTeam: "San Francisco 49ers",
  venue: "GEHA Field at Arrowhead Stadium",
  venueLocality: "Kansas City",
  copy: {
    en: {
      title: "49ers at Chiefs & Titans at Raiders near Sol · Sun 27 Dec 2026",
      description:
        "NFL Week 16 late Sunday window in Madrid time: Titans at Raiders (22:05) and 49ers at Chiefs (22:25) on Sunday 27 Dec 2026. Fans' meeting point at O'Connell St, less than a minute from Sol, open until 03:00.",
      eyebrow: "NFL · Week 16 · Sunday 27 December 2026 · 22:05 & 22:25 Madrid",
      h1: "49ers at Chiefs (22:25) and Titans at Raiders (22:05): Sunday night NFL near Sol",
      lead:
        "The late Sunday window of NFL Week 16 lands right after dinner in central Madrid: Tennessee Titans at Las Vegas Raiders kicks off at 22:05 and San Francisco 49ers at Kansas City Chiefs follows at 22:25 (Madrid time). O'Connell St at Espoz y Mina 7, less than a minute from Sol, is open on Sunday from 16:00 to 03:00 so you can watch both late games live on our screens all the way to the final whistle.",
      screeningName: "NFL Week 16 late Sunday window: 49ers at Chiefs & Titans at Raiders live at O'Connell St",
      sections: [
        {
          title: "Late Sunday kick-offs in Madrid time (27 December)",
          list: [
            "22:05 Madrid (4:05 PM ET / 1:05 PM PT) — Tennessee Titans at Las Vegas Raiders",
            "22:25 Madrid (4:25 PM ET / 1:25 PM PT) — San Francisco 49ers at Kansas City Chiefs",
          ],
          note: "Verified NFL Week 16 kick-off times from nfl.com, converted to Madrid time (CET).",
        },
        {
          title: "After dinner in Madrid, straight into the 22:05 & 22:25 games",
          paras: [
            "If you are out for an early Sunday dinner around Sol, Barrio de las Letras or Plaza Mayor, arriving between 21:30 and 22:00 gets you settled before the 19:00 slate wraps up and the 22:05 and 22:25 kick-offs begin.",
            "With Sunday closing at 03:00, there is plenty of margin for both late games to finish in full without rushing out during the fourth quarter.",
          ],
        },
        {
          title: "Fans' meeting point less than a minute from Sol",
          paras: [
            "Whether you follow the 49ers, the Chiefs, the Titans, the Raiders or simply want late-evening NFL in the centre of Madrid, Espoz y Mina 7 sits less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol).",
            "Doors open at 16:00 on Sunday, so you can also come earlier for the six 19:00 kick-offs and stay straight through the late window.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      links: [
        { href: "/news/nfl-week-16-sunday-arrival-plan-sol", label: "Sun 27 Dec arrival times & evening plan near Sol (19:00 to 49ers–Chiefs 22:25)" },
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", label: "Christmas night Fri 25 Dec: Bills–Broncos 22:30 & Rams–Seahawks 02:15" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/news/nfl-week-16-sunday-27-december-sol", label: "Sunday 27 Dec: 19:00 games to 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-post-christmas-weekend-sol", label: "Post-Christmas NFL weekend: Sat 26 & Sun 27 Dec" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol showing NFL Week 16 late Sunday games",
    },
    es: {
      title: "49ers–Chiefs y Titans–Raiders en Sol · dom 27 dic 2026",
      description:
        "Franja nocturna de la NFL semana 16 en hora de Madrid: Titans–Raiders (22:05) y 49ers–Chiefs (22:25) el domingo 27 dic 2026. Punto de encuentro en O'Connell St, a menos de un minuto de Sol, hasta las 03:00.",
      eyebrow: "NFL · Semana 16 · Domingo 27 de diciembre de 2026 · 22:05 y 22:25 Madrid",
      h1: "49ers–Chiefs (22:25) y Titans–Raiders (22:05): la franja nocturna de NFL junto a Sol",
      lead:
        "La franja nocturna del domingo de la semana 16 de la NFL encaja justo después de cenar por el centro de Madrid: Tennessee Titans–Las Vegas Raiders arranca a las 22:05 y San Francisco 49ers–Kansas City Chiefs a las 22:25 (hora de Madrid). O'Connell St en Espoz y Mina 7, a menos de un minuto de Sol, abre el domingo de 16:00 a 03:00 para ver ambos partidos en directo hasta el final.",
      screeningName: "Franja nocturna NFL semana 16: 49ers–Chiefs y Titans–Raiders en directo en O'Connell St",
      sections: [
        {
          title: "Horarios de la franja nocturna en hora de Madrid (27 de diciembre)",
          list: [
            "22:05 Madrid (16:05 ET / 13:05 PT) — Tennessee Titans at Las Vegas Raiders",
            "22:25 Madrid (16:25 ET / 13:25 PT) — San Francisco 49ers at Kansas City Chiefs",
          ],
          note: "Horarios verificados de la semana 16 en nfl.com, pasados a hora de Madrid (CET).",
        },
        {
          title: "Después de cenar en el centro, directo a los partidos de las 22:05 y 22:25",
          paras: [
            "Si cenas por Sol, el Barrio de las Letras o la Plaza Mayor, acercarte entre las 21:30 y las 22:00 te permite enganchar el tramo final de la tanda de las 19:00 y seguir desde el inicio con Titans–Raiders y 49ers–Chiefs.",
            "Con cierre el domingo a las 03:00, hay margen de sobra para ver el último cuarto de ambos encuentros sin prisas.",
          ],
        },
        {
          title: "Punto de encuentro a menos de un minuto de Sol",
          paras: [
            "Tanto si sigues a 49ers, Chiefs, Titans o Raiders como si buscas NFL en directo el domingo por la noche en el centro, Espoz y Mina 7 está a menos de un minuto a pie de la Puerta del Sol (Metro líneas 1, 2 y 3, y Cercanías Sol).",
            "Abrimos a las 16:00, así que también puedes empezar con los seis partidos de las 19:00 y encadenar toda la jornada.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 en Sol",
      links: [
        { href: "/es/noticias/nfl-semana-16-domingo-llegada-plan-sol", label: "Domingo 27 dic: a qué hora llegar y plan de tarde-noche junto a Sol" },
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", label: "Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", label: "Domingo 27 dic: de las 19:00 a 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-finde-tras-navidad-sol", label: "Fin de semana NFL tras Navidad: sáb 26 y dom 27 dic" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "What's On" },
      ],
      other: {
        href: "/news/nfl-week-16-49ers-chiefs-late-window-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol con la franja nocturna de NFL semana 16",
    },
  },
};
