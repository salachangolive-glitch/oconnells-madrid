import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Tenth article for NFL Week 16 (T-1, 17:00 pass for Christmas Day Fri 25 Dec 2026):
 * Late Christmas night plan after dinner in Madrid: Bills at Broncos (22:30) and Rams at Seahawks (02:15).
 * Kick-offs verified via Radar 24 Dec 2026 (nfl.com/schedules REG16), Madrid CET:
 *   Fri 25 Dec 19:00 (1:00 PM ET): Green Bay Packers at Chicago Bears.
 *   Fri 25 Dec 22:30 (4:30 PM ET): Buffalo Bills at Denver Broncos.
 *   Sat 26 Dec 02:15 Madrid (8:15 PM ET): Los Angeles Rams at Seattle Seahawks (within Friday night hours, close 03:30).
 * Friday opening hours: 16:00–03:30. Channel names and prices omitted.
 * Published 24 Dec 2026 17:15 pass, routine «OC eventos importantes con antelación».
 */
export const NFL_CHRISTMAS_NIGHT_BILLS_BRONCOS_RAMS_SEAHAWKS_SOL: MatchArticleData = {
  paths: {
    en: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol",
    es: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol",
  },
  published: "2026-12-24T17:15:00+01:00",
  startDate: "2026-12-25T22:30:00+01:00",
  sport: "American football",
  sportsEventName: "NFL Week 16 Christmas Night: Buffalo Bills at Denver Broncos",
  homeTeam: "Denver Broncos",
  awayTeam: "Buffalo Bills",
  venue: "Empower Field at Mile High",
  venueLocality: "Denver",
  upcomingNotice: {
    throughYmd: "2026-12-25",
    en: {
      badge: "Christmas night NFL",
      text: "Buffalo Bills at Denver Broncos (22:30 CET) and Los Angeles Rams at Seattle Seahawks (02:15 CET) — Friday 25 December 2026. Fans' meeting point at O'Connell St, Calle de Espoz y Mina 7, less than a minute from Sol, open until 03:30.",
    },
    es: {
      badge: "NFL noche de Navidad",
      text: "Buffalo Bills en Denver Broncos (22:30 CET) y Los Angeles Rams en Seattle Seahawks (02:15 CET) — viernes 25 de diciembre de 2026. Punto de encuentro en O'Connell St, Calle de Espoz y Mina 7, a menos de un minuto de Sol, abierto hasta las 03:30.",
    },
  },
  copy: {
    en: {
      title: "NFL Christmas night near Sol: Bills–Broncos 22:30 & Rams–Seahawks 02:15",
      description:
        "After Christmas dinner in Madrid on Friday 25 December 2026: Buffalo Bills at Denver Broncos (22:30) and Rams at Seahawks (02:15) live at O'Connell St, less than a minute from Sol, open 16:00–03:30.",
      eyebrow: "NFL · Week 16 · Christmas Night · Friday 25 December 2026 · 22:30 & 02:15 Madrid",
      h1: "After Christmas dinner in Madrid: Bills at Broncos (22:30) and Rams at Seahawks (02:15) near Sol",
      lead:
        "If your Christmas Day in Madrid starts with family lunch or an early dinner, the NFL Week 16 night slate fits right after. On Friday 25 December 2026, Buffalo Bills at Denver Broncos kicks off at 22:30 Madrid time (4:30 PM ET), followed by Los Angeles Rams at Seattle Seahawks at 02:15 (8:15 PM ET) in the early hours of Saturday. O'Connell St at Calle de Espoz y Mina 7, less than a minute from Sol, is a fans' meeting point open from 16:00 until 03:30 with the games live on our screens.",
      screeningName: "NFL Christmas night live at O'Connell St: Bills at Broncos (22:30) & Rams at Seahawks (02:15)",
      sections: [
        {
          title: "Christmas Day evening and late-night times in Madrid (CET)",
          list: [
            "16:00 — O'Connell St opens (Friday hours 16:00–03:30)",
            "19:00 Madrid (1:00 PM ET / 10:00 AM PT) — Green Bay Packers at Chicago Bears",
            "22:30 Madrid (4:30 PM ET / 1:30 PM PT) — Buffalo Bills at Denver Broncos",
            "02:15 Madrid, Saturday 26 December (8:15 PM ET / 5:15 PM PT) — Los Angeles Rams at Seattle Seahawks",
            "03:30 — Friday night closing time",
          ],
          note: "Confirmed NFL Week 16 kick-off times from Radar on 24 December 2026 (nfl.com/schedules), converted from US Eastern (EST) to Madrid time (+6 hours).",
        },
        {
          title: "Joining after Christmas dinner for Bills at Broncos (22:30)",
          paras: [
            "Many visitors and locals finish Christmas dinner around 21:30–22:00 and look for a lively place in central Madrid that stays open late. Walking down from Puerta del Sol to Calle de Espoz y Mina 7 takes less than a minute, so you can step straight in before the 22:30 kick-off between Buffalo Bills and Denver Broncos.",
            "If you are already in town earlier, Green Bay Packers at Chicago Bears is live from 19:00 and runs right into the late-evening crowd.",
          ],
        },
        {
          title: "Staying on for Rams at Seahawks at 02:15",
          paras: [
            "Because Friday opening hours run until 03:30, the pub stays open well past midnight after Bills at Broncos wraps up. Los Angeles Rams at Seattle Seahawks kicks off at 02:15 Madrid time, giving you over an hour of live NFC West action on our screens before closing time at 03:30.",
            "Whether you travel in Bills, Broncos, Rams or Seahawks colours—or just want a Christmas night drink with live NFL—you will find fellow fans around the bar right beside Sol.",
          ],
        },
        {
          title: "How to reach Espoz y Mina 7 on Christmas night",
          paras: [
            "Head to Puerta del Sol and exit toward the southeast corner onto Calle de Espoz y Mina; O'Connell St is at number 7, less than a minute from Sol. It is an easy walk from hotels around Sol, Plaza Mayor, Gran Vía, Huertas and Ópera.",
            "On a public holiday, Metro and Cercanías timetables can run with adjusted frequency, so check night transport or plan a short walk back to your hotel after the game.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Directions (Google Maps)",
      more: "More NFL Week 16 near Sol",
      links: [
        { href: "/news/nfl-week-16-saturday-arrival-plan-sol", label: "Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/news/nfl-christmas-day-tonight-game-day-sol", label: "Christmas Day Fri 25 Dec live today near Sol (16:00–03:30)" },
        { href: "/news/nfl-christmas-day-arrival-metro-sol", label: "Christmas Day Fri 25 Dec: arrival times & how to get here from Sol" },
        { href: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol", label: "Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 & Bills–Broncos 22:30" },
        { href: "/news/nfl-christmas-day-friday-25-december-sol", label: "NFL Christmas Day Fri 25 Dec near Sol: full overview" },
        { href: "/news/nfl-week-16-saturday-night-sol", label: "Saturday night Sat 26 Dec: Bengals–Colts 22:30 & Commanders–Vikings 02:00" },
        { href: "/news/nfl-week-16-us-fans-madrid-time-zones-sol", label: "US fans in Madrid: Week 16 ET/PT to Madrid time guide" },
        { href: "/nfl-madrid", label: "NFL in Madrid" },
        { href: "/whats-on", label: "What's On" },
      ],
      other: {
        href: "/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol, fans' meeting point for Christmas night NFL",
    },
    es: {
      title: "NFL noche de Navidad junto a Sol: Bills–Broncos 22:30 y Rams–Seahawks 02:15",
      description:
        "Después de la cena de Navidad en Madrid el viernes 25 de diciembre de 2026: Buffalo Bills en Denver Broncos (22:30) y Rams en Seahawks (02:15) en directo en O'Connell St, a menos de un minuto de Sol, abierto 16:00–03:30.",
      eyebrow: "NFL · Semana 16 · Noche de Navidad · Viernes 25 de diciembre de 2026 · 22:30 y 02:15 Madrid",
      h1: "Después de la cena de Navidad en Madrid: Bills–Broncos (22:30) y Rams–Seahawks (02:15) junto a Sol",
      lead:
        "Si pasas el día de Navidad con comida familiar o cena temprana en Madrid, la franja nocturna de la semana 16 de la NFL encaja justo después. El viernes 25 de diciembre de 2026, Buffalo Bills en Denver Broncos empieza a las 22:30 hora de Madrid (16:30 ET), seguido de Los Angeles Rams en Seattle Seahawks a las 02:15 (20:15 ET) de la madrugada del sábado. O'Connell St, en la Calle de Espoz y Mina 7, a menos de un minuto de Sol, es punto de encuentro abierto de 16:00 a 03:30 con los partidos en directo en nuestras pantallas.",
      screeningName: "NFL noche de Navidad en directo en O'Connell St: Bills–Broncos (22:30) y Rams–Seahawks (02:15)",
      sections: [
        {
          title: "Horarios de la tarde y noche de Navidad en Madrid (CET)",
          list: [
            "16:00 — apertura de O'Connell St (horario de viernes 16:00–03:30)",
            "19:00 Madrid (13:00 ET / 10:00 PT) — Green Bay Packers en Chicago Bears",
            "22:30 Madrid (16:30 ET / 13:30 PT) — Buffalo Bills en Denver Broncos",
            "02:15 Madrid, sábado 26 de diciembre (20:15 ET / 17:15 PT) — Los Angeles Rams en Seattle Seahawks",
            "03:30 — cierre de la noche del viernes",
          ],
          note: "Horarios confirmados de la semana 16 de la NFL según Radar el 24 de diciembre de 2026 (nfl.com/schedules), convertidos de hora del Este de EE. UU. (EST) a hora de Madrid (+6 horas).",
        },
        {
          title: "Plan tras la cena de Navidad para Bills–Broncos (22:30)",
          paras: [
            "Muchos visitantes y residentes terminan la cena de Navidad entre las 21:30 y las 22:00 y buscan un sitio con ambiente en el centro de Madrid que abra hasta tarde. Desde la Puerta del Sol hasta la Calle de Espoz y Mina 7 hay menos de un minuto a pie, así que llegas con tiempo antes del saque de las 22:30 entre Buffalo Bills y Denver Broncos.",
            "Si ya estás por el centro antes, Green Bay Packers en Chicago Bears se vive en directo desde las 19:00 y enlaza con el ambiente de la noche.",
          ],
        },
        {
          title: "Seguir la noche con Rams–Seahawks a las 02:15",
          paras: [
            "Con el horario de viernes hasta las 03:30, el pub sigue abierto mucho después de medianoche al terminar Bills–Broncos. Los Angeles Rams en Seattle Seahawks arranca a las 02:15 hora de Madrid, lo que deja más de una hora de directo en pantalla antes del cierre de las 03:30.",
            "Tanto si vienes con camiseta de Bills, Broncos, Rams o Seahawks como si simplemente quieres una copa la noche de Navidad viendo NFL en directo, encontrarás a otros aficionados junto a Sol.",
          ],
        },
        {
          title: "Cómo llegar a Espoz y Mina 7 la noche de Navidad",
          paras: [
            "Dirígete a la Puerta del Sol y sal por el lado sureste hacia la Calle de Espoz y Mina; O'Connell St está en el número 7, a menos de un minuto de Sol. Se llega fácilmente a pie desde hoteles de Sol, Plaza Mayor, Gran Vía, Huertas y Ópera.",
            "Al ser festivo, Metro y Cercanías pueden tener horarios o frecuencias ajustadas, así que conviene comprobar el transporte nocturno o volver caminando si te alojas por el centro.",
          ],
        },
      ],
      find: "Dónde encontrarnos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre la NFL semana 16 junto a Sol",
      links: [
        { href: "/es/noticias/nfl-semana-16-sabado-llegada-plan-sol", label: "NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)" },
        { href: "/es/noticias/nfl-navidad-hoy-partidos-sol", label: "NFL hoy día de Navidad vie 25 dic en directo junto a Sol (16:00–03:30)" },
        { href: "/es/noticias/nfl-navidad-como-llegar-hora-sol", label: "Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol" },
        { href: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol", label: "Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30" },
        { href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol", label: "NFL día de Navidad vie 25 dic junto a Sol: resumen general" },
        { href: "/es/noticias/nfl-semana-16-sabado-noche-sol", label: "Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00" },
        { href: "/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol", label: "Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16" },
        { href: "/es/nfl-madrid", label: "NFL en Madrid" },
        { href: "/es/whats-on", label: "Agenda" },
      ],
      other: {
        href: "/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol, punto de encuentro para la NFL la noche de Navidad",
    },
  },
};
