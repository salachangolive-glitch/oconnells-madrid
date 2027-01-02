import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Ninth article for NFL Week 16 (T-1 for Christmas Day Fri 25 Dec 2026):
 * Practical arrival timing and how to get to O'Connell St from Puerta del Sol on Christmas Day.
 * Kick-offs from Radar 24 Dec 2026 (nfl.com/schedules REG16), Madrid CET:
 *   Fri 25 Dec 19:00 (1:00 PM ET): Green Bay Packers at Chicago Bears.
 *   Fri 25 Dec 22:30 (4:30 PM ET): Buffalo Bills at Denver Broncos.
 *   Sat 26 Dec 02:15 Madrid: Los Angeles Rams at Seattle Seahawks (within Friday night hours, close 03:30).
 * Friday opening hours: 16:00–03:30. Channel names, amounts and booking wording omitted.
 * Published 24 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_CHRISTMAS_DAY_ARRIVAL_METRO_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-christmas-day-arrival-metro-sol",
    es: "/es/noticias/nfl-navidad-como-llegar-hora-sol",
  },
  published: "2026-12-24T10:00:00+01:00",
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
      title: "NFL Christmas Day near Sol: arrival times & how to get here",
      description:
        "Christmas Day NFL in Madrid, Friday 25 December 2026: when to arrive and how to reach O'Connell St from Sol by Metro, Cercanías or on foot. Open 16:00–03:30.",
      eyebrow: "NFL · Week 16 · Christmas Day · Friday 25 December 2026 · how to get here",
      h1: "NFL on Christmas Day: when to arrive and how to get to O'Connell St from Sol",
      lead:
        "Christmas Day, Friday 25 December 2026, brings three NFL Week 16 games in Madrid time: Green Bay Packers at Chicago Bears at 19:00 (1:00 PM ET), Buffalo Bills at Denver Broncos at 22:30 (4:30 PM ET), and Los Angeles Rams at Seattle Seahawks at 02:15 on Saturday night. O'Connell St, Calle de Espoz y Mina 7, is a fans' meeting point less than a minute from Sol, open on Friday from 16:00 to 03:30, with all three games live on our screens.",
      screeningName: "NFL Christmas Day live at O'Connell St: Packers at Bears, Bills at Broncos & Rams at Seahawks",
      sections: [
        {
          title: "Christmas Day NFL times in Madrid",
          list: [
            "16:00 — O'Connell St opens (Friday hours 16:00–03:30)",
            "19:00 Madrid (1:00 PM ET) — Green Bay Packers at Chicago Bears, Soldier Field",
            "22:30 Madrid (4:30 PM ET) — Buffalo Bills at Denver Broncos",
            "02:15 Madrid, Saturday 26 December — Los Angeles Rams at Seattle Seahawks, within Friday night hours",
            "03:30 — Friday night closing time",
          ],
          note: "NFL Week 16 kick-off times as listed by Radar on 24 December 2026 (nfl.com/schedules), converted to Madrid time (CET).",
        },
        {
          title: "When to arrive on Christmas Day",
          paras: [
            "Christmas Day in central Madrid is quieter than a normal Friday afternoon, so the walk from Sol is relaxed. Coming for Packers at Bears at 19:00, arriving any time after 16:00 lets you settle in; around 18:15–18:40 is a comfortable window before kick-off.",
            "If you join for Bills at Broncos at 22:30 after Christmas dinner, aim to be here shortly before the second kick-off. For Rams at Seahawks at 02:15, the late kick-off still leaves more than an hour before the 03:30 close.",
          ],
        },
        {
          title: "By Metro or Cercanías to Sol",
          paras: [
            "Puerta del Sol is served by Metro lines 1, 2 and 3 and by Cercanías Sol. On a public holiday, Metro and Cercanías can run on a reduced timetable, so check the service before you travel.",
            "Leave the station at Puerta del Sol, head for the south-east side of the square towards Calle de Espoz y Mina, and walk down the street to number 7. It is less than a minute from Sol.",
          ],
        },
        {
          title: "Walking from Plaza Mayor, Gran Vía, Ópera and Callao",
          paras: [
            "From Plaza Mayor, walk north through the streets towards Sol and continue to Espoz y Mina; it is a short walk. From Gran Vía, come down towards Sol and cross the square to Espoz y Mina.",
            "From Ópera, follow Calle Mayor towards Sol, then turn into Espoz y Mina. From Callao, walk down towards Sol along the pedestrian streets and carry on to Espoz y Mina 7. All of these routes end at the same door, a fans' meeting point for NFL on Christmas Day.",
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
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-christmas-day-friday-25-december-sol", label: "NFL Christmas Day Fri 25 Dec near Sol: overview & directions" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-christmas-in-madrid-sol", label: "NFL Week 16: Christmas in Madrid" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-navidad-como-llegar-hora-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol, fans' meeting point for NFL on Christmas Day",
    },
    es: {
      title: "NFL en Navidad junto a Sol: a qué hora llegar y cómo venir",
      description:
        "NFL el día de Navidad en Madrid, viernes 25 de diciembre de 2026: a qué hora llegar y cómo llegar a O'Connell St desde Sol en Metro, Cercanías o a pie. Abierto 16:00–03:30.",
      eyebrow: "NFL · Semana 16 · Día de Navidad · Viernes 25 de diciembre de 2026 · cómo llegar",
      h1: "NFL el día de Navidad: a qué hora llegar y cómo llegar a O'Connell St desde Sol",
      lead:
        "El día de Navidad, viernes 25 de diciembre de 2026, trae tres partidos de la semana 16 de la NFL en hora de Madrid: Green Bay Packers en Chicago Bears a las 19:00 (13:00 ET), Buffalo Bills en Denver Broncos a las 22:30 (16:30 ET) y Los Angeles Rams en Seattle Seahawks a las 02:15 de la madrugada del sábado. O'Connell St, Calle de Espoz y Mina 7, es punto de encuentro a menos de un minuto de Sol, abierto el viernes de 16:00 a 03:30, con los tres partidos en directo en nuestras pantallas.",
      screeningName: "NFL del día de Navidad en directo en O'Connell St: Packers–Bears, Bills–Broncos y Rams–Seahawks",
      sections: [
        {
          title: "Horarios de la NFL de Navidad en Madrid",
          list: [
            "16:00 — apertura de O'Connell St (horario del viernes 16:00–03:30)",
            "19:00 Madrid (13:00 ET) — Green Bay Packers en Chicago Bears, Soldier Field",
            "22:30 Madrid (16:30 ET) — Buffalo Bills en Denver Broncos",
            "02:15 Madrid, sábado 26 de diciembre — Los Angeles Rams en Seattle Seahawks, dentro del horario de la noche del viernes",
            "03:30 — cierre de la noche del viernes",
          ],
          note: "Horarios de la semana 16 de la NFL según Radar el 24 de diciembre de 2026 (nfl.com/schedules), convertidos a hora de Madrid (CET).",
        },
        {
          title: "A qué hora llegar el día de Navidad",
          paras: [
            "El día de Navidad el centro de Madrid está más tranquilo que un viernes cualquiera por la tarde, así que el paseo desde Sol es cómodo. Si vienes para Packers–Bears a las 19:00, llegar en cualquier momento desde las 16:00 te permite acomodarte; entre las 18:15 y las 18:40 es una franja cómoda antes del saque.",
            "Si te sumas a Bills–Broncos a las 22:30 después de la cena de Navidad, procura estar aquí poco antes del segundo saque. Para Rams–Seahawks a las 02:15, el inicio tardío deja aún más de una hora antes del cierre de las 03:30.",
          ],
        },
        {
          title: "En Metro o Cercanías hasta Sol",
          paras: [
            "La Puerta del Sol tiene parada de Metro en las líneas 1, 2 y 3 y de Cercanías Sol. En festivo, Metro y Cercanías pueden funcionar con horario reducido, así que comprueba el servicio antes de salir.",
            "Sal de la estación en la Puerta del Sol, dirígete al lado sureste de la plaza hacia la calle de Espoz y Mina y baja por la calle hasta el número 7. Está a menos de un minuto de Sol.",
          ],
        },
        {
          title: "A pie desde Plaza Mayor, Gran Vía, Ópera y Callao",
          paras: [
            "Desde Plaza Mayor, camina hacia el norte por las calles que llevan a Sol y sigue hasta Espoz y Mina; es un paseo corto. Desde Gran Vía, baja hacia Sol y cruza la plaza hasta Espoz y Mina.",
            "Desde Ópera, sigue la calle Mayor hacia Sol y entra en Espoz y Mina. Desde Callao, baja hacia Sol por las calles peatonales y continúa hasta Espoz y Mina 7. Todas estas rutas terminan en la misma puerta, punto de encuentro para la NFL del día de Navidad.",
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
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol", label: "NFL día de Navidad vie 25 dic junto a Sol: resumen y cómo llegar" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-navidad-en-madrid-sol", label: "NFL semana 16: Navidad en Madrid" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
      ],
      other: {
        href: "/news/nfl-christmas-day-arrival-metro-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol, punto de encuentro para la NFL del día de Navidad",
    },
  },
};
