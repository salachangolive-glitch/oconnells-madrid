import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Third article for Real Madrid v Olympiacos Piraeus (T-17): pre-game plan & what time to arrive near Sol
 * on Thursday 7 January 2027 (20:45 Madrid CET / 21:45 Athens EET).
 * Verified via EuroLeague live API E2026_210 (re-checked 21 Dec 2026) and Radar 21 Dec 2026:
 *   Thu 7 Jan 2027, 20:45 Madrid (19:45 UTC), Movistar Arena, EuroLeague Round 21.
 * Thursday opening hours at O'Connell St: 18:00-03:00 (lib/venue.ts HOURS).
 * Channel not named. No reservations wording. No prices. O'Connell St only.
 * Published 21 Dec 2026 10:00 pass, routine «OC eventos importantes con antelación».
 */
export const RM_OLYMPIACOS_PRE_GAME_THURSDAY: MatchArticleData = {
  paths: {
    en: "/news/real-madrid-olympiacos-pre-game-sol-thursday",
    es: "/es/noticias/real-madrid-olympiacos-previa-jueves-sol",
  },
  published: "2026-12-21T10:25:00+01:00",
  startDate: "2027-01-07T20:45:00+01:00",
  sport: "Basketball",
  sportsEventName: "Real Madrid v Olympiacos Piraeus (EuroLeague Round 21)",
  homeTeam: "Real Madrid",
  awayTeam: "Olympiacos Piraeus",
  venue: "Movistar Arena",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Real Madrid v Olympiacos pre-game plan near Sol: what time to arrive Thu 7 Jan",
      description:
        "Pre-game timing for Real Madrid v Olympiacos on Thu 7 Jan 2027 (20:45 Madrid / 21:45 Athens): meet from 18:00 at O'Connell St near Sol, take Metro line 2 to Goya, or watch live on screen.",
      eyebrow: "EuroLeague · Round 21 · Thursday 7 January 2027 · 20:45 Madrid / 21:45 Athens",
      h1: "Real Madrid v Olympiacos pre-game near Sol: what time to arrive on Thursday 7 January",
      lead:
        "Flying in from Greece or meeting friends in Madrid for Real Madrid v Olympiacos on Thursday 7 January 2027? Tip-off at Movistar Arena is at 20:45 Madrid time (21:45 Athens time). O'Connell St at Espoz y Mina 7, less than a minute from Puerta del Sol, opens at 18:00 and works as a straightforward pre-game fans' meeting point — whether you are heading to Goya on Metro line 2 or staying to watch live on our screens.",
      screeningName: "Real Madrid v Olympiacos pre-game meeting point and live screening at O'Connell St",
      sections: [
        {
          title: "Thursday 7 January 2027 — suggested pre-game timing",
          list: [
            "18:00 — O'Connell St opens at Espoz y Mina 7, less than a minute from Puerta del Sol",
            "18:15–19:30 — pre-game meet-up with visiting Olympiacos fans and local supporters",
            "19:45–20:00 — leave Sol on Metro line 2 (towards Las Rosas): 4 direct stops to Goya, then a short walk to Movistar Arena",
            "20:45 Madrid (21:45 Athens EET / 19:45 UTC) — tip-off at Movistar Arena and live on our screens",
            "~22:45 to 03:00 — Metro line 2 back from Goya to Sol; we stay open until 03:00",
          ],
          note: "Fixture verified in the EuroLeague Round 21 schedule (game E2026/210: Thursday 7 January 2027, 20:45 Madrid / 19:45 UTC, Movistar Arena).",
        },
        {
          title: "Remember the one-hour time difference from Athens",
          paras: [
            "Madrid (CET) is one hour behind Athens (EET), so a 20:45 tip-off in Madrid matches 21:45 back in Greece. Starting your evening near Puerta del Sol between 18:00 and 19:30 gives travelling fans a relaxed pre-game window before taking the direct Metro line 2 ride to Goya.",
          ],
        },
        {
          title: "No arena ticket? Watch live near Sol",
          paras: [
            "If you are staying in the centre without a ticket for Movistar Arena, Real Madrid v Olympiacos is shown live on our screens from 20:45, and friends returning from the arena can rejoin you at Espoz y Mina 7 right after the final buzzer.",
          ],
        },
      ],
      find: "Where to find us",
      dir: "Get directions (Google Maps)",
      more: "More on Real Madrid v Olympiacos",
      links: [
        { href: "/news/real-madrid-olympiacos-after-work-colleagues-thursday-sol", label: "Real Madrid v Olympiacos: a Thursday evening with work colleagues" },
        { href: "/news/real-madrid-olympiacos-watch-live-sol-without-ticket", label: "Watch Real Madrid v Olympiacos live near Sol without a ticket (Thu 7 Jan)" },
        { href: "/news/real-madrid-olympiacos-after-the-game-sol", label: "After the game near Sol: Movistar Arena to Sol on Metro line 2" },
        { href: "/news/real-madrid-olympiacos-fans-meeting-point-sol", label: "Olympiacos fans in Madrid: meeting point near Sol" },
        { href: "/news/real-madrid-olympiacos-sol-to-arena-metro", label: "Sol to Movistar Arena by Metro line 2" },
        { href: "/whats-on", label: "What's On" },
        { href: "/sports-bar-sol", label: "Sports bar near Sol" },
        { href: "/location", label: "Location" },
      ],
      other: {
        href: "/es/noticias/real-madrid-olympiacos-previa-jueves-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "O'Connell St Irish pub near Puerta del Sol, pre-game meeting point for Real Madrid v Olympiacos",
    },
    es: {
      title: "Previa Real Madrid–Olympiacos en Sol: a qué hora llegar el jueves 7 ene",
      description:
        "Horarios para la previa del Real Madrid–Olympiacos el jue 7 ene 2027 (20:45 Madrid / 21:45 Atenas): queda desde las 18:00 en O'Connell St junto a Sol, sube en línea 2 a Goya o velo en directo.",
      eyebrow: "Euroliga · Jornada 21 · Jueves 7 de enero de 2027 · 20:45 Madrid / 21:45 Atenas",
      h1: "Previa del Real Madrid–Olympiacos junto a Sol: a qué hora llegar el jueves 7 de enero",
      lead:
        "¿Organizas la previa en Madrid para el Real Madrid–Olympiacos del jueves 7 de enero de 2027? El salto inicial en el Movistar Arena es a las 20:45 hora de Madrid (21:45 en Atenas). O'Connell St, en Espoz y Mina 7 y a menos de un minuto de la Puerta del Sol, abre a las 18:00 como punto de encuentro para aficionados del Olympiacos y locales, tanto si subes al pabellón en la línea 2 como si lo ves en directo en nuestras pantallas.",
      screeningName: "Previa y emisión en directo del Real Madrid–Olympiacos en O'Connell St",
      sections: [
        {
          title: "Jueves 7 de enero de 2027 — horarios recomendados de previa",
          list: [
            "18:00 — apertura de O'Connell St en Espoz y Mina 7, a menos de un minuto de la Puerta del Sol",
            "18:15–19:30 — encuentro previo con aficionados visitantes del Olympiacos y público local",
            "19:45–20:00 — salida desde Sol en Metro línea 2 (dirección Las Rosas): 4 paradas directas hasta Goya y breve paseo al Movistar Arena",
            "20:45 Madrid (21:45 Atenas EET / 19:45 UTC) — salto inicial en el Movistar Arena y en directo en nuestras pantallas",
            "~22:45 a 03:00 — vuelta en línea 2 de Goya a Sol; seguimos abiertos hasta las 03:00",
          ],
          note: "Partido comprobado en el calendario de la Euroliga (jornada 21, partido E2026/210: jueves 7 de enero de 2027, 20:45 hora de Madrid / 19:45 UTC, Movistar Arena).",
        },
        {
          title: "Una hora menos en Madrid respecto a Atenas",
          paras: [
            "Madrid (CET) tiene una hora menos que Atenas (EET), por lo que las 20:45 en Madrid equivalen a las 21:45 en Grecia. Empezar la tarde junto a Sol entre las 18:00 y las 19:30 da margen de sobra antes de coger la línea 2 directa hasta Goya.",
          ],
        },
        {
          title: "¿Sin entrada para el pabellón? En directo junto a Sol",
          paras: [
            "Si te quedas en el centro sin entrada para el Movistar Arena, emitimos el Real Madrid–Olympiacos en directo desde las 20:45 y al terminar el partido el grupo del pabellón puede volver a reunirse en Espoz y Mina 7.",
          ],
        },
      ],
      find: "Dónde estamos",
      dir: "Cómo llegar (Google Maps)",
      more: "Más sobre el Real Madrid–Olympiacos",
      links: [
        { href: "/es/noticias/real-madrid-olympiacos-jueves-companeros-trabajo-sol", label: "Real Madrid–Olympiacos: un jueves con compañeros de trabajo" },
        { href: "/es/noticias/real-madrid-olympiacos-ver-en-directo-sol", label: "Ver Real Madrid–Olympiacos en directo junto a Sol sin entrada (jue 7 ene)" },
        { href: "/es/noticias/real-madrid-olympiacos-despues-del-partido-sol", label: "Después del partido junto a Sol: del Movistar Arena en Metro línea 2" },
        { href: "/es/noticias/real-madrid-olympiacos-punto-encuentro-sol", label: "Afición del Olympiacos en Madrid: punto de encuentro en Sol" },
        { href: "/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro", label: "De Sol al Movistar Arena en Metro línea 2" },
        { href: "/es/whats-on", label: "What's On" },
        { href: "/es/sports-bar-sol", label: "Sports bar junto a Sol" },
        { href: "/es/location", label: "Ubicación" },
      ],
      other: {
        href: "/news/real-madrid-olympiacos-pre-game-sol-thursday",
        label: "Read in English",
        lang: "en",
      },
      alt: "Pub irlandés O'Connell St junto a la Puerta del Sol, punto de encuentro previo al Real Madrid–Olympiacos",
    },
  },
};
