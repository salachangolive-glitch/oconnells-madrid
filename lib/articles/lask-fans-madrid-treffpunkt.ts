import { ADDRESS, PHONE_DISPLAY } from "@/lib/venue";

/**
 * Real Madrid v LASK, UEFA Champions League league phase MD7:
 * Tue 19 Jan 2027, 21:00 Madrid, Estadio Santiago Bernabéu.
 * UEFA matchId 2049661 (kickOffTime 2027-01-19T20:00:00Z, utcOffset +1).
 * LASK fan travel: arrivals 18 and 19 Jan (lask.at Fanreisen).
 * OC meeting point + Dubliners and O'Reilly's only. Channel not named.
 */
export const LASK_UTM_WEB =
  "utm_source=web&utm_medium=organic&utm_campaign=lask-2027";
export const LASK_GBP_URL =
  "https://oconnellsmadrid.es/de/real-madrid-lask-treffpunkt-sol?utm_source=gbp&utm_medium=organic&utm_campaign=lask-2027";

const web = (path: string) => `${path}?${LASK_UTM_WEB}`;

export const LASK_FANS_MADRID = {
  paths: {
    en: "/news/lask-fans-madrid-meeting-point-sol",
    de: "/de/real-madrid-lask-treffpunkt-sol",
  },
  published: "2026-12-01T14:50:00+01:00",
  start: "2027-01-19T21:00:00+01:00",
  sources: {
    uefa: "https://match.uefa.com/v5/matches?matchId=2049661",
    realMadrid:
      "https://www.realmadrid.com/en-US/football/schedule/matches/real-madrid-lask-19-01-2027",
    realMadridTickets:
      "https://www.realmadrid.com/es-ES/futbol/partidos/entradas/real-madrid-lask-19-01-2027",
    laskEn:
      "https://www.lask.at/en/m/matches/pros/uefa-champions-league/spieltag-7-cl-ligaphase",
    laskDe:
      "https://www.lask.at/de/m/matches/pros/uefa-champions-league/spieltag-7-cl-ligaphase",
    laskFanreisen:
      "https://www.lask.at/de/m/news/fanreisen-zu-den-cl-auswaertsspielen",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=O%27Connell+St+Calle+de+Espoz+y+Mina+7+28012+Madrid&query_place_id=ChIJLdKNhYAoQg0RSYjRwIO4dZQ",
  phoneDisplay: PHONE_DISPLAY,
  phoneTel: "tel:+34915327956",
  meetingFold: {
    en: {
      address: ADDRESS.full,
      mapsLabel: "Directions",
      phoneLabel: "Call",
      solProximity: "A short walk from Puerta del Sol.",
      extraLang: {
        lang: "de",
        text:
          "Treffpunkt für LASK-Fans am 18. und 19. Januar — vor und nach dem Spiel im Santiago Bernabéu.",
      },
    },
    de: {
      address: ADDRESS.full,
      mapsLabel: "Route",
      phoneLabel: "Anrufen",
      solProximity: "Nur wenige Minuten zu Fuß von der Puerta del Sol.",
      extraLang: {
        lang: "de",
        text:
          "Treffpunkt für LASK-Fans am 18. und 19. Januar — vor und nach dem Spiel im Santiago Bernabéu.",
      },
    },
  },
  otherMeetingPointsTitle: {
    en: "Other meeting points",
    de: "Weitere Treffpunkte",
  },
  otherMeetingPointsIntro: {
    en: "LASK fans can also meet at these two pubs near Sol. No other bars are listed here.",
    de: "LASK-Fans können sich auch in diesen zwei Pubs nahe Sol treffen. Weitere Bars nennen wir hier nicht.",
  },
  otherMeetingPoints: [
    {
      name: "Dubliners",
      address: "Calle de Espoz y Mina 7, 28012 Madrid",
      phoneDisplay: "+34 915 32 79 56",
      phoneTel: "tel:+34915327956",
      mapsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Dubliners+Madrid&destination_place_id=ChIJLdKNhYAoQg0RE6Nxotwa1zw",
    },
    {
      name: "O'Reilly's Restaurant Bar",
      address: "Pasaje de Mathéu 4, 28012 Madrid",
      phoneDisplay: "+34 915 21 29 58",
      phoneTel: "tel:+34915212958",
      mapsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=O%27Reilly%27s+Restaurant+Bar+Madrid&destination_place_id=ChIJ_xTzj4AoQg0RVRz1eF0J3oA",
    },
  ],
  otherMapsLabel: { en: "Directions", de: "Route" },
  otherPhoneLabel: { en: "Call", de: "Anrufen" },
  copy: {
    en: {
      title: "LASK fans meeting point by Puerta del Sol — Real Madrid v LASK, 19 Jan",
      description:
        "LASK fans in Madrid: Real Madrid v LASK, UEFA Champions League, Tuesday 19 January 2027, 21:00 Madrid time, Estadio Santiago Bernabéu. Meeting point at O'Connell St, Calle de Espoz y Mina 7 by Puerta del Sol, on 18 and 19 January — before and after the match. Live on our screens.",
      eyebrow:
        "UEFA Champions League · Tuesday 19 January 2027 · 21:00 · Santiago Bernabéu",
      h1: "Real Madrid v LASK: meeting point for LASK fans by Puerta del Sol",
      lead:
        "Real Madrid host LASK at the Estadio Santiago Bernabéu on Tuesday 19 January 2027, Champions League league-phase matchday 7, kick-off 21:00 Madrid time. O'Connell St — Irish pub at Calle de Espoz y Mina 7, a short walk from Puerta del Sol — is a meeting point before you head to the stadium, and the same door when you come back. LASK lists supporter travel to Madrid on 18 and 19 January; we are a meeting point on both days. We open at 18:00 and put the match live on our screens.",
      screeningName:
        "LASK fans meeting point at O'Connell St for Real Madrid v LASK",
      sections: [
        {
          title: "The match",
          list: [
            "Real Madrid v LASK, UEFA Champions League, league phase, matchday 7",
            "Tuesday 19 January 2027, 21:00 Madrid time (CET)",
            "Estadio Santiago Bernabéu, Madrid",
          ],
          note: "Date, kick-off and venue as listed by UEFA, Real Madrid and LASK. Kick-off times can move — check again on the day. We do not name a TV channel on this page.",
        },
        {
          title: "Meeting point at O'Connell St",
          paras: [
            "Share one pin in the centre: Calle de Espoz y Mina 7, a short walk from Puerta del Sol. Meet here before you go to the Bernabéu, or stay in the centre and watch the match live on our screens.",
            "LASK lists supporter trips to Madrid on 18 and 19 January. Monday to Thursday we open at 18:00 and stay open until 03:00 — the same hours on Monday 18 and Tuesday 19 January.",
            "After the final whistle, come back to the same door.",
          ],
        },
      ],
      find: "Getting here",
      dir: "Directions",
      more: "More from O'Connell St",
      links: [
        { href: web("/whats-on"), label: "What's On" },
        { href: web("/champions-league"), label: "Champions League near Sol" },
        { href: web("/location"), label: "Opening hours and location" },
        {
          href: web("/de/real-madrid-lask-treffpunkt-sol"),
          label: "LASK-Fans Treffpunkt (Deutsch)",
        },
      ],
      other: {
        href: "/de/real-madrid-lask-treffpunkt-sol",
        label: "Auf Deutsch: LASK-Fans Treffpunkt an der Puerta del Sol",
        lang: "de",
      },
      alt: "Beer taps at the bar of O'Connell St Irish pub by Puerta del Sol",
    },
    de: {
      title: "LASK-Fans Treffpunkt an der Puerta del Sol — Real Madrid–LASK, 19. Jan.",
      description:
        "LASK-Fans in Madrid: Real Madrid gegen LASK, UEFA Champions League, Dienstag 19. Januar 2027, 21:00 Uhr Madrider Zeit, Estadio Santiago Bernabéu. Treffpunkt im O'Connell St, Calle de Espoz y Mina 7 an der Puerta del Sol, am 18. und 19. Januar — vor und nach dem Spiel. Live auf unseren Bildschirmen.",
      eyebrow:
        "UEFA Champions League · Dienstag 19. Januar 2027 · 21:00 · Santiago Bernabéu",
      h1: "Real Madrid – LASK: Treffpunkt für LASK-Fans an der Puerta del Sol",
      lead:
        "Real Madrid empfängt LASK am Dienstag, 19. Januar 2027, im Estadio Santiago Bernabéu, Spieltag 7 der Champions-League-Ligaphase, Anpfiff 21:00 Uhr Madrider Zeit. Das O'Connell St — Irish Pub in der Calle de Espoz y Mina 7, wenige Minuten von der Puerta del Sol — ist euer Treffpunkt, bevor ihr zum Stadion geht, und dieselbe Tür nach dem Abpfiff. LASK nennt Fanreisen nach Madrid für den 18. und 19. Januar; an beiden Tagen könnt ihr euch hier treffen. Wir öffnen um 18:00 Uhr und zeigen das Spiel live auf unseren Bildschirmen.",
      screeningName:
        "LASK-Fans Treffpunkt im O'Connell St für Real Madrid gegen LASK",
      sections: [
        {
          title: "Das Spiel",
          list: [
            "Real Madrid gegen LASK, UEFA Champions League, Ligaphase, Spieltag 7",
            "Dienstag, 19. Januar 2027, 21:00 Uhr Madrider Zeit (MEZ)",
            "Estadio Santiago Bernabéu, Madrid",
          ],
          note: "Datum, Anpfiff und Stadion laut UEFA, Real Madrid und LASK. Anstoßzeiten können sich ändern — prüft sie am Spieltag. Wir nennen auf dieser Seite keinen TV-Sender.",
        },
        {
          title: "Treffpunkt im O'Connell St",
          paras: [
            "Teilt einen Pin im Zentrum: Calle de Espoz y Mina 7, wenige Minuten zu Fuß von der Puerta del Sol. Trefft euch hier, bevor ihr zum Bernabéu geht, oder bleibt im Zentrum und schaut das Spiel live auf unseren Bildschirmen.",
            "LASK nennt Fanreisen nach Madrid für den 18. und 19. Januar. Montag bis Donnerstag öffnen wir um 18:00 Uhr und bleiben bis 03:00 Uhr offen — so auch am Montag, 18., und am Dienstag, 19. Januar.",
            "Nach dem Abpfiff zurück zur gleichen Tür.",
          ],
        },
      ],
      find: "So findet ihr uns",
      dir: "Route",
      more: "Mehr zum O'Connell St",
      links: [
        { href: web("/de"), label: "O'Connell St auf Deutsch" },
        { href: web("/whats-on"), label: "What's On (Englisch)" },
        { href: web("/location"), label: "Öffnungszeiten und Lage" },
        {
          href: web("/news/lask-fans-madrid-meeting-point-sol"),
          label: "LASK fans meeting point (English)",
        },
      ],
      other: {
        href: "/news/lask-fans-madrid-meeting-point-sol",
        label: "In English: LASK fans meeting point by Puerta del Sol",
        lang: "en",
      },
      alt: "Zapfhähne an der Theke des Irish Pubs O'Connell St an der Puerta del Sol",
    },
  },
} as const;
