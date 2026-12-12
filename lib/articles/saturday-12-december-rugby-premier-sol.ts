import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * Second angle for Leinster v Sale Sharks (Investec Champions Cup round 2):
 * the whole sport Saturday hour by hour, Sat 12 Dec 2026, Madrid time.
 * Leinster v Sale 18:30 (epcrugby.com match 293332, 17:30Z). Football times from Radar
 * eventos-madrid-2026-12-08.md (Premier League API MW15; laliga.com J16):
 * Liverpool v Leeds 16:00, Villarreal–Rayo 16:15, Man City v Chelsea 18:30,
 * Málaga–Barça 18:30, Betis–Racing 21:00. Levante–Alavés 14:00 left out (before our 16:00 opening).
 * Saturday hours 16:00–03:30 (lib/venue.ts HOURS.sat). Channel not named.
 * Published 9 Dec 2026 (T-3), routine «OC eventos importantes con antelación».
 */
export const SATURDAY_12_DEC_RUGBY_PREMIER: MatchArticleData = {
  paths: {
    en: "/news/saturday-12-december-rugby-premier-league-sol",
    es: "/es/noticias/sabado-12-diciembre-rugby-premier-sol",
  },
  published: "2026-12-09T10:30:00+01:00",
  startDate: "2026-12-12T18:30:00+01:00",
  sport: "Rugby union",
  sportsEventName: "Leinster v Sale Sharks (Investec Champions Cup)",
  homeTeam: "Leinster",
  awayTeam: "Sale Sharks",
  venue: "Laya Arena",
  venueLocality: "Dublin",
  meetingFold: {
    en: {
      address: ADDRESS.full,
      mapsLabel: "Open directions (Google Maps)",
      fcfs: "No reservations — first come, first served.",
      solProximity: "Less than a minute on foot from Puerta del Sol.",
      mapsUrl: GBP_MAPS_CID_URL,
    },
    es: {
      address: ADDRESS.full,
      mapsLabel: "Cómo llegar",
      fcfs: "Por orden de llegada. Sin reservas.",
      solProximity: "A menos de un minuto de Sol (Puerta del Sol).",
      mapsUrl: GBP_MAPS_CID_URL,
    },
  },
  copy: {
    en: {
      title: "Sat 12 Dec near Sol: Leinster v Sale 18:30 and Premier League",
      description:
        "Saturday 12 December 2026, Madrid time: doors 16:00, Liverpool v Leeds 16:00, Leinster v Sale Sharks and Man City v Chelsea 18:30. Live on our screens at O'Connell St, by Sol.",
      eyebrow: "Rugby and football · Saturday 12 December 2026 · hour by hour, Madrid time",
      h1: "Saturday 12 December near Sol: Champions Cup rugby and Premier League, hour by hour",
      lead:
        "Saturday 12 December is a full sport day: Leinster host Sale Sharks in the Champions Cup at 18:30 Madrid time, with Premier League and LaLiga around it. O'Connell St, an Irish pub at Espoz y Mina 7 less than a minute from Sol, opens at 16:00 — a fans' meeting point for the whole afternoon and evening.",
      screeningName: "Leinster v Sale Sharks live on screen at O'Connell St",
      sections: [
        {
          title: "Saturday 12 December, Madrid time",
          list: [
            "16:00 — we open; Liverpool v Leeds kicks off (Premier League)",
            "16:15 — Villarreal v Rayo Vallecano (LaLiga)",
            "18:30 — Leinster v Sale Sharks (Champions Cup rugby, Laya Arena, Dublin)",
            "18:30 — also Manchester City v Chelsea (Premier League) and Málaga v Barça (LaLiga)",
            "21:00 — Real Betis v Racing (LaLiga)",
            "03:30 — we close",
          ],
          note: "Kick-offs as listed by EPC Rugby, the Premier League and LaLiga. Times can move — check again on the day.",
        },
        {
          title: "18:30: three games at once",
          paras: [
            "The rugby, Man City v Chelsea and Málaga v Barça all start at 18:30, so screens are shared. Tell us at the bar which game you are here for and ask which signal is on each screen.",
            "Leinster supporters: if you want to sit together for the rugby, come in during the 16:00 games rather than at 18:25. There are no reservations — first come, first served.",
          ],
        },
        {
          title: "Getting here from Sol",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) comes out onto Puerta del Sol.",
            "From the square, find Calle de Espoz y Mina, which leaves the east end of Puerta del Sol heading south, and walk down to number 7: a red facade with gold O'CONNELL ST. lettering. The Google Maps button above takes you to the right door.",
          ],
        },
        {
          title: "After the games",
          paras: [
            "We are open until 03:30 on Saturday, so there is time to stay on after the 21:00 game or carry on with the evening in the centre.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/leinster-sale-champions-cup-saturday-sol", label: "Leinster v Sale: Irish rugby Saturday near Sol" },
        { href: "/news/sale-sharks-fans-madrid-meeting-point-sol", label: "Sale Sharks fans: meeting point near Sol" },
        { href: "/news/leinster-sale-first-rugby-match-guide-sol", label: "First rugby match? Leinster v Sale explained" },
        { href: "/news/leinster-sale-saturday-arrival-and-after-sol", label: "Saturday: when to arrive and after the match" },
        { href: "/news/champions-cup-saturday-leinster-munster-sol", label: "Champions Cup Saturday: Leinster 18:30, Munster 21:00" },
        { href: "/news/leinster-sale-tonight-madrid-rugby-players-sol", label: "Play rugby in Madrid? Leinster v Sale tonight" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch sport in Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a Saturday of rugby and football",
    },
    es: {
      title: "Sáb 12 dic en Sol: Leinster–Sale 18:30 y Premier League",
      description:
        "Sábado 12 de diciembre de 2026, hora de Madrid: abrimos 16:00, Liverpool–Leeds 16:00, Leinster–Sale Sharks y Man City–Chelsea 18:30. En directo en nuestras pantallas en O'Connell St, junto a Sol.",
      eyebrow: "Rugby y fútbol · sábado 12 de diciembre de 2026 · hora a hora, hora de Madrid",
      h1: "Sábado 12 de diciembre junto a Sol: rugby de Champions Cup y Premier League, hora a hora",
      lead:
        "El sábado 12 de diciembre es un día completo de deporte: el Leinster recibe al Sale Sharks en la Champions Cup a las 18:30 hora de Madrid, con Premier League y LaLiga alrededor. O'Connell St, pub irlandés en Espoz y Mina 7 a menos de un minuto de Sol, abre a las 16:00: punto de encuentro para toda la tarde y la noche.",
      screeningName: "Leinster–Sale Sharks en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Sábado 12 de diciembre, hora de Madrid",
          list: [
            "16:00 — abrimos; empieza el Liverpool–Leeds (Premier League)",
            "16:15 — Villarreal–Rayo Vallecano (LaLiga)",
            "18:30 — Leinster–Sale Sharks (rugby, Champions Cup, Laya Arena, Dublín)",
            "18:30 — también Manchester City–Chelsea (Premier League) y Málaga–Barça (LaLiga)",
            "21:00 — Real Betis–Racing (LaLiga)",
            "03:30 — cerramos",
          ],
          note: "Horarios según EPC Rugby, la Premier League y LaLiga. Pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "18:30: tres partidos a la vez",
          paras: [
            "El rugby, el Man City–Chelsea y el Málaga–Barça empiezan a las 18:30, así que las pantallas se reparten. Dinos en barra qué partido vienes a ver y pregunta qué señal va en cada pantalla.",
            "Afición del Leinster: si queréis sentaros juntos para el rugby, venid durante los partidos de las 16:00 y no a las 18:25. No hay reservas, por orden de llegada.",
          ],
        },
        {
          title: "Cómo llegar desde Sol",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) sale a la Puerta del Sol.",
            "Desde la plaza, busca la Calle de Espoz y Mina, que sale del extremo este de la Puerta del Sol hacia el sur, y baja hasta el número 7: fachada roja con el rótulo dorado O'CONNELL ST. El botón de Google Maps de arriba te lleva a la puerta correcta.",
          ],
        },
        {
          title: "Después de los partidos",
          paras: [
            "El sábado abrimos hasta las 03:30: hay tiempo para quedarse después del partido de las 21:00 o seguir la noche por el centro.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/leinster-sale-champions-cup-sabado-sol", label: "Leinster–Sale: sábado de rugby irlandés junto a Sol" },
        { href: "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol", label: "Afición de Sale Sharks: punto de encuentro en Sol" },
        { href: "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol", label: "¿Primer partido de rugby? Leinster–Sale explicado" },
        { href: "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol", label: "Sábado: a qué hora llegar y después del partido" },
        { href: "/es/noticias/champions-cup-sabado-leinster-munster-sol", label: "Sábado de Champions Cup: Leinster 18:30 y Munster 21:00" },
        { href: "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol", label: "¿Juegas al rugby en Madrid? Leinster–Sale esta noche" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver deporte en Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/saturday-12-december-rugby-premier-league-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a Sol, en un sábado de rugby y fútbol",
    },
  },
};
