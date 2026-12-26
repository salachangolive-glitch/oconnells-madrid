import { ADDRESS } from "@/lib/venue";

/**
 * Real Madrid v FC Bayern München, EuroLeague R17 (E2026_166) — Tue 15 Dec 2026, 20:45, Movistar Arena.
 * Angle: a match-day timing plan for Bayern groups — when O'Connell St opens (18:00), when to head
 * east, what to check on the ticket, and the late window after the buzzer (open until 03:00).
 * Not covered by the fans-bar guide (26 Nov) or the Sol↔Goya transport guide (28 Nov).
 * Facts only from Radar ficha 5 bis + the existing Bayern pages (hours, Metro line 2, walking time).
 * No arena doors time is stated (not verified): readers are told to check their ticket.
 * Owner 26 Nov 11:13: all major sports incl. basketball live on our screens; no channel named.
 * Published 30 Nov 2026 by the "OC eventos importantes con antelación" routine (T-15).
 */
export const BAYERN_MATCH_DAY_TIMING = {
  paths: {
    en: "/news/real-madrid-bayern-match-day-timing-sol",
    de: "/de/real-madrid-bayern-spieltag-zeitplan-sol",
  },
  published: "2026-11-30T10:30:00+01:00",
  start: "2026-12-15T20:45:00+01:00",
  arenaUrl:
    "https://www.movistararena.es/en/programacion/evento/real-madrid-vs-fc-bayern-munchen-jornada-17-euroliga-26-27/15-12-2026/20:45",
  euroleagueUrl: "https://www.euroleaguebasketball.net/euroleague/",
  meetingFold: {
    en: {
      address: ADDRESS.full,
      mapsLabel: "Route",
      fcfs: "No reservations — first come, first served.",
      solProximity: "Less than a minute on foot from Puerta del Sol. Tuesday 15 December: open 18:00–03:00.",
      extraLang: {
        lang: "de",
        text: "Spieltag-Zeitplan: ab 18:00 Uhr Treffpunkt im O'Connell St, Anpfiff 20:45 Uhr in der Movistar Arena.",
      },
    },
    de: {
      address: ADDRESS.full,
      mapsLabel: "Route öffnen",
      fcfs: "Keine Reservierung — Reihenfolge nach Ankunft.",
      solProximity: "Weniger als eine Minute zu Fuß von der Puerta del Sol. Dienstag, 15. Dezember: geöffnet 18:00–03:00 Uhr.",
      extraLang: {
        lang: "de",
        text: "Ab 18:00 Uhr Treffpunkt, Anpfiff 20:45 Uhr — und nach dem Spiel wieder dieselbe Tür.",
      },
    },
  },
  copy: {
    en: {
      title: "Real Madrid v Bayern match day: a timing plan from Sol",
      description:
        "Tue 15 Dec 2026, tip-off 20:45 at the Movistar Arena: a simple match-day plan for Bayern fans — meet at O'Connell St from 18:00, head east with time to spare, regroup after the game until 03:00.",
      eyebrow: "Real Madrid v FC Bayern · EuroLeague · Tue 15 Dec 2026 · 20:45 · match-day timing",
      h1: "Real Madrid v Bayern: your match-day timing plan, starting at Sol",
      lead:
        "Tip-off at the Movistar Arena is 20:45 Madrid time on Tuesday 15 December. If your group is spread across hotels in the centre, here is a simple plan for the evening: one meeting point, one time to leave, and one door to come back to. O'Connell St, Calle de Espoz y Mina 7, is less than a minute from Sol.",
      screeningName: "Bayern fans meeting point at O'Connell St, Real Madrid v Bayern live on our screens",
      sections: [
        {
          title: "The fixed points",
          list: [
            "Real Madrid v FC Bayern München, EuroLeague basketball, round 17",
            "Tip-off: Tuesday 15 December 2026, 20:45 Madrid time (CET — same time zone as Munich)",
            "Venue: Movistar Arena, Avenida de Felipe II, Madrid (Goya metro)",
            "O'Connell St on the day: open 18:00–03:00",
          ],
          note:
            "Tip-off and venue per EuroLeague game E2026_166 and the Movistar Arena listing. Times can move — check again on the day.",
        },
        {
          title: "18:00 — doors open at O'Connell St",
          paras: [
            "We open at 18:00 on Tuesday. That is the moment to send one Maps pin to the whole group: Calle de Espoz y Mina 7, just off Puerta del Sol. Whoever arrives first holds the spot; there are no reservations, so it is first come, first served.",
            "Use this first part of the evening to sort the practical things: who has which ticket, who is coming without one, and where you will meet again after the game.",
          ],
        },
        {
          title: "Leaving for the arena — give yourselves time",
          paras: [
            "From Sol it is Metro line 2 towards Goya, five stops with no change. We are not going to give you a minute-perfect departure time: crowds, entry queues and stragglers vary. Plan to leave the centre with a comfortable margin before 20:45 rather than at the last minute.",
            "Check your ticket and the Movistar Arena page for entry details — the arena sets its own door times, and we only list what is verified.",
          ],
        },
        {
          title: "20:45 — tip-off",
          paras: [
            "Those with tickets are at the Movistar Arena. Those without stay with us: the game is live on our screens at O'Connell St, so nobody in the group misses it.",
            "Real Madrid and Bayern shirts are both welcome.",
          ],
        },
        {
          title: "After the buzzer — the late window",
          paras: [
            "Line 2 from Goya back towards Cuatro Caminos takes you to Sol; Metro de Madrid runs until about 01:30. If you would rather walk, it is roughly 3 km along Calle de Alcalá — around 35–40 minutes at an easy pace.",
            "We stay open until 03:00, so there is no rush: agree the meeting point before you leave the arena, and the whole group meets back at the same door.",
          ],
        },
      ],
      find: "Getting here",
      dir: "Route",
      more: "More",
      links: [
        { href: "/news/movistar-arena-bayern-fans-bar", label: "Movistar Arena Bayern Fans Bar — Real Madrid v Bayern, 15 Dec" },
        { href: "/news/real-madrid-bayern-sol-goya-and-back", label: "Sol to the Movistar Arena and back" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Opening hours and location" },
        { href: "/de/real-madrid-bayern-spieltag-zeitplan-sol", label: "Spieltag-Zeitplan ab Sol (Deutsch)" },
      ],
      other: {
        href: "/de/real-madrid-bayern-spieltag-zeitplan-sol",
        label: "Auf Deutsch: Zeitplan für den Spieltag ab Sol",
        lang: "de",
      },
      alt: "Beer taps at the bar of O'Connell St Irish pub by Puerta del Sol",
    },
    de: {
      title: "Real Madrid–Bayern Spieltag: Zeitplan ab Sol",
      description:
        "Di 15. Dez. 2026, Anpfiff 20:45 in der Movistar Arena: der Spieltag-Zeitplan für Bayern-Fans — ab 18:00 Treffpunkt im O'Connell St, rechtzeitig los, nach dem Spiel zurück bis 03:00 Uhr.",
      eyebrow: "Real Madrid v FC Bayern · EuroLeague · Di 15. Dez. 2026 · 20:45 · Spieltag-Zeitplan",
      h1: "Real Madrid–Bayern: euer Zeitplan für den Spieltag, Start an der Puerta del Sol",
      lead:
        "Anpfiff in der Movistar Arena ist am Dienstag, 15. Dezember, um 20:45 Uhr Madrider Zeit. Wenn eure Gruppe auf verschiedene Hotels im Zentrum verteilt ist, hier ein einfacher Plan für den Abend: ein Treffpunkt, eine Abfahrt, eine Tür für die Rückkehr. Das O'Connell St in der Calle de Espoz y Mina 7 liegt weniger als eine Minute von Sol entfernt.",
      screeningName: "Bayern-Fans Treffpunkt im O'Connell St, Real Madrid–Bayern live auf unseren Screens",
      sections: [
        {
          title: "Die festen Punkte",
          list: [
            "Real Madrid v FC Bayern München, EuroLeague-Basketball, Spieltag 17",
            "Anpfiff: Dienstag, 15. Dezember 2026, 20:45 Uhr Madrider Zeit (MEZ — gleiche Zeitzone wie München)",
            "Halle: Movistar Arena, Avenida de Felipe II, Madrid (Metro Goya)",
            "O'Connell St am Spieltag: geöffnet 18:00–03:00 Uhr",
          ],
          note:
            "Angaben laut EuroLeague-Spiel E2026_166 und Movistar Arena. Zeiten können sich ändern — prüft sie am Spieltag noch einmal.",
        },
        {
          title: "18:00 Uhr — wir öffnen",
          paras: [
            "Am Dienstag öffnen wir um 18:00 Uhr. Das ist der Moment, der ganzen Gruppe einen Maps-Pin zu schicken: Calle de Espoz y Mina 7, direkt an der Puerta del Sol. Wer zuerst da ist, hält die Plätze; Reservierungen gibt es nicht, Reihenfolge nach Ankunft.",
            "Nutzt den ersten Teil des Abends für das Praktische: Wer hat welches Ticket, wer kommt ohne, und wo trefft ihr euch nach dem Spiel wieder?",
          ],
        },
        {
          title: "Abfahrt zur Arena — plant Puffer ein",
          paras: [
            "Ab Sol fahrt ihr mit der Metro-Linie 2 Richtung Goya, fünf Stationen ohne Umstieg. Eine minutengenaue Abfahrtszeit geben wir bewusst nicht vor: Andrang, Schlangen am Einlass und Nachzügler sind jedes Mal anders. Fahrt mit genug Reserve vor 20:45 Uhr los, nicht in letzter Minute.",
            "Prüft euer Ticket und die Seite der Movistar Arena für die Einlassdetails — die Halle legt ihre eigenen Öffnungszeiten fest, und wir nennen nur, was bestätigt ist.",
          ],
        },
        {
          title: "20:45 Uhr — Anpfiff",
          paras: [
            "Wer ein Ticket hat, ist in der Movistar Arena. Wer keins hat, bleibt bei uns: Das Spiel läuft live auf unseren Screens im O'Connell St — die Antwort auf „Real Madrid Bayern Basketball, wo schauen?“ nahe Sol.",
            "Trikots von Real Madrid und Bayern sind beide willkommen.",
          ],
        },
        {
          title: "Nach der Schlusssirene — das späte Zeitfenster",
          paras: [
            "Mit der Linie 2 von Goya Richtung Cuatro Caminos kommt ihr zurück nach Sol; die Metro de Madrid fährt bis etwa 01:30 Uhr. Wer lieber läuft: rund 3 km über die Calle de Alcalá, etwa 35–40 Minuten in gemütlichem Tempo.",
            "Wir haben bis 03:00 Uhr geöffnet, also kein Stress: Macht den Treffpunkt aus, bevor ihr die Arena verlasst, und die ganze Gruppe trifft sich wieder an derselben Tür.",
          ],
        },
      ],
      find: "So findet ihr uns",
      dir: "Route öffnen",
      more: "Mehr",
      links: [
        { href: "/de/real-madrid-bayern-basketball-treffpunkt-sol", label: "Bayern Fans Madrid Treffpunkt — Real Madrid–Bayern, 15. Dez." },
        { href: "/de/real-madrid-bayern-hin-und-zurueck-sol-goya", label: "Hin und zurück: Sol – Goya" },
        { href: "/de", label: "O'Connell St auf Deutsch" },
        { href: "/whats-on", label: "What's On (Englisch)" },
        { href: "/news/real-madrid-bayern-match-day-timing-sol", label: "Match-day timing plan from Sol (English)" },
      ],
      other: {
        href: "/news/real-madrid-bayern-match-day-timing-sol",
        label: "In English: match-day timing plan from Sol",
        lang: "en",
      },
      alt: "Zapfhähne an der Theke des Irish Pubs O'Connell St an der Puerta del Sol",
    },
  },
} as const;
