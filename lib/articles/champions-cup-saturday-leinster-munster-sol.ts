import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Sixth angle for Leinster v Sale Sharks (T-1): the whole Champions Cup round 2 Saturday
 * in Madrid time, for Irish rugby fans — Leinster 18:30 and Munster (at Bristol) 21:00.
 * Verified 2026-12-11 ~17:20 Madrid on epcrugby.com/champions-cup/matches (Nuxt payload):
 *  293332 Leinster Rugby v Sale Sharks, 2026-12-12T17:30Z (18:30 Madrid), Laya Arena, Pool 1
 *  293331 Leicester Tigers v Clermont Auvergne, 15:15Z (16:15), Mattioli Woods Welford Road, Pool 1
 *  293337 Montpellier v Vodacom Bulls, 15:15Z (16:15), Septeo Stadium, Pool 4
 *  293333 Saracens v La Rochelle, 17:30Z (18:30), StoneX Stadium, Pool 2
 *  293335 Bristol Bears v Munster Rugby, 20:00Z (21:00), Ashton Gate, Pool 3
 *  293336 Cardiff Rugby v Bath Rugby, 20:00Z (21:00), Cardiff Arms Park, Pool 4
 *  Fri 11: 293329 Glasgow Warriors v Pau and 293330 Stade Francais v Northampton, 20:00Z (21:00).
 *  Not announced: 293334 Lions v Toulouse 13:00Z = 14:00 Madrid (we are closed; Sat opens 16:00).
 * Saturday hours 16:00–03:30 (lib/venue.ts HOURS.sat). Channel not named. No reservations wording.
 * O'Connell St only. Published 11 Dec 2026 17:00 pass, routine «OC eventos importantes con antelación».
 */
export const CHAMPIONS_CUP_SATURDAY_LEINSTER_MUNSTER: MatchArticleData = {
  paths: {
    en: "/news/champions-cup-saturday-leinster-munster-sol",
    es: "/es/noticias/champions-cup-sabado-leinster-munster-sol",
  },
  published: "2026-12-11T17:30:00+01:00",
  startDate: "2026-12-12T18:30:00+01:00",
  sport: "Rugby union",
  sportsEventName: "Leinster v Sale Sharks (Investec Champions Cup)",
  homeTeam: "Leinster",
  awayTeam: "Sale Sharks",
  venue: "Laya Arena",
  venueLocality: "Dublin",
  copy: {
    en: {
      title: "Champions Cup Saturday near Sol: Leinster v Sale 18:30, then Munster 21:00",
      description:
        "Champions Cup round 2, Saturday 12 December 2026, Madrid time: Leinster v Sale Sharks 18:30, Bristol v Munster 21:00. Fans' meeting point at O'Connell St, Espoz y Mina 7, less than a minute from Sol. Open 16:00–03:30.",
      eyebrow: "Investec Champions Cup · round 2 · Saturday 12 December 2026 · Madrid time",
      h1: "A Champions Cup Saturday near Sol: Leinster at 18:30, Munster at 21:00",
      lead:
        "Round 2 of the Champions Cup gives Irish rugby fans in Madrid a full Saturday evening. Leinster host Sale Sharks at 18:30 Madrid time, and at 21:00 Munster are away at Bristol Bears. O'Connell St, the Irish pub at Espoz y Mina 7, less than a minute from Sol, opens at 16:00 and stays open until 03:30 — a fans' meeting point for the whole evening, with Leinster v Sale and Bristol v Munster live on our screens.",
      screeningName: "Leinster v Sale Sharks live on screen at O'Connell St",
      sections: [
        {
          title: "Saturday's Champions Cup, Madrid time",
          list: [
            "16:00 — we open",
            "16:15 — Leicester Tigers v Clermont Auvergne (Pool 1) and Montpellier v Vodacom Bulls (Pool 4)",
            "18:30 — Leinster v Sale Sharks (Pool 1, Laya Arena, Dublin) and Saracens v La Rochelle (Pool 2)",
            "21:00 — Bristol Bears v Munster (Pool 3, Ashton Gate) and Cardiff v Bath (Pool 4)",
            "03:30 — we close",
          ],
          note: "Dates, kick-offs, pools and venues as listed by EPC Rugby (epcrugby.com, Champions Cup matches), converted to Madrid time. Times can move — check again on the day.",
        },
        {
          title: "Leinster at 18:30",
          paras: [
            "Leinster v Sale Sharks is the main rugby screen of the early evening: 18:30 in Madrid, 17:30 in Dublin. Leicester v Clermont, earlier at 16:15, is in the same pool, so Pool 1 followers can watch how the group moves before Leinster kick off.",
            "Several games share a kick-off time, so tell us at the bar which match you are here for and ask which screen has it.",
          ],
        },
        {
          title: "Munster at 21:00",
          paras: [
            "No need to move on after Leinster: Bristol Bears v Munster kicks off at 21:00 Madrid time (20:00 in Bristol and in Ireland), live on our screens. Leinster and Munster supporters can share the same corner for both games.",
            "Cardiff v Bath starts at the same time, for anyone following the Welsh or English sides.",
          ],
        },
        {
          title: "Round 2 began on Friday",
          paras: [
            "The round opened on Friday 11 December at 21:00 Madrid time with Glasgow Warriors v Pau — another Pool 1 game — and Stade Français v Northampton Saints. On Friday we are open 16:00–03:30 too.",
          ],
        },
        {
          title: "Getting here",
          paras: [
            "Sol station (Metro lines 1, 2 and 3, and Cercanías) comes out onto Puerta del Sol. Calle de Espoz y Mina leaves the east end of the square heading south; number 7 has a red facade with gold O'CONNELL ST. lettering.",
            "Meeting friends? \"O'Connell St, Espoz y Mina 7, just off Sol\" is all they need — and with us open until 03:30, the evening does not have to end after the 21:00 game.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/champions-cup-round-3-irish-rugby-weekend-sol", label: "Champions Cup 8–10 Jan: Irish rugby weekend near Sol" },
        { href: "/news/leinster-sale-champions-cup-saturday-sol", label: "Leinster v Sale: Irish rugby Saturday near Sol" },
        { href: "/news/leinster-sale-saturday-arrival-and-after-sol", label: "Saturday: when to arrive and after the match" },
        { href: "/news/saturday-12-december-rugby-premier-league-sol", label: "Saturday 12 December hour by hour: rugby and Premier League" },
        { href: "/news/sale-sharks-fans-madrid-meeting-point-sol", label: "Sale Sharks fans: meeting point near Sol" },
        { href: "/news/leinster-sale-first-rugby-match-guide-sol", label: "First rugby match? Leinster v Sale explained" },
        { href: "/news/leinster-sale-tonight-madrid-rugby-players-sol", label: "Play rugby in Madrid? Leinster v Sale tonight" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/champions-cup-sabado-leinster-munster-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol on a Champions Cup rugby Saturday",
    },
    es: {
      title: "Sábado de Champions Cup en Sol: Leinster–Sale 18:30 y Munster 21:00",
      description:
        "Champions Cup, jornada 2, sábado 12 de diciembre de 2026, hora de Madrid: Leinster–Sale Sharks 18:30 y Bristol–Munster 21:00. Punto de encuentro en O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Abierto de 16:00 a 03:30.",
      eyebrow: "Investec Champions Cup · jornada 2 · sábado 12 de diciembre de 2026 · hora de Madrid",
      h1: "Un sábado de Champions Cup junto a Sol: Leinster a las 18:30 y Munster a las 21:00",
      lead:
        "La segunda jornada de la Champions Cup deja a la afición del rugby irlandés en Madrid una tarde de sábado completa. Leinster recibe a Sale Sharks a las 18:30 hora de Madrid y, a las 21:00, Munster juega en Bristol. O'Connell St, el pub irlandés de Espoz y Mina 7, a menos de un minuto de Sol, abre a las 16:00 y sigue abierto hasta las 03:30: punto de encuentro para toda la tarde, con el Leinster–Sale y el Bristol–Munster en directo en nuestras pantallas.",
      screeningName: "Leinster–Sale Sharks en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "La Champions Cup del sábado, hora de Madrid",
          list: [
            "16:00 — abrimos",
            "16:15 — Leicester Tigers–Clermont Auvergne (grupo 1) y Montpellier–Vodacom Bulls (grupo 4)",
            "18:30 — Leinster–Sale Sharks (grupo 1, Laya Arena, Dublín) y Saracens–La Rochelle (grupo 2)",
            "21:00 — Bristol Bears–Munster (grupo 3, Ashton Gate) y Cardiff–Bath (grupo 4)",
            "03:30 — cerramos",
          ],
          note: "Fechas, horas, grupos y estadios según EPC Rugby (epcrugby.com, partidos de la Champions Cup), pasados a hora de Madrid. Los horarios pueden cambiar: compruébalo el mismo día.",
        },
        {
          title: "Leinster a las 18:30",
          paras: [
            "El Leinster–Sale Sharks es la pantalla de rugby principal de la primera parte de la tarde: 18:30 en Madrid, 17:30 en Dublín. El Leicester–Clermont, antes, a las 16:15, es del mismo grupo, así que quien siga el grupo 1 puede ver cómo se mueve antes de que empiece Leinster.",
            "Varios partidos coinciden a la misma hora: dinos en la barra cuál vienes a ver y pregunta en qué pantalla está.",
          ],
        },
        {
          title: "Munster a las 21:00",
          paras: [
            "No hace falta irse después de Leinster: el Bristol Bears–Munster empieza a las 21:00 hora de Madrid (20:00 en Bristol y en Irlanda), en directo en nuestras pantallas. La afición de Leinster y la de Munster pueden compartir rincón para los dos partidos.",
            "A la misma hora empieza el Cardiff–Bath, para quien siga a los equipos galeses o ingleses.",
          ],
        },
        {
          title: "La jornada empezó el viernes",
          paras: [
            "La jornada arrancó el viernes 11 de diciembre a las 21:00 hora de Madrid con el Glasgow Warriors–Pau, otro partido del grupo 1, y el Stade Français–Northampton Saints. El viernes también abrimos de 16:00 a 03:30.",
          ],
        },
        {
          title: "Cómo llegar",
          paras: [
            "La estación de Sol (Metro líneas 1, 2 y 3, y Cercanías) sale a la Puerta del Sol. La calle de Espoz y Mina sale del extremo este de la plaza hacia el sur; el número 7 tiene la fachada roja con las letras doradas O'CONNELL ST.",
            "¿Quedas con amigos? Con «O'Connell St, Espoz y Mina 7, al lado de Sol» les basta. Y como abrimos hasta las 03:30, la noche no tiene por qué acabar con el partido de las 21:00.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol", label: "Champions Cup 8–10 ene: fin de semana de rugby irlandés junto a Sol" },
        { href: "/es/noticias/leinster-sale-champions-cup-sabado-sol", label: "Leinster–Sale: sábado de rugby irlandés en Sol" },
        { href: "/es/noticias/leinster-sale-sabado-llegada-y-despues-sol", label: "Sábado: a qué hora llegar y después del partido" },
        { href: "/es/noticias/sabado-12-diciembre-rugby-premier-sol", label: "El sábado 12 de diciembre hora a hora: rugby y Premier" },
        { href: "/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol", label: "Afición de Sale Sharks: punto de encuentro en Sol" },
        { href: "/es/noticias/leinster-sale-primer-partido-rugby-guia-sol", label: "¿Primer partido de rugby? Leinster–Sale explicado" },
        { href: "/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol", label: "¿Juegas al rugby en Madrid? Leinster–Sale esta noche" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/champions-cup-saturday-leinster-munster-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "O'Connell St, pub irlandés junto a la Puerta del Sol, en un sábado de rugby de Champions Cup",
    },
  },
};
