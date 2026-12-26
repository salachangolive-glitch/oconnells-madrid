import type { MatchArticleData } from "@/components/MatchNewsArticle";
import { OWNER_PHOTOS_17NOV } from "@/lib/owner-photos-17nov";

/**
 * Premier League matchweek 18 — Tue 29 & Wed 30 Dec 2026, 20:30 and 21:15 Madrid.
 * Verified 2026-12-22 ~09:30 Madrid: ESPN eng.1 scoreboard dates=20261229,20261230
 * (19:30Z/20:15Z = 20:30/21:15 CET). Tuesday/Wednesday doors 18:00.
 * Channel not named. No reservations / FCFS wording (DG 7 Dec 2026).
 */
export const PREMIER_MW18_TUE_WED_29_30: MatchArticleData = {
  paths: {
    en: "/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol",
    es: "/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol",
  },
  published: "2026-12-22T09:30:00+01:00",
  startDate: "2026-12-30T21:15:00+01:00",
  sport: "Premier League",
  sportsEventName: "Premier League matchweek 18",
  homeTeam: "Matchweek 18",
  awayTeam: "Premier League",
  venue: "O'Connell St",
  venueLocality: "Madrid",
  interiorSrc: OWNER_PHOTOS_17NOV.pantallasFutbol.src,
  interiorPosition: OWNER_PHOTOS_17NOV.pantallasFutbol.position,
  copy: {
    en: {
      title: "Premier League matchweek 18: Tue 29 & Wed 30 Dec near Sol",
      description:
        "Premier League matchweek 18 at O'Connell St near Sol: ten evening games on Tuesday 29 and Wednesday 30 December 2026, kick-offs at 20:30 and 21:15 Madrid time. Live on our screens from 18:00 at Espoz y Mina 7.",
      eyebrow: "Tuesday 29 & Wednesday 30 December 2026 · matchweek 18 · Sol",
      h1: "Premier League matchweek 18: Tuesday and Wednesday nights near Puerta del Sol",
      lead:
        "The Premier League squeezes matchweek 18 into two Madrid evenings after Christmas — Tuesday 29 and Wednesday 30 December 2026. O'Connell St, an Irish pub at Calle de Espoz y Mina 7, less than a minute from Puerta del Sol, shows the games that fit our published hours live on our screens. We open at 18:00 on both nights; kick-offs below are Madrid time (CET).",
      screeningName: "Premier League matchweek 18 at O'Connell St",
      sections: [
        {
          title: "Tuesday 29 December 2026 — 20:30 and 21:15",
          list: [
            "20:30 — Hull City v Leeds United",
            "20:30 — Tottenham Hotspur v Brighton & Hove Albion",
            "21:15 — Everton v Manchester City",
          ],
          note: "EuroLeague the same night: Real Madrid v Dubai Basketball at 21:00 at the Movistar Arena — see our Tuesday basketball guides if you are planning both.",
        },
        {
          title: "Wednesday 30 December 2026 — 20:30 and 21:15",
          list: [
            "20:30 — Coventry City v Brentford",
            "20:30 — Crystal Palace v AFC Bournemouth",
            "20:30 — Fulham v Arsenal",
            "20:30 — Manchester United v Sunderland",
            "20:30 — Newcastle United v Nottingham Forest",
            "21:15 — Aston Villa v Liverpool",
            "21:15 — Chelsea v Ipswich Town",
          ],
          note: "Fixtures and kick-offs checked against the Premier League scoreboard feed on 22 December 2026. Times can move — confirm on the day.",
        },
        {
          title: "At the pub",
          paras: [
            "When several games kick off together, ask at the bar which screen carries which match.",
            "The full list also appears on our Sports agenda with Madrid date, time and this page.",
          ],
        },
        {
          title: "Finding us",
          paras: [
            "From Puerta del Sol, walk into Calle de Espoz y Mina — number 7, red facade with gold O'CONNELL ST. lettering.",
            "Share the map pin with your group; year-end evenings around Sol stay busy.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/sports", label: "Sports agenda" },
        { href: "/whats-on", label: "What's On" },
        { href: "/news/real-madrid-dubai-first-euroleague-game-guide-sol", label: "Real Madrid v Dubai, Tuesday 29 December" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.en,
    },
    es: {
      title: "Premier League jornada 18: mar 29 y mié 30 dic junto a Sol",
      description:
        "Premier League jornada 18 en O'Connell St junto a Sol: diez partidos de tarde-noche el martes 29 y miércoles 30 de diciembre de 2026, saques a las 20:30 y 21:15 hora de Madrid. En directo en nuestras pantallas desde las 18:00 en Espoz y Mina 7.",
      eyebrow: "Martes 29 y miércoles 30 de diciembre de 2026 · jornada 18 · Sol",
      h1: "Premier League jornada 18: martes y miércoles por la noche junto a la Puerta del Sol",
      lead:
        "La Premier League concentra la jornada 18 en dos noches en Madrid tras Navidad — martes 29 y miércoles 30 de diciembre de 2026. O'Connell St, pub irlandés en la Calle de Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, emite en directo en nuestras pantallas los partidos que encajan con nuestro horario publicado. Abrimos a las 18:00 ambas noches; los saques de abajo son hora de Madrid (CET).",
      screeningName: "Premier League jornada 18 en O'Connell St",
      sections: [
        {
          title: "Martes 29 de diciembre de 2026 — 20:30 y 21:15",
          list: [
            "20:30 — Hull City–Leeds United",
            "20:30 — Tottenham Hotspur–Brighton & Hove Albion",
            "21:15 — Everton–Manchester City",
          ],
          note: "Esa misma noche hay Euroliga: Real Madrid–Dubai Basketball a las 21:00 en el Movistar Arena — mira nuestras guías de baloncesto del martes si combinas planes.",
        },
        {
          title: "Miércoles 30 de diciembre de 2026 — 20:30 y 21:15",
          list: [
            "20:30 — Coventry City–Brentford",
            "20:30 — Crystal Palace–AFC Bournemouth",
            "20:30 — Fulham–Arsenal",
            "20:30 — Manchester United–Sunderland",
            "20:30 — Newcastle United–Nottingham Forest",
            "21:15 — Aston Villa–Liverpool",
            "21:15 — Chelsea–Ipswich Town",
          ],
          note: "Partidos y saques comprobados con el marcador de la Premier el 22 de diciembre de 2026. El calendario puede cambiar — confírmalo el día del partido.",
        },
        {
          title: "En el pub",
          paras: [
            "Cuando coinciden varios saques, pregunta en barra qué pantalla lleva cada partido.",
            "La lista completa también está en nuestra Agenda deportiva con fecha, hora y enlace.",
          ],
        },
        {
          title: "Cómo llegar",
          paras: [
            "Desde la Puerta del Sol, entra en la calle de Espoz y Mina — número 7, fachada roja con las letras doradas O'CONNELL ST.",
            "Comparte el pin del mapa con tu grupo; las noches de fin de año en Sol están muy animadas.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más en O'Connell St",
      links: [
        { href: "/es/sports", label: "Agenda deportiva" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol", label: "Real Madrid–Dubai, martes 29 de diciembre" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: OWNER_PHOTOS_17NOV.pantallasFutbol.alt.es,
    },
  },
};