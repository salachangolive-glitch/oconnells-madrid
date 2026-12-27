import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * Leinster v Sale Sharks, Investec Champions Cup round 2 —
 * Sat 12 Dec 2026, 18:30 Europe/Madrid (17:30Z), Laya Arena.
 * Verified 2026-12-08 ~10:15 Madrid on epcrugby.com/champions-cup/matches
 * (match id 293332, date 2026-12-12T17:30:00.000Z, venue Laya Arena, round 2);
 * Radar 2026-12-08-ligero.md. Saturday hours 16:00–03:30 (lib/venue.ts HOURS.sat).
 * Channel not named. O'Connell St only, no other bars.
 */
export const LEINSTER_SALE_SATURDAY: MatchArticleData = {
  paths: {
    en: "/news/leinster-sale-champions-cup-saturday-sol",
    es: "/es/noticias/leinster-sale-champions-cup-sabado-sol",
  },
  published: "2026-12-08T10:00:00+01:00",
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
      title: "Leinster v Sale, Sat 12 Dec 18:30: Irish rugby Saturday near Sol",
      description:
        "Leinster v Sale Sharks, Champions Cup round 2, Saturday 12 December 2026, 18:30 Madrid time. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol: doors 16:00, live on our screens.",
      eyebrow: "Investec Champions Cup · Saturday 12 December 2026 · 18:30 Madrid · round 2",
      h1: "Leinster v Sale Sharks: an Irish rugby Saturday at our door near Sol",
      lead:
        "Leinster host Sale Sharks in the Champions Cup on Saturday 12 December, kick-off 18:30 Madrid time. If you are a Leinster supporter living in Madrid, over for a weekend, or just fancy a rugby Saturday in an Irish pub, O'Connell St at Espoz y Mina 7 is your fans' meeting point — less than a minute from Sol, open from 16:00, and the match is live on our screens.",
      screeningName: "Leinster v Sale Sharks live on screen at O'Connell St",
      sections: [
        {
          title: "The match",
          list: [
            "Leinster v Sale Sharks, Investec Champions Cup, round 2",
            "Saturday 12 December 2026, 18:30 Madrid time (17:30 in Dublin)",
            "Laya Arena, Dublin",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Date, kick-off and venue as listed by EPC Rugby (epcrugby.com, Champions Cup matches). Times can move — check again on the day.",
        },
        {
          title: "What time to arrive",
          paras: [
            "We open at 16:00 on Saturday. That leaves a comfortable two and a half hours to find a spot, get a pint in and catch up before the teams come out.",
            "Coming as a group? There are no reservations — first come, first served — so turning up early is the simple way to sit together. Kick-off is 18:30 Madrid time, one hour ahead of Dublin.",
          ],
        },
        {
          title: "A rugby Saturday, Irish pub style",
          paras: [
            "O'Connell St is an independent Irish pub in the centre of Madrid, a short walk from Puerta del Sol. On a Champions Cup Saturday it works as a meeting point for Leinster supporters, residents and visitors alike — somewhere to watch the match with other fans rather than alone on a phone.",
            "Saturday is also a busy football day. If another match overlaps with the rugby, ask at the bar which signal is on each screen.",
          ],
        },
        {
          title: "After the final whistle",
          paras: [
            "On Saturday we stay open until 03:30, so there is no rush once the match finishes: stay for the post-match chat or carry on with the rest of the evening in the centre.",
          ],
          note: "Published opening hours are on our Location page.",
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/champions-cup-round-3-irish-rugby-weekend-sol", label: "Champions Cup 8–10 Jan: Irish rugby weekend near Sol" },
        { href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol", label: "Sábado 12 de diciembre hora a hora: rugby y Premier" },
        { href: "/news/saturday-12-december-rugby-premier-league-sol", label: "Saturday 12 December hour by hour: rugby and Premier League" },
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
        href: "/es/noticias/leinster-sale-champions-cup-sabado-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Sports screens and the bar at O'Connell St Irish pub near Puerta del Sol on a rugby Saturday",
    },
    es: {
      title: "Leinster–Sale, sáb 12 dic 18:30: rugby irlandés junto a Sol",
      description:
        "Leinster–Sale Sharks, Champions Cup jornada 2, sábado 12 de diciembre de 2026, 18:30 hora de Madrid. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Abrimos a las 16:00.",
      eyebrow: "Investec Champions Cup · sábado 12 de diciembre de 2026 · 18:30 Madrid · jornada 2",
      h1: "Leinster–Sale Sharks: sábado de rugby irlandés a un paso de Sol",
      lead:
        "El Leinster recibe al Sale Sharks en la Champions Cup el sábado 12 de diciembre, a las 18:30 hora de Madrid. Si eres del Leinster y vives en Madrid, estás de fin de semana o simplemente te apetece un sábado de rugby en un pub irlandés, O'Connell St, en Espoz y Mina 7, es tu punto de encuentro: a menos de un minuto de Sol, abierto desde las 16:00 y con el partido en directo en nuestras pantallas.",
      screeningName: "Leinster–Sale Sharks en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Leinster–Sale Sharks, Investec Champions Cup, jornada 2",
            "Sábado 12 de diciembre de 2026, 18:30 hora de Madrid (17:30 en Dublín)",
            "Laya Arena, Dublín",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Fecha, hora y estadio según EPC Rugby (epcrugby.com, partidos de la Champions Cup). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "A qué hora venir",
          paras: [
            "Los sábados abrimos a las 16:00. Hay dos horas y media de margen para coger sitio, pedir una pinta y ponerse al día antes de que salgan los equipos.",
            "¿Venís en grupo? No hay reservas, por orden de llegada, así que llegar pronto es la forma sencilla de sentarse juntos. El saque es a las 18:30 hora de Madrid, una hora más que en Dublín.",
          ],
        },
        {
          title: "Un sábado de rugby en un pub irlandés",
          paras: [
            "O'Connell St es un pub irlandés independiente en el centro de Madrid, a un paso de la Puerta del Sol. Un sábado de Champions Cup es punto de encuentro para la afición del Leinster, residentes y visitantes: un sitio para ver el partido con más aficionados y no solo en el móvil.",
            "El sábado también hay mucho fútbol. Si coincide otro partido con el rugby, pregunta en barra qué señal va en cada pantalla.",
          ],
        },
        {
          title: "Después del pitido final",
          paras: [
            "Los sábados seguimos abiertos hasta las 03:30, así que no hay prisa al terminar: quédate a comentar el partido o sigue la noche por el centro.",
          ],
          note: "El horario publicado está en la página de ubicación.",
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol", label: "Champions Cup 8–10 ene: fin de semana de rugby irlandés junto a Sol" },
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
        href: "/news/leinster-sale-champions-cup-saturday-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pantallas deportivas y barra en O'Connell St, pub irlandés junto a Sol, un sábado de rugby",
    },
  },
};
