import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * Third angle for Paris Basketball v Real Madrid (EuroLeague round 16): Real Madrid
 * supporters' meeting point in the centre for the away game.
 * Thu 10 Dec 2026, 20:45 Europe/Madrid (19:45Z), Adidas Arena, Paris.
 * Verified by Radar 2026-12-08 (eventos-madrid-2026-12-08.md): EuroLeague feed E2026 game 154,
 * confirmed hour. Thursday hours 18:00–03:00 (lib/venue.ts HOURS.monThu). Channel not named.
 * Published 9 Dec 2026 (T-1), routine «OC eventos importantes con antelación».
 */
export const PARIS_RM_MADRIDISTAS: MatchArticleData = {
  paths: {
    en: "/news/paris-real-madrid-madridistas-meeting-point-sol",
    es: "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol",
  },
  published: "2026-12-09T10:30:00+01:00",
  startDate: "2026-12-10T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Paris Basketball v Real Madrid (EuroLeague)",
  homeTeam: "Paris Basketball",
  awayTeam: "Real Madrid",
  venue: "Adidas Arena",
  venueLocality: "Paris",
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
      title: "Real Madrid fans: Paris away game, Thu 20:45, meet near Sol",
      description:
        "Real Madrid supporters in Madrid: a fans' meeting point for Paris Basketball v Real Madrid, Thursday 10 December 2026, 20:45. O'Connell St, Espoz y Mina 7, less than a minute from Sol, open from 18:00.",
      eyebrow: "EuroLeague · Thursday 10 December 2026 · Real Madrid away · 20:45 Madrid",
      h1: "Real Madrid play in Paris: a meeting point in Madrid for the away game",
      lead:
        "Real Madrid travel to Paris on Thursday 10 December, tip-off 20:45 Madrid time. Most Madrid supporters will follow it from home — if you would rather watch with other fans, O'Connell St at Espoz y Mina 7, less than a minute from Sol, is a meeting point in the centre with the game live on our screens.",
      screeningName: "Paris Basketball v Real Madrid live on screen at O'Connell St",
      sections: [
        {
          title: "Key facts",
          list: [
            "Paris Basketball v Real Madrid, EuroLeague regular season, round 16",
            "Thursday 10 December 2026, tip-off 20:45 Madrid time (same time zone as Paris)",
            "Adidas Arena, Paris — an away game for Real Madrid",
            "Live on our screens at O'Connell St, Espoz y Mina 7, from 18:00",
          ],
          note: "Date and tip-off as published by the EuroLeague (game 154, hour confirmed). Times can move — check again on the day.",
        },
        {
          title: "Watching an away game together",
          paras: [
            "Away games are the ones you usually end up watching alone on a phone. On Thursday night you can meet friends, colleagues or other Real Madrid supporters in the centre instead, and follow every possession on a big screen.",
            "Arranging to meet someone? \"O'Connell St, Espoz y Mina 7, just off Sol\" is easy to find for anyone who knows the centre. There are no reservations — first come, first served — so groups should aim to arrive well before 20:45.",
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
          title: "After the final buzzer",
          paras: [
            "On Thursday we stay open until 03:00, so there is time to go over the result in the centre before heading home.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/paris-real-madrid-basketball-thursday-night-sol", label: "Paris v Real Madrid: the game guide" },
        { href: "/news/paris-real-madrid-thursday-evening-plan-sol", label: "Thursday evening plan: 18:00 to 20:45" },
        { href: "/news/paris-real-madrid-after-the-game-thursday-night-sol", label: "After the game: Thursday night near Sol until 03:00" },
        { href: "/news/paris-real-madrid-tonight-first-euroleague-night-sol", label: "Tonight: a first EuroLeague night near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, meeting point for a Real Madrid away game",
    },
    es: {
      title: "Madridistas: Paris–Real Madrid, jue 20:45, quedar en Sol",
      description:
        "Para madridistas en Madrid: punto de encuentro para el Paris Basketball–Real Madrid, jueves 10 de diciembre de 2026, 20:45. O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol, abierto desde las 18:00.",
      eyebrow: "Euroliga · jueves 10 de diciembre de 2026 · el Madrid a domicilio · 20:45 Madrid",
      h1: "El Real Madrid juega en París: punto de encuentro madridista en Sol para el partido a domicilio",
      lead:
        "El Real Madrid visita París el jueves 10 de diciembre, salto inicial a las 20:45 hora de Madrid. Si en vez de verlo solo en casa prefieres verlo con más aficionados, O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol, es un punto de encuentro en el centro con el partido en directo en nuestras pantallas.",
      screeningName: "Paris Basketball–Real Madrid en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "Lo esencial",
          list: [
            "Paris Basketball–Real Madrid, Euroliga, fase regular, jornada 16",
            "Jueves 10 de diciembre de 2026, salto inicial 20:45 hora de Madrid (mismo huso que París)",
            "Adidas Arena, París: partido a domicilio del Real Madrid",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7, desde las 18:00",
          ],
          note: "Fecha y hora según la Euroliga (partido 154, hora confirmada). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "Ver juntos un partido a domicilio",
          paras: [
            "Los partidos fuera de casa son los que acaba uno viendo solo en el móvil. El jueves por la noche puedes quedar con amigos, compañeros de trabajo u otros madridistas en el centro y seguir cada posesión en pantalla grande.",
            "¿Has quedado con alguien? «O'Connell St, Espoz y Mina 7, al lado de Sol» es fácil de encontrar para cualquiera que conozca el centro. No hay reservas, por orden de llegada, así que si venís en grupo conviene llegar bastante antes de las 20:45.",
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
          title: "Tras la bocina final",
          paras: [
            "Los jueves seguimos abiertos hasta las 03:00: hay tiempo para comentar el resultado en el centro antes de volver a casa.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/paris-real-madrid-baloncesto-jueves-sol", label: "Paris–Real Madrid: la guía del partido" },
        { href: "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol", label: "Plan de tarde del jueves: de 18:00 a 20:45" },
        { href: "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol", label: "Después del partido: el jueves en Sol hasta las 03:00" },
        { href: "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol", label: "Esta noche: tu primera Euroliga en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/paris-real-madrid-madridistas-meeting-point-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a Sol, punto de encuentro madridista para un partido a domicilio",
    },
  },
};
