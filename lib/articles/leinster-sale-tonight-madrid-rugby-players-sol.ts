import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Seventh angle for Leinster v Sale Sharks (match day, T-0): for people who play, coach or follow
 * amateur rugby in Madrid — after your own weekend rugby, watch a top European club game together tonight.
 * Verified 2026-12-12 ~10:20 Madrid on epcrugby.com/champions-cup/matches (Nuxt payload):
 *  293332 Leinster Rugby v Sale Sharks, 2026-12-12T17:30:00.000Z = 18:30 Madrid, Laya Arena (Dublin).
 *  Bristol Bears v Munster 293335, 20:00Z = 21:00 Madrid (verified 11 Dec 17:20, same page).
 * No specific Madrid club, fixture or result named. Saturday hours 16:00–03:30 (lib/venue.ts HOURS.sat):
 * nothing announced before 16:00. Channel not named. No reservations wording. No prices.
 * O'Connell St only. Published 12 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const LEINSTER_SALE_RUGBY_PLAYERS_TONIGHT: MatchArticleData = {
  paths: {
    en: "/news/leinster-sale-tonight-madrid-rugby-players-sol",
    es: "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol",
  },
  published: "2026-12-12T10:30:00+01:00",
  startDate: "2026-12-12T18:30:00+01:00",
  sport: "Rugby union",
  sportsEventName: "Leinster v Sale Sharks (Investec Champions Cup)",
  homeTeam: "Leinster",
  awayTeam: "Sale Sharks",
  venue: "Laya Arena",
  venueLocality: "Dublin",
  copy: {
    en: {
      title: "Play rugby in Madrid? Leinster v Sale tonight, 18:30, near Sol",
      description:
        "Leinster v Sale Sharks, Champions Cup, tonight Saturday 12 December 2026 at 18:30 Madrid time. A meeting point for Madrid's rugby players, coaches and families at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Open 16:00–03:30.",
      eyebrow: "Champions Cup · Tonight, Saturday 12 December 2026 · 18:30 Madrid",
      h1: "Play, coach or follow rugby in Madrid? Watch Leinster v Sale together tonight near Sol",
      lead:
        "Madrid has a lively amateur rugby scene, and tonight Europe's top club competition gives it a Saturday night out: Leinster host Sale Sharks in the Champions Cup at 18:30 Madrid time. Whether you trained, played, refereed or stood on the touchline this weekend, bring the squad to O'Connell St at Espoz y Mina 7, less than a minute from Sol. We open at 16:00 and the match is live on our screens.",
      screeningName: "Leinster v Sale Sharks live on screen at O'Connell St",
      sections: [
        {
          title: "Tonight's match",
          list: [
            "Leinster v Sale Sharks, Investec Champions Cup, round 2",
            "Saturday 12 December 2026, 18:30 Madrid time (17:30 in Dublin)",
            "Laya Arena, Dublin",
            "Live on our screens at O'Connell St, Espoz y Mina 7",
          ],
          note: "Kick-off as listed on epcrugby.com (Champions Cup matches page), checked this morning.",
        },
        {
          title: "Bring the squad",
          paras: [
            "Club tracksuits, muddy boots in a bag and team kit of any colour are welcome. A professional match on the screen is a good excuse to keep the weekend's rugby conversation going: the lineouts that worked, the scrums that did not, and what the pros do differently at the breakdown.",
            "Coming with juniors or family? Come early in the evening — we open at 16:00, so there is time to arrive, settle in and be ready before kick-off.",
          ],
        },
        {
          title: "Watch it like a coach",
          paras: [
            "Pick one thing to follow for a few minutes at a time: the restarts after each score, how the defensive line moves up together, or how quickly the scrum-half gets the ball away from the ruck. Then talk it through at half-time.",
            "New teammates who have never seen a professional game? Our first-match guide explains the basics in a few minutes.",
          ],
        },
        {
          title: "Saturday night, Madrid time",
          list: [
            "16:00 — we open",
            "18:30 — Leinster v Sale Sharks",
            "Around 20:15 — full time, depending on stoppages",
            "21:00 — Bristol v Munster, the next Champions Cup game on our screens",
            "03:30 — we close",
          ],
        },
        {
          title: "Getting here from Sol",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) comes out onto Puerta del Sol. Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/leinster-sale-champions-cup-saturday-sol", label: "Leinster v Sale: Irish rugby Saturday near Sol" },
        { href: "/news/leinster-sale-first-rugby-match-guide-sol", label: "First rugby match? Leinster v Sale explained" },
        { href: "/news/leinster-sale-saturday-arrival-and-after-sol", label: "Saturday: when to arrive and after the match" },
        { href: "/news/champions-cup-saturday-leinster-munster-sol", label: "Champions Cup Saturday: Leinster 18:30, Munster 21:00" },
        { href: "/news/sale-sharks-fans-madrid-meeting-point-sol", label: "Sale Sharks fans: meeting point near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, meeting point for Madrid rugby players on a Champions Cup Saturday",
    },
    es: {
      title: "¿Juegas al rugby en Madrid? Leinster–Sale esta noche, 18:30, en Sol",
      description:
        "Leinster–Sale Sharks, Champions Cup, esta noche, sábado 12 de diciembre de 2026, a las 18:30 hora de Madrid. Punto de encuentro para jugadores, entrenadores y familias del rugby madrileño en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Abierto de 16:00 a 03:30.",
      eyebrow: "Champions Cup · Esta noche, sábado 12 de diciembre de 2026 · 18:30 Madrid",
      h1: "¿Juegas, entrenas o sigues el rugby en Madrid? Mira el Leinster–Sale en grupo esta noche junto a Sol",
      lead:
        "Madrid tiene un rugby de club muy vivo, y esta noche la gran competición europea de clubes le da plan de sábado: el Leinster recibe a los Sale Sharks en la Champions Cup a las 18:30 hora de Madrid. Tanto si has entrenado, jugado, arbitrado o animado desde la banda este fin de semana, trae al equipo a O'Connell St, en Espoz y Mina 7, a menos de un minuto de Sol. Abrimos a las 16:00 y el partido va en directo en nuestras pantallas.",
      screeningName: "Leinster–Sale Sharks en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido de esta noche",
          list: [
            "Leinster–Sale Sharks, Investec Champions Cup, jornada 2",
            "Sábado 12 de diciembre de 2026, 18:30 hora de Madrid (17:30 en Dublín)",
            "Laya Arena, Dublín",
            "En directo en nuestras pantallas en O'Connell St, Espoz y Mina 7",
          ],
          note: "Hora según epcrugby.com (página de partidos de la Champions Cup), comprobada esta mañana.",
        },
        {
          title: "Trae al equipo",
          paras: [
            "El chándal del club, las botas con barro en la bolsa y la camiseta de tu equipo, sea del color que sea, son bienvenidos. Un partido profesional en pantalla es la excusa perfecta para seguir hablando del rugby del fin de semana: las touches que salieron, las melés que no y lo que hacen distinto los profesionales en el ruck.",
            "¿Vienes con categorías inferiores o con la familia? Venid a primera hora de la tarde: abrimos a las 16:00, así hay tiempo de llegar, acomodarse y estar listos antes del saque inicial.",
          ],
        },
        {
          title: "Míralo como un entrenador",
          paras: [
            "Elige una cosa y síguela unos minutos: los saques de reinicio después de cada ensayo, cómo sube a la vez la línea defensiva o lo rápido que el medio melé saca el balón del ruck. Luego lo comentáis en el descanso.",
            "¿Compañeros nuevos que nunca han visto un partido profesional? Nuestra guía del primer partido explica lo básico en pocos minutos.",
          ],
        },
        {
          title: "El sábado por la noche (hora de Madrid)",
          list: [
            "16:00 — abrimos",
            "18:30 — Leinster–Sale Sharks",
            "Hacia las 20:15 — final, según las interrupciones",
            "21:00 — Bristol–Munster, el siguiente partido de Champions Cup en nuestras pantallas",
            "03:30 — cerramos",
          ],
        },
        {
          title: "Cómo llegar desde Sol",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) sale a la Puerta del Sol. La calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/leinster-sale-champions-cup-sabado-sol", label: "Leinster–Sale: sábado de rugby irlandés en Sol" },
        { href: "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol", label: "¿Primer partido de rugby? Leinster–Sale explicado" },
        { href: "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol", label: "A qué hora llegar y después del partido" },
        { href: "/es/noticias/champions-cup-sabado-leinster-munster-sol", label: "Sábado de Champions Cup: Leinster 18:30 y Munster 21:00" },
        { href: "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol", label: "Afición de Sale Sharks: punto de encuentro en Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/leinster-sale-tonight-madrid-rugby-players-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, punto de encuentro del rugby madrileño en un sábado de Champions Cup",
    },
  },
};
