import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Eighth article for NFL Week 16 (T-2 for Christmas Day Fri 25 Dec 2026):
 * Fans' meeting point & full Christmas Day doubleheader plan near Puerta del Sol —
 * Green Bay Packers at Chicago Bears (19:00 Madrid) and Buffalo Bills at Denver Broncos (22:30 Madrid).
 * Kick-offs verified via Radar 22 Dec 2026 (nfl.com/schedules REG16), EST + 6 h = Madrid CET:
 *   Fri 25 Dec 19:00 (1:00 PM ET / 10:00 AM PT): Green Bay Packers at Chicago Bears.
 *   Fri 25 Dec 22:30 (4:30 PM ET / 1:30 PM PT): Buffalo Bills at Denver Broncos.
 * Friday opening hours (lib/venue.ts HOURS): 16:00–03:30.
 * Channel not named. No prices, no reservations wording, no prohibited terms. O'Connell St only.
 * Published 23 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_CHRISTMAS_DAY_MEETING_POINT_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol",
    es: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol",
  },
  published: "2026-12-23T17:10:00+01:00",
  startDate: "2026-12-25T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16 Christmas Day: Chicago Bears vs Green Bay Packers",
  videoFlyer: true,
  upcomingNotice: {
    throughYmd: "2026-12-25",
    en: {
      badge: "Upcoming game",
      text: "Chicago Bears vs Green Bay Packers (NFL Week 16, Soldier Field) — Friday 25 December 2026, 19:00 CET. Fans' meeting point at O'Connell St, Calle de Espoz y Mina 7, less than a minute from Sol.",
    },
    es: {
      badge: "Próximo partido",
      text: "Chicago Bears vs Green Bay Packers (NFL semana 16, Soldier Field) — viernes 25 de diciembre de 2026, 19:00 CET. Punto de encuentro en O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Sol.",
    },
  },
  homeTeam: "Chicago Bears",
  awayTeam: "Green Bay Packers",
  venue: "Soldier Field",
  venueLocality: "Chicago",
  copy: {
    en: {
      title: "Chicago Bears vs Green Bay Packers: NFL Christmas Day near Sol",
      description:
        "Chicago Bears vs Green Bay Packers (Soldier Field), Friday 25 December 2026, 19:00 CET: fans' meeting point at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL · Week 16 · Christmas Day · Friday 25 December 2026 · 19:00 & 22:30 Madrid",
      h1: "Chicago Bears vs Green Bay Packers: Christmas Day NFL meeting point near Sol",
      lead:
        "Spending Christmas Day in central Madrid and looking for live NFL? Chicago Bears vs Green Bay Packers (NFL Week 16, Soldier Field) kicks off on Friday 25 December 2026 at 19:00 CET, and Buffalo Bills vs Denver Broncos follows at 22:30 CET (Madrid time). O'Connell St at Calle de Espoz y Mina 7, less than a minute from Sol, is the fans' meeting point for both games live on our screens, open from 16:00 to 03:30.",
      screeningName: "NFL Christmas Day doubleheader: Packers at Bears & Bills at Broncos live at O'Connell St",
      sections: [
        {
          title: "Christmas Day doubleheader in Madrid time (Friday 25 December)",
          list: [
            "19:00 CET Madrid (1:00 PM ET / 12:00 PM CT) — Chicago Bears vs Green Bay Packers, Soldier Field",
            "22:30 Madrid (4:30 PM ET / 1:30 PM PT) — Buffalo Bills at Denver Broncos",
          ],
          note: "Verified NFL Week 16 Christmas Day kick-off times from nfl.com, converted to Madrid time (CET).",
        },
        {
          title: "When to arrive for one game or the full doubleheader",
          paras: [
            "Doors open at 16:00 on Friday 25 December 2026. If you are coming for Chicago Bears vs Green Bay Packers at 19:00 CET, arriving between 18:15 and 18:40 gives you time to settle in before the 19:00 kick-off.",
            "Staying for Buffalo Bills at Denver Broncos at 22:30 — or joining after Christmas dinner in central Madrid — works smoothly: the second game kicks off right after the early window wraps up, and Friday closing at 03:30 leaves ample margin for the final whistle.",
          ],
        },
        {
          title: "Easy walk from Puerta del Sol, Plaza Mayor and Barrio de las Letras",
          paras: [
            "Whether you are travelling from the US, visiting Madrid for the holidays or living in town, O'Connell St sits at Espoz y Mina 7, less than a minute on foot from Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol).",
            "It is an easy walk from Plaza Mayor, Gran Vía and Barrio de las Letras, making it straightforward for Packers, Bears, Bills and Broncos fans to meet up before kick-off on Christmas Day.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      links: [
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", label: "Christmas night Fri 25 Dec: Bills–Broncos 22:30 & Rams–Seahawks 02:15" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-day-friday-25-december-sol", label: "NFL Christmas Day Fri 25 Dec near Sol: overview & directions" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Sun 27 Dec late window: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-sunday-27-december-sol", label: "Sunday 27 Dec: 19:00 games to 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol showing NFL Christmas Day games live",
    },
    es: {
      title: "Chicago Bears vs Green Bay Packers: NFL de Navidad junto a Sol",
      description:
        "Chicago Bears vs Green Bay Packers (Soldier Field), viernes 25 de diciembre de 2026, 19:00 CET: punto de encuentro en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 16 · Día de Navidad · Viernes 25 de diciembre de 2026 · 19:00 y 22:30 Madrid",
      h1: "Chicago Bears vs Green Bay Packers: punto de encuentro NFL en Navidad junto a Sol",
      lead:
        "¿Pasas el día de Navidad en el centro de Madrid y buscas NFL en directo? Chicago Bears vs Green Bay Packers (NFL semana 16, Soldier Field) arranca el viernes 25 de diciembre de 2026 a las 19:00 CET, y Buffalo Bills vs Denver Broncos sigue a las 22:30 CET (hora de Madrid). O'Connell St, en Calle de Espoz y Mina 7, a menos de un minuto de Sol, es el punto de encuentro para ver ambos partidos en directo en nuestras pantallas, abierto de 16:00 a 03:30.",
      screeningName: "Doble sesión NFL de Navidad: Packers–Bears y Bills–Broncos en directo en O'Connell St",
      sections: [
        {
          title: "Doble sesión del día de Navidad en hora de Madrid (viernes 25 de diciembre)",
          list: [
            "19:00 CET Madrid (13:00 ET / 12:00 CT) — Chicago Bears vs Green Bay Packers, Soldier Field",
            "22:30 Madrid (16:30 ET / 13:30 PT) — Buffalo Bills en Denver Broncos",
          ],
          note: "Horarios verificados de la semana 16 de la NFL en nfl.com, convertidos a hora de Madrid (CET).",
        },
        {
          title: "A qué hora llegar para un partido o para la doble sesión completa",
          paras: [
            "El viernes 25 de diciembre de 2026 abrimos desde las 16:00. Si vienes para Chicago Bears vs Green Bay Packers a las 19:00 CET, llegar entre las 18:15 y las 18:40 te permite acomodarte antes del saque de las 19:00.",
            "Para enlazar con Buffalo Bills en Denver Broncos a las 22:30 —o sumarte después de cenar por el centro— el encaje es directo: el segundo encuentro empieza justo al cerrar el primero y el cierre del viernes a las 03:30 da margen completo hasta el final.",
          ],
        },
        {
          title: "A pie desde Puerta del Sol, Plaza Mayor y Barrio de las Letras",
          paras: [
            "Tanto si viajas desde Estados Unidos como si pasas las fiestas en Madrid, O'Connell St está en Espoz y Mina 7, a menos de un minuto a pie de la Puerta del Sol (Metro líneas 1, 2 y 3, y Cercanías Sol).",
            "Queda a un paseo corto desde Plaza Mayor, Gran Vía y Barrio de las Letras, un punto de encuentro cómodo para seguidores de Packers, Bears, Bills y Broncos en el día de Navidad.",
          ],
        },
      ],
      find: "Dónde encontrarnos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 junto a Sol",
      links: [
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", label: "Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol", label: "NFL día de Navidad vie 25 dic junto a Sol: resumen y cómo llegar" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-domingo-27-diciembre-sol", label: "Domingo 27 dic: de las 19:00 a 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
      ],
      other: {
        href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol con la NFL de Navidad en directo",
    },
  },
};
