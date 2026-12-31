import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Fourth article for Real Madrid v Olympiacos (EuroLeague Round 21, Thu 7 Jan 2027 20:45 Madrid / 21:45 Athens, T-15):
 * After the game near Puerta del Sol — Metro line 2 from Movistar Arena (Goya) back to Sol, open until 03:00.
 * Verified via EuroLeague live API E2026_210 (re-checked 23 Dec 2026: 2027-01-07T20:45:00, confirmedHour: true, MOVISTAR ARENA).
 * Thursday opening hours (lib/venue.ts HOURS): 18:00–03:00.
 * Channel not named. No prices. O'Connell St only.
 * Published 23 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const REAL_MADRID_OLYMPIACOS_AFTER_GAME: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-olympiacos-after-the-game-sol",
    es: "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol",
  },
  published: "2026-12-23T10:20:00+01:00",
  startDate: "2027-01-07T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "EuroLeague Round 21: Real Madrid vs Olympiacos Piraeus",
  homeTeam: "Real Madrid",
  awayTeam: "Olympiacos Piraeus",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "After Real Madrid v Olympiacos near Sol · Thu 7 Jan 2027",
      description:
        "Where to go after Real Madrid v Olympiacos (Thu 7 Jan 2027, 20:45): Metro line 2 direct from Goya to Sol and O'Connell St, less than a minute from Sol, open until 03:00.",
      eyebrow: "EuroLeague · Round 21 · Thursday 7 January 2027 · 20:45 Madrid",
      h1: "After Real Madrid v Olympiacos: back to Sol from Movistar Arena on Thursday night",
      lead:
        "With tip-off at 20:45 on Thursday 7 January 2027 (21:45 Athens time), Real Madrid v Olympiacos Piraeus at Movistar Arena finishes around 22:45 — right in time to head back into central Madrid. O'Connell St at Espoz y Mina 7, less than a minute from Sol, stays open until 03:00 on Thursday as a fans' meeting point for both visiting Olympiacos supporters and Madridistas.",
      screeningName: "Real Madrid vs Olympiacos live on screen and post-game meeting point at O'Connell St",
      sections: [
        {
          title: "Direct back from Movistar Arena to Sol on Metro line 2",
          paras: [
            "Walk two minutes from Movistar Arena to Goya station and board Metro line 2 westbound towards Cuatro Caminos. Four stops later — Banco de España, Sevilla, Sol — you are back in the heart of Madrid in roughly ten minutes.",
            "From Puerta del Sol exit, Espoz y Mina 7 is less than a minute on foot. Metro Madrid runs until 01:30, and central taxis pass along Carrera de San Jerónimo and Calle de Alcalá all night.",
          ],
        },
        {
          title: "Open until 03:00 on Thursday night",
          paras: [
            "We open at 18:00 for pre-game drinks and show Real Madrid v Olympiacos live at 20:45 for anyone without an arena ticket. After the buzzer, friends coming from Movistar Arena can join right back in until 03:00.",
          ],
        },
        {
          title: "Καλώς ήρθατε στη Μαδρίτη — Visiting Olympiacos fans",
          paras: [
            "Μετά το Ρεάλ Μαδρίτης – Ολυμπιακός (Πέμπτη 7 Ιανουαρίου 2027, 20:45 ώρα Μαδρίτης / 21:45 Ελλάδας), πάρτε τη γραμμή 2 του μετρό από τη Goya απευθείας για Sol. Το O'Connell St (Espoz y Mina 7) είναι σε λιγότερο από ένα λεπτό από τη Sol και μένει ανοιχτό μέχρι τις 03:00.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More on Real Madrid v Olympiacos",
      links: [
        { href: "/news/real-madrid-maccabi-tel-aviv-israeli-fans-meeting-point-sol", label: "Maccabi Tel Aviv fans: Real Madrid v Maccabi, Thu 21 January near Sol" },
        { href: "/news/real-madrid-olympiacos-watch-live-sol-without-ticket", label: "Watch Real Madrid v Olympiacos live near Sol without a ticket (Thu 7 Jan)" },
        { href: "/news/real-madrid-olympiacos-pre-game-sol-thursday", label: "Pre-game plan & arrival times near Sol (Thu 7 Jan)" },
        { href: "/news/real-madrid-olympiacos-sol-to-arena-metro", label: "Sol to Movistar Arena by Metro line 2" },
        { href: "/news/real-madrid-olympiacos-fans-meeting-point-sol", label: "Olympiacos fans in Madrid: meeting point near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub less than a minute from Puerta del Sol, post-game meeting point after Real Madrid v Olympiacos",
    },
    es: {
      title: "Después del Real Madrid–Olympiacos en Sol · jue 7 ene 2027",
      description:
        "Dónde seguir la noche tras el Real Madrid–Olympiacos (jue 7 ene 2027, 20:45): Metro línea 2 directo de Goya a Sol y O'Connell St, a menos de un minuto de Sol, hasta las 03:00.",
      eyebrow: "EuroLeague · Jornada 21 · Jueves 7 de enero de 2027 · 20:45 Madrid",
      h1: "Después del Real Madrid–Olympiacos: vuelta a Sol desde el Movistar Arena el jueves por la noche",
      lead:
        "Con salto inicial a las 20:45 del jueves 7 de enero de 2027 (21:45 hora de Atenas), el Real Madrid–Olympiacos Piraeus del Movistar Arena termina alrededor de las 22:45, a una hora ideal para bajar al centro. O'Connell St en Espoz y Mina 7, a menos de un minuto de Sol, abre los jueves hasta las 03:00 como punto de encuentro para aficionados visitantes y madridistas.",
      screeningName: "Real Madrid–Olympiacos en directo y punto de encuentro postpartido en O'Connell St",
      sections: [
        {
          title: "Directo del Movistar Arena a Sol en Metro línea 2",
          paras: [
            "Al salir del Movistar Arena caminas dos minutos hasta la estación de Goya y tomas la línea 2 de Metro dirección Cuatro Caminos. En unas cuatro paradas y alrededor de diez minutos estás de vuelta en Puerta del Sol.",
            "Desde la salida de Sol, Espoz y Mina 7 queda a menos de un minuto a pie. El Metro circula hasta la 01:30 y hay taxis continuos por Carrera de San Jerónimo y Alcalá.",
          ],
        },
        {
          title: "Abierto hasta las 03:00 el jueves",
          paras: [
            "Abrimos a las 18:00 para la previa y emitimos el Real Madrid–Olympiacos en directo a las 20:45 para quienes se queden sin entrada. Al acabar en el pabellón, todo el grupo puede reencontrarse aquí hasta las 03:00.",
          ],
        },
        {
          title: "Nota para aficionados del Olympiacos que viajan a Madrid",
          paras: [
            "Recuerda que Madrid (CET) lleva una hora menos que Atenas (EET): el partido arranca a las 20:45 locales. Si os alojáis por el centro, volver a Sol tras el pitido final os deja a un paso del hotel y de nuestro punto de encuentro.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre el Real Madrid–Olympiacos",
      links: [
        { href: "/es/noticias/real-madrid-maccabi-tel-aviv-aficion-israeli-punto-encuentro-sol", label: "Afición del Maccabi Tel Aviv: Real Madrid–Maccabi, jueves 21 de enero junto a Sol" },
        { href: "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol", label: "Ver Real Madrid–Olympiacos en directo junto a Sol sin entrada (jue 7 ene)" },
        { href: "/es/noticias/real-madrid-olympiacos-previa-jueves-sol", label: "Previa y a qué hora llegar junto a Sol (jue 7 ene)" },
        { href: "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro", label: "De Sol al Movistar Arena en Metro línea 2" },
        { href: "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol", label: "Afición del Olympiacos en Madrid: punto de encuentro en Sol" },
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-olympiacos-after-the-game-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St a menos de un minuto de la Puerta del Sol tras el Real Madrid–Olympiacos",
    },
  },
};
