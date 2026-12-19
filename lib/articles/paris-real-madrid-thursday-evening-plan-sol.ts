import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL } from "@/lib/venue";

/**
 * Second angle for Paris Basketball v Real Madrid (EuroLeague round 16):
 * the Thursday evening plan (doors 18:00, €1 Thursday shots, tip-off 20:45,
 * open until 03:00) and getting here from Sol station.
 * Thu 10 Dec 2026, 20:45 Europe/Madrid (19:45Z), Adidas Arena, Paris (away game).
 * Verified by Radar 2026-12-08: api-live.euroleague.net v2 E2026 game 154
 * (localDate 2026-12-10T20:45, confirmed hour). Thursday hours 18:00–03:00
 * (lib/venue.ts HOURS.monThu). €1 Thursday shots = fixed OC promo
 * (/thursday-1-euro-shots). Route facts as in components/HowToGetHere.tsx
 * (OSM checked 23 Nov 2026). Channel not named. No walking minutes invented.
 */
export const PARIS_RM_THURSDAY_PLAN: MatchArticleData = {
  paths: {
    en: "/news/paris-real-madrid-thursday-evening-plan-sol",
    es: "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol",
  },
  published: "2026-12-08T17:30:00+01:00",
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
      title: "Paris v Real Madrid Thursday plan: 18:00 doors, 20:45 tip-off, Sol",
      description:
        "Thursday 10 December 2026: your evening plan for Paris Basketball v Real Madrid near Sol. Doors 18:00, €1 Thursday shots, tip-off 20:45 Madrid time, open until 03:00 at O'Connell St, Espoz y Mina 7.",
      eyebrow: "EuroLeague · Thursday 10 December 2026 · evening plan · tip-off 20:45 Madrid",
      h1: "Paris v Real Madrid on Thursday: an evening plan from 18:00 to the final buzzer, by Sol",
      lead:
        "Real Madrid play away in Paris on Thursday 10 December, tip-off 20:45 Madrid time. Here is a simple plan for the night at O'Connell St, Espoz y Mina 7, less than a minute from Sol: when to arrive, how to get here from Sol station and what happens after the game — a fans' meeting point in the centre on a weeknight.",
      screeningName: "Paris Basketball v Real Madrid live on screen at O'Connell St",
      sections: [
        {
          title: "The plan, hour by hour",
          list: [
            "18:00 — doors open (Thursday hours 18:00–03:00)",
            "Early evening — find your spot; no reservations, first come, first served",
            "Thursday €1 shots — our fixed Thursday offer, all night",
            "20:45 — tip-off, Paris Basketball v Real Madrid, live on our screens",
            "After the final buzzer — we stay open until 03:00",
          ],
          note: "Tip-off as published by the EuroLeague (round 16, game 154, hour confirmed; Paris and Madrid share the same time zone). Times can move — check again on the day.",
        },
        {
          title: "When to arrive",
          paras: [
            "If you are coming straight from work, anything after 18:00 gives you time to settle in before 20:45. Groups who want to sit together do better arriving earlier rather than right at tip-off.",
            "Thursday is also €1 shots night at O'Connell St — ask at the bar for that night's selection.",
          ],
        },
        {
          title: "Getting here from Sol",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) comes out onto Puerta del Sol.",
            "From the square, find Calle de Espoz y Mina, which leaves the east end of Puerta del Sol heading south, and walk down to number 7: a red facade with gold O'CONNELL ST. lettering. Coming from elsewhere in the centre, the Google Maps button above takes you to the right door.",
          ],
        },
        {
          title: "After the game",
          paras: [
            "Win or lose in Paris, there is no rush: we are open until 03:00 on Thursday, so you can stay on and talk the game over in the centre of Madrid.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol", label: "Madridistas: punto de encuentro para el partido a domicilio" },
        { href: "/news/paris-real-madrid-madridistas-meeting-point-sol", label: "Real Madrid fans: meeting point for the away game" },
        { href: "/news/paris-real-madrid-basketball-thursday-night-sol", label: "Paris v Real Madrid: the game guide" },
        { href: "/thursday-1-euro-shots", label: "Thursday €1 shots" },
        { href: "/news/paris-real-madrid-after-the-game-thursday-night-sol", label: "After the game: Thursday night near Sol until 03:00" },
        { href: "/news/paris-real-madrid-tonight-first-euroleague-night-sol", label: "Tonight: a first EuroLeague night near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/paris-real-madrid-plan-tarde-jueves-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a Thursday EuroLeague evening",
    },
    es: {
      title: "Paris–Real Madrid, plan del jueves: 18:00 a 20:45 junto a Sol",
      description:
        "Jueves 10 de diciembre de 2026: plan de tarde para el Paris Basketball–Real Madrid junto a Sol. Abrimos a las 18:00, chupitos a 1 € los jueves, salto inicial 20:45 y abierto hasta las 03:00 en Espoz y Mina 7.",
      eyebrow: "Euroliga · jueves 10 de diciembre de 2026 · plan de tarde · 20:45 Madrid",
      h1: "Paris–Real Madrid el jueves: plan de tarde desde las 18:00 hasta la bocina final, junto a Sol",
      lead:
        "El Real Madrid juega en París el jueves 10 de diciembre, salto inicial a las 20:45 hora de Madrid. Te dejamos un plan sencillo para la noche en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol: a qué hora llegar, cómo venir desde la estación de Sol y qué pasa después del partido. Punto de encuentro en el centro, entre semana.",
      screeningName: "Paris Basketball–Real Madrid en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El plan, hora a hora",
          list: [
            "18:00: abrimos (horario de jueves 18:00–03:00)",
            "Primera hora de la tarde: coge sitio; sin reservas, por orden de llegada",
            "Chupitos a 1 € los jueves: nuestra oferta fija de los jueves, toda la noche",
            "20:45: salto inicial del Paris Basketball–Real Madrid, en directo en nuestras pantallas",
            "Tras la bocina final: seguimos abiertos hasta las 03:00",
          ],
          note: "Hora según la Euroliga (jornada 16, partido 154, hora confirmada; París y Madrid comparten huso horario). Puede cambiar: compruébalo el mismo día.",
        },
        {
          title: "A qué hora llegar",
          paras: [
            "Si vienes directo del trabajo, a partir de las 18:00 tienes tiempo de sobra para acomodarte antes de las 20:45. Si venís en grupo y queréis sentaros juntos, conviene llegar con antelación y no justo al salto inicial.",
            "Además, el jueves hay chupitos a 1 € en O'Connell St: pregunta en barra por la selección de esa noche.",
          ],
        },
        {
          title: "Cómo llegar desde Sol",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) sale a la Puerta del Sol.",
            "Desde la plaza, busca la Calle de Espoz y Mina, que sale del extremo este de la Puerta del Sol hacia el sur, y baja hasta el número 7: fachada roja con el rótulo dorado O'CONNELL ST. Si vienes desde otra zona del centro, el botón de Google Maps de arriba te lleva a la puerta correcta.",
          ],
        },
        {
          title: "Después del partido",
          paras: [
            "Gane o pierda el Madrid en París, no hay prisa: los jueves abrimos hasta las 03:00, así que puedes quedarte a comentar el partido en pleno centro.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/paris-real-madrid-baloncesto-jueves-sol", label: "Paris–Real Madrid: la guía del partido" },
        { href: "/es/thursday-1-euro-shots", label: "Chupitos a 1 € los jueves" },
        { href: "/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol", label: "Después del partido: el jueves en Sol hasta las 03:00" },
        { href: "/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol", label: "Esta noche: tu primera Euroliga en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/paris-real-madrid-thursday-evening-plan-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a Sol, un jueves por la tarde de Euroliga",
    },
  },
};
