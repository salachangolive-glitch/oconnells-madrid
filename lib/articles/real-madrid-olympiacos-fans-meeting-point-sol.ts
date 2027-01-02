import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Real Madrid v Olympiacos, EuroLeague round 21 —
 * Thu 7 Jan 2027, 20:45 Europe/Madrid (19:45Z), Movistar Arena.
 * Visiting-fans angle for Olympiacos supporters travelling to Madrid (EN + ES).
 * Verified 2026-12-17 ~10:33 Madrid: api-live.euroleague.net v2 E2026 game 210
 * (identifier E2026_210, localDate 2027-01-07T20:45:00, utcDate 19:45Z,
 * confirmedDate/confirmedHour true, gameStatus Confirmed, round 21, venue MOVISTAR ARENA).
 * Thursday hours 18:00–03:00 (lib/venue.ts HOURS.monThu). Channel not named.
 * Visiting fans probable but not confirmed: no organised groups, no confirmed gathering implied.
 * No reservations / first-come wording (DG 9 Dec 2026). T-21 article.
 * Routine «OC RM–Olympiacos punto de encuentro», 17 Dec 2026 pass.
 * 24 Dec 2026 reinforcement pass: Metro line 2 step by step (Sol → Sevilla → Banco de España
 * → Retiro → Príncipe de Vergara → Goya, direction Las Rosas; stations checked on
 * madridmetro.org line 2) and Thursday evening plan. Date/hour re-checked on the EuroLeague feed
 * E2026_210 on 24 Dec 2026: unchanged (2027-01-07T20:45:00, confirmed).
 */
export const RM_OLYMPIACOS_FANS_MEETING_POINT: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-olympiacos-fans-meeting-point-sol",
    es: "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol",
  },
  published: "2026-12-17T11:00:00+01:00",
  startDate: "2027-01-07T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Olympiacos (EuroLeague)",
  homeTeam: "Real Madrid",
  awayTeam: "Olympiacos",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Olympiacos fans in Madrid, Thu 7 Jan 20:45: meeting point near Sol",
      description:
        "Travelling to Madrid for Real Madrid v Olympiacos in the EuroLeague, Thursday 7 January 2027 at 20:45? O'Connell St, Espoz y Mina 7, is a fans' meeting point less than a minute from Sol, open from 18:00.",
      eyebrow: "EuroLeague · Thursday 7 January 2027 · 20:45 Madrid · visiting fans",
      h1: "Olympiacos fans in Madrid for Real Madrid v Olympiacos: a meeting point near Sol",
      lead:
        "Olympiacos play Real Madrid in the EuroLeague on Thursday 7 January 2027, tip-off 20:45 Madrid time at the Movistar Arena. If you are travelling from Greece for the game, or spending the first week of January in Madrid, it helps to have one easy address in the centre. O'Connell St, an Irish pub at Espoz y Mina 7, less than a minute from Puerta del Sol, is a fans' meeting point where you can meet friends before heading to the arena, or watch the game with us if you are not going inside.",
      screeningName: "Real Madrid v Olympiacos live on screen at O'Connell St",
      sections: [
        {
          title: "The game",
          list: [
            "Real Madrid v Olympiacos, EuroLeague regular season, round 21",
            "Thursday 7 January 2027, tip-off 20:45 Madrid time (21:45 in Athens)",
            "Movistar Arena, Avenida de Felipe II 1, Madrid",
            "O'Connell St, Espoz y Mina 7, less than a minute from Sol",
          ],
          note: "Date, tip-off and venue as published by the EuroLeague (game E2026/210, date and hour confirmed, checked on 17 December 2026). Schedules can change, so check again before you travel.",
        },
        {
          title: "Before the game: meet near Sol",
          paras: [
            "On Thursday we open at 18:00, so there is time from early evening to meet up, have a drink and talk about the game before tip-off. The address is simple to share with friends arriving from different parts of the city: from Puerta del Sol, walk into Calle de Espoz y Mina and you are at our door, number 7, in less than a minute.",
            "If you are coming with your own group, agree on the time here in advance; Thursday evenings are lively in the centre.",
          ],
        },
        {
          title: "Evening plan for Thursday 7 January",
          list: [
            "From 18:00 — O'Connell St opens at Espoz y Mina 7. Nothing is scheduled before opening time.",
            "18:00–19:30 — meet friends near Sol, have a drink and warm up for the game. If you are travelling from Greece, remember that Madrid is one hour behind Athens.",
            "Around 19:45–20:00 — if you have a ticket, leave Sol on Metro line 2 towards Goya, with margin before tip-off.",
            "20:45 Madrid time (21:45 in Athens) — tip-off at Movistar Arena, and live on our screens for anyone staying in the centre.",
            "After the game — line 2 back from Goya to Sol; on Thursday we stay open until 03:00.",
          ],
        },
        {
          title: "Watching the game with us",
          paras: [
            "No ticket for the arena? The game is live on our screens at O'Connell St from tip-off, in an Irish pub where match talk in English is part of the evening. Real Madrid and Olympiacos supporters are equally welcome.",
          ],
        },
        {
          title: "Getting to the Movistar Arena by Metro",
          paras: [
            "From Sol, Metro line 2 runs directly to Goya, with no change; the arena is on Avenida de Felipe II, next to Goya. Leave with some margin before the 20:45 tip-off.",
          ],
          list: [
            "At Sol station, take line 2 towards Las Rosas.",
            "Stay on the train through Sevilla, Banco de España, Retiro and Príncipe de Vergara, and get off at Goya.",
            "From Goya, walk a couple of minutes to Movistar Arena on Avenida de Felipe II.",
            "For the way back, line 2 from Goya towards Cuatro Caminos returns directly to Sol.",
          ],
        },
        {
          title: "After the final buzzer",
          paras: [
            "Line 2 from Goya brings you back to Sol. On Thursday we are open until 03:00, so there is time to return to the centre and talk the game over, whatever the result.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/real-madrid-olympiacos-understanding-basketball-statistics-sol", label: "Real Madrid v Olympiacos: understanding the basketball statistics" },
        { href: "/news/real-madrid-maccabi-tel-aviv-israeli-fans-meeting-point-sol", label: "Maccabi Tel Aviv fans: Real Madrid v Maccabi, Thu 21 January near Sol" },
        { href: "/news/real-madrid-olympiacos-discover-euroleague-first-time-sol", label: "Discover the EuroLeague with Real Madrid v Olympiacos" },
        { href: "/news/real-madrid-olympiacos-greek-residents-madrid-sol", label: "Greek residents in Madrid: Real Madrid v Olympiacos, 7 January" },
        { href: "/news/real-madrid-olympiacos-split-group-greek-fans-sol", label: "Olympiacos fans with and without tickets: a plan for your whole group" },
        { href: "/news/real-madrid-olympiacos-watch-live-sol-without-ticket", label: "Watch Real Madrid v Olympiacos live near Sol without a ticket (Thu 7 Jan)" },
        { href: "/news/real-madrid-olympiacos-after-the-game-sol", label: "After the game near Sol: Movistar Arena to Sol on Metro line 2" },
        { href: "/news/real-madrid-olympiacos-pre-game-sol-thursday", label: "Pre-game plan & what time to arrive (Thu 7 Jan)" },
        { href: "/news/real-madrid-olympiacos-sol-to-arena-metro", label: "From Sol to Movistar Arena (Metro L2): Real Madrid v Olympiacos, Thu 7 Jan" },
        { href: "/whats-on", label: "What's On" },
        { href: "/watch-football-madrid", label: "Watch sport in Sol" },
        { href: "/sports-bar-sol", label: "Sports bar near Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "The bar and sports screens at O'Connell St Irish pub near Puerta del Sol, a fans' meeting point before a EuroLeague night",
    },
    es: {
      title: "Afición del Olympiacos en Madrid, jue 7 ene 20:45: punto de encuentro en Sol",
      description:
        "¿Viajas a Madrid para el Real Madrid–Olympiacos de Euroliga del jueves 7 de enero de 2027 a las 20:45? O'Connell St, Espoz y Mina 7, es punto de encuentro a menos de un minuto de Sol, abierto desde las 18:00.",
      eyebrow: "Euroliga · jueves 7 de enero de 2027 · 20:45 Madrid · afición visitante",
      h1: "Afición del Olympiacos en Madrid para el Real Madrid–Olympiacos: punto de encuentro junto a Sol",
      lead:
        "El Olympiacos juega contra el Real Madrid en la Euroliga el jueves 7 de enero de 2027, a las 20:45 hora de Madrid en el Movistar Arena. Si vienes desde Grecia para el partido, o pasas la primera semana de enero en Madrid, ayuda tener una dirección fácil en el centro. O'Connell St, pub irlandés en Espoz y Mina 7, a menos de un minuto de la Puerta del Sol, es punto de encuentro para quedar con tus amigos antes de ir al pabellón, o para ver el partido con nosotros si no vas dentro.",
      screeningName: "Real Madrid–Olympiacos en directo en pantalla en O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Real Madrid–Olympiacos, Euroliga, fase regular, jornada 21",
            "Jueves 7 de enero de 2027, 20:45 hora de Madrid (21:45 en Atenas)",
            "Movistar Arena, Avenida de Felipe II 1, Madrid",
            "O'Connell St, Espoz y Mina 7, a menos de un minuto de Sol",
          ],
          note: "Fecha, hora y pabellón según la Euroliga (partido E2026/210, fecha y hora confirmadas, comprobado el 17 de diciembre de 2026). Los horarios pueden cambiar: compruébalo antes de viajar.",
        },
        {
          title: "Antes del partido: quedar junto a Sol",
          paras: [
            "Los jueves abrimos a las 18:00, así que desde primera hora de la tarde hay tiempo para quedar, tomar algo y calentar el partido. La dirección es fácil de pasar a amigos que llegan desde distintos puntos de la ciudad: desde la Puerta del Sol, entra en la calle de Espoz y Mina y en menos de un minuto estás en el número 7.",
            "Si vienes con tu propio grupo, acordad antes la hora aquí; los jueves por la tarde el centro está animado.",
          ],
        },
        {
          title: "Plan de la tarde del jueves 7 de enero",
          list: [
            "Desde las 18:00 — O'Connell St abre en Espoz y Mina 7. No hay nada previsto antes de la apertura.",
            "18:00–19:30 — queda con tus amigos junto a Sol, toma algo y calienta el partido. Si vienes desde Grecia, recuerda que en Madrid es una hora menos que en Atenas.",
            "Hacia las 19:45–20:00 — si tienes entrada, sal de Sol en la línea 2 de Metro hacia Goya, con margen antes del salto inicial.",
            "20:45 hora de Madrid (21:45 en Atenas) — salto inicial en el Movistar Arena, y en directo en nuestras pantallas para quien se quede en el centro.",
            "Después del partido — línea 2 de vuelta de Goya a Sol; los jueves abrimos hasta las 03:00.",
          ],
        },
        {
          title: "Ver el partido con nosotros",
          paras: [
            "¿Sin entrada para el pabellón? El partido va en directo en nuestras pantallas de O'Connell St desde el salto inicial, en un pub irlandés donde la charla de partido también en inglés forma parte de la noche. Aficionados del Real Madrid y del Olympiacos, todos bienvenidos.",
          ],
        },
        {
          title: "Cómo ir al Movistar Arena en Metro",
          paras: [
            "Desde Sol, la línea 2 de Metro llega directa a Goya, sin transbordo; el pabellón está en la Avenida de Felipe II, junto a Goya. Sal con algo de margen antes de las 20:45.",
          ],
          list: [
            "En la estación de Sol, coge la línea 2 dirección Las Rosas.",
            "Sigue en el tren por Sevilla, Banco de España, Retiro y Príncipe de Vergara, y bájate en Goya.",
            "Desde Goya, un par de minutos a pie hasta el Movistar Arena, en la Avenida de Felipe II.",
            "Para volver, la línea 2 desde Goya dirección Cuatro Caminos te deja directamente en Sol.",
          ],
        },
        {
          title: "Después de la bocina final",
          paras: [
            "La línea 2 te trae de Goya a Sol. Los jueves abrimos hasta las 03:00, así que hay tiempo de volver al centro y comentar el partido, sea cual sea el resultado.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más de O'Connell St",
      links: [
        { href: "/es/noticias/real-madrid-olympiacos-entender-estadisticas-baloncesto-sol", label: "Real Madrid–Olympiacos: cómo entender las estadísticas" },
        { href: "/es/noticias/real-madrid-maccabi-tel-aviv-aficion-israeli-punto-encuentro-sol", label: "Afición del Maccabi Tel Aviv: Real Madrid–Maccabi, jueves 21 de enero junto a Sol" },
        { href: "/es/noticias/real-madrid-olympiacos-descubre-euroliga-primera-vez-sol", label: "Descubre la Euroliga con el Real Madrid–Olympiacos" },
        { href: "/es/noticias/real-madrid-olympiacos-griegos-residentes-madrid-sol", label: "Residentes griegos en Madrid: Real Madrid–Olympiacos, 7 de enero" },
        { href: "/es/noticias/real-madrid-olympiacos-grupo-dividido-aficion-griega-sol", label: "Afición del Olympiacos con y sin entrada: un plan para todo el grupo" },
        { href: "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol", label: "Ver Real Madrid–Olympiacos en directo junto a Sol sin entrada (jue 7 ene)" },
        { href: "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol", label: "Después del partido junto a Sol: del Movistar Arena en Metro línea 2" },
        { href: "/es/noticias/real-madrid-olympiacos-previa-jueves-sol", label: "Previa y a qué hora llegar (jue 7 ene)" },
        { href: "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro", label: "De Sol al Movistar Arena (Metro L2): Real Madrid–Olympiacos, jue 7 ene" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Ver deporte en Sol" },
        { href: "/es/sports-bar-sol", label: "Bar deportivo junto a Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-olympiacos-fans-meeting-point-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Barra y pantallas deportivas en O'Connell St, pub irlandés junto a Sol, punto de encuentro antes de una noche de Euroliga",
    },
  },
};
