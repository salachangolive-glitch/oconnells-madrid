import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Eleventh article for NFL Week 16 (T-0 Christmas Day, Fri 25 Dec 2026):
 * Game-day hour-by-hour plan for Christmas Day NFL live near Puerta del Sol,
 * plus what follows on Saturday 26 Dec and Sunday 27 Dec.
 * Kick-offs from Radar 24 Dec 2026 (nfl.com/schedules REG16), Madrid CET:
 *   Fri 25 Dec 19:00 (1:00 PM ET): Green Bay Packers at Chicago Bears.
 *   Fri 25 Dec 22:30 (4:30 PM ET): Buffalo Bills at Denver Broncos.
 *   Sat 26 Dec 02:15 Madrid: Los Angeles Rams at Seattle Seahawks (Friday night hours, close 03:30).
 *   Sat 26 Dec 22:30: Cincinnati Bengals at Indianapolis Colts; Sun 27 Dec 02:00: Washington Commanders at Minnesota Vikings.
 *   Sun 27 Dec 19:00 early window; 22:05 Titans at Raiders; 22:25 49ers at Chiefs.
 * Friday & Saturday hours: 16:00–03:30; Sunday: 16:00–03:00.
 * Channel names, amounts and booking wording omitted.
 * Published 25 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_CHRISTMAS_DAY_TONIGHT_GAME_DAY_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-christmas-day-tonight-game-day-sol",
    es: "/es/noticias/nfl-navidad-hoy-partidos-sol",
  },
  published: "2026-12-25T10:00:00+01:00",
  startDate: "2026-12-25T19:00:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16 Christmas Day: Chicago Bears vs Green Bay Packers",
  videoFlyer: true,
  upcomingNotice: {
    throughYmd: "2026-12-25",
    en: {
      badge: "Today's games",
      text: "Christmas Day NFL today (Fri 25 Dec 2026): Packers at Bears (19:00), Bills at Broncos (22:30) and Rams at Seahawks (02:15 Sat). Fans' meeting point at O'Connell St, Calle de Espoz y Mina 7, less than a minute from Sol.",
    },
    es: {
      badge: "Partidos de hoy",
      text: "NFL hoy día de Navidad (vie 25 dic 2026): Packers–Bears (19:00), Bills–Broncos (22:30) y Rams–Seahawks (02:15 sáb). Punto de encuentro en O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Sol.",
    },
  },
  homeTeam: "Chicago Bears",
  awayTeam: "Green Bay Packers",
  venue: "Soldier Field",
  venueLocality: "Chicago",
  copy: {
    en: {
      title: "NFL Christmas Day live today near Sol · Fri 25 Dec 2026",
      description:
        "Game-day guide for Christmas Day NFL today in Madrid (Fri 25 Dec 2026): Packers–Bears 19:00, Bills–Broncos 22:30 and Rams–Seahawks 02:15 live at O'Connell St, less than a minute from Sol.",
      eyebrow: "NFL · Week 16 · Christmas Day · Friday 25 December 2026 · game day",
      h1: "NFL Christmas Day live today near Sol: game-day schedule from 16:00 to 03:30",
      lead:
        "Christmas Day is here in Madrid, and O'Connell St opens at 16:00 at Calle de Espoz y Mina 7, less than a minute from Sol, as a fans' meeting point for today's full NFL Week 16 slate: Green Bay Packers at Chicago Bears at 19:00 (1:00 PM ET), Buffalo Bills at Denver Broncos at 22:30 (4:30 PM ET), and Los Angeles Rams at Seattle Seahawks at 02:15 on Saturday morning — all live on our screens until we close at 03:30.",
      screeningName: "NFL Christmas Day game-day screenings live at O'Connell St near Sol",
      sections: [
        {
          title: "Today's Christmas Day timeline (Madrid time)",
          list: [
            "16:00 — Doors open at O'Connell St, Calle de Espoz y Mina 7 (Friday hours 16:00–03:30)",
            "19:00 CET (1:00 PM ET / 10:00 AM PT) — Green Bay Packers at Chicago Bears, Soldier Field",
            "22:30 CET (4:30 PM ET / 1:30 PM PT) — Buffalo Bills at Denver Broncos",
            "02:15 CET (Saturday 26 December) — Los Angeles Rams at Seattle Seahawks, within Friday night opening hours",
            "03:30 — Friday night close",
          ],
          note: "NFL Week 16 kick-off times verified via Radar on 24 December 2026 (nfl.com/schedules), converted to Madrid CET.",
        },
        {
          title: "How to pace Christmas Day in central Madrid",
          paras: [
            "If you are spending Christmas afternoon around Puerta del Sol, Plaza Mayor or the Literary Quarter, stopping in between 18:00 and 18:45 puts you in place well before Packers at Bears kicks off at 19:00.",
            "Those having Christmas dinner in central Madrid can walk over right after the meal for Bills at Broncos at 22:30, and night owls can stay on for Rams at Seahawks at 02:15 without rushing out before the 03:30 close.",
          ],
        },
        {
          title: "Rest of NFL Week 16: Saturday 26 & Sunday 27 December",
          list: [
            "Saturday 26 December (open 16:00–03:30): Cincinnati Bengals at Indianapolis Colts at 22:30; Washington Commanders at Minnesota Vikings at 02:00 on Sunday morning",
            "Sunday 27 December (open 16:00–03:00): early Sunday window at 19:00, Tennessee Titans at Las Vegas Raiders at 22:05, and San Francisco 49ers at Kansas City Chiefs at 22:25",
            "Monday 28 December (02:20 CET, within Sunday night hours): Jacksonville Jaguars at Dallas Cowboys",
          ],
        },
        {
          title: "Quick directions from Puerta del Sol",
          paras: [
            "From Puerta del Sol (Metro lines 1, 2 and 3, plus Cercanías Sol), head to the south-east side of the square and turn onto Calle de Espoz y Mina. Number 7 is less than a minute from Sol on foot.",
            "Whether you are visiting Madrid for Christmas or live in the city, O'Connell St is a central fans' meeting point for every NFL Week 16 window.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      links: [
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol", label: "Christmas night Fri 25 Dec: Bills–Broncos 22:30 & Rams–Seahawks 02:15" },
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-49ers-chiefs-late-window-sol", label: "Late Sunday window Sun 27 Dec: Titans–Raiders 22:05 & 49ers–Chiefs 22:25" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-navidad-hoy-partidos-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol, fans' meeting point for Christmas Day NFL live in Madrid",
    },
    es: {
      title: "NFL hoy día de Navidad junto a Sol · vie 25 dic 2026",
      description:
        "Guía de partido para hoy día de Navidad en Madrid (vie 25 dic 2026): Packers–Bears 19:00, Bills–Broncos 22:30 y Rams–Seahawks 02:15 en directo en O'Connell St, a menos de un minuto de Sol.",
      eyebrow: "NFL · Semana 16 · Día de Navidad · Viernes 25 de diciembre de 2026 · hoy",
      h1: "NFL hoy día de Navidad junto a Sol: horarios en directo de 16:00 a 03:30",
      lead:
        "Llega el día de Navidad a Madrid y O'Connell St abre a las 16:00 en Calle de Espoz y Mina 7, a menos de un minuto de Sol, como punto de encuentro para la jornada navideña de la NFL semana 16: Green Bay Packers en Chicago Bears a las 19:00 (13:00 ET), Buffalo Bills en Denver Broncos a las 22:30 (16:30 ET) y Los Angeles Rams en Seattle Seahawks a las 02:15 de la madrugada del sábado, todo en directo en nuestras pantallas hasta el cierre de las 03:30.",
      screeningName: "Jornada de Navidad de la NFL en directo hoy en O'Connell St junto a Sol",
      sections: [
        {
          title: "Horarios de hoy día de Navidad (hora de Madrid)",
          list: [
            "16:00 — Apertura de O'Connell St, Calle de Espoz y Mina 7 (horario del viernes 16:00–03:30)",
            "19:00 CET (13:00 ET / 10:00 PT) — Green Bay Packers en Chicago Bears, Soldier Field",
            "22:30 CET (16:30 ET / 13:30 PT) — Buffalo Bills en Denver Broncos",
            "02:15 CET (sábado 26 de diciembre) — Los Angeles Rams en Seattle Seahawks, dentro del horario de la noche del viernes",
            "03:30 — Cierre de la noche del viernes",
          ],
          note: "Horarios de la semana 16 de la NFL verificados por Radar el 24 de diciembre de 2026 (nfl.com/schedules), convertidos a hora de Madrid (CET).",
        },
        {
          title: "Cómo organizar la tarde y noche de Navidad en el centro",
          paras: [
            "Si pasas la tarde de Navidad por la Puerta del Sol, Plaza Mayor o el Barrio de las Letras, pasarte entre las 18:00 y las 18:45 te deja ya situado antes del saque de Packers–Bears a las 19:00.",
            "Quienes cenen por el centro pueden venir a pie al terminar para Bills–Broncos a las 22:30, y quienes alarguen la noche tienen Rams–Seahawks a las 02:15 con margen hasta el cierre de las 03:30.",
          ],
        },
        {
          title: "Resto de la semana 16: sábado 26 y domingo 27 de diciembre",
          list: [
            "Sábado 26 de diciembre (abierto 16:00–03:30): Cincinnati Bengals en Indianapolis Colts a las 22:30; Washington Commanders en Minnesota Vikings a las 02:00 de la madrugada del domingo",
            "Domingo 27 de diciembre (abierto 16:00–03:00): franja de las 19:00, Tennessee Titans en Las Vegas Raiders a las 22:05 y San Francisco 49ers en Kansas City Chiefs a las 22:25",
            "Lunes 28 de diciembre (02:20 CET, dentro del horario de la noche del domingo): Jacksonville Jaguars en Dallas Cowboys",
          ],
        },
        {
          title: "Cómo llegar desde la Puerta del Sol",
          paras: [
            "Desde la Puerta del Sol (Metro líneas 1, 2 y 3, además de Cercanías Sol), ve hacia el lado sureste de la plaza y entra por la calle de Espoz y Mina. El número 7 está a menos de un minuto de Sol a pie.",
            "Tanto si estás de visita en Madrid por Navidad como si vives aquí, O'Connell St es punto de encuentro en el centro para cada franja de la semana 16 de la NFL.",
          ],
        },
      ],
      find: "Dónde encontrarnos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 junto a Sol",
      links: [
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol", label: "Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15" },
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol", label: "Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
      ],
      other: {
        href: "/news/nfl-christmas-day-tonight-game-day-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol, punto de encuentro para ver hoy la NFL del día de Navidad en Madrid",
    },
  },
};
