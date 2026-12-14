import {
  sat28Nov14NoticeActive,
  sat28Nov14SchemaSpec,
} from "@/lib/hours-exceptions";
import {
  ADDRESS,
  FACTS,
  GBP_GEO,
  GBP_MAPS_CID_URL,
  getSiteUrl,
  HOURS,
  MAPS_URL,
  PHONE_DISPLAY,
  PUBLIC_EMAIL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_TAGLINE_ES,
} from "./venue";

type SchemaLocale = "en" | "es" | "de";

/** Per-language description. DE pages keep the EN text (no DE copy approved). */
function description(locale: SchemaLocale): string {
  if (locale === "es") {
    return `${SITE_NAME} — ${SITE_TAGLINE_ES}, en Calle de Espoz y Mina 7, a un paso de Puerta del Sol. Fachada roja con letras doradas. Fútbol europeo en pantalla: ${FACTS.football.join(", ")}; también baloncesto, rugby, F1 y tenis cuando se emiten. Abre por la tarde y la noche.`;
  }
  return `${SITE_NAME} — ${SITE_TAGLINE}, at Calle de Espoz y Mina 7, a short walk from Puerta del Sol. Red facade with gold lettering. European football on the screens: ${FACTS.football.join(", ")}; also ${FACTS.otherSports.join(" / ")} when shown. Open afternoons and evenings.`;
}

/**
 * Site-wide BarOrPub entity. Rendered once per page by PageShell with the
 * page locale. `telephone` = GBP listing only (schema/GBP; not shown in public UI).
 * `geo` = O'Connell St GBP pin. servesCuisine removed ("Irish pub" is not a cuisine).
 */
export function barOrPubJsonLd(locale: SchemaLocale = "en") {
  const site = getSiteUrl();
  const openingHoursSpecification = [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: HOURS.monThu.open,
      closes: HOURS.monThu.close,
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: HOURS.fri.open,
      closes: HOURS.fri.close,
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: HOURS.sat.open,
      closes: HOURS.sat.close,
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: HOURS.sun.open,
      closes: HOURS.sun.close,
    },
    ...(sat28Nov14NoticeActive() ? [sat28Nov14SchemaSpec()] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": ["BarOrPub", "LocalBusiness"],
    "@id": `${site}/#pub`,
    name: SITE_NAME,
    alternateName: ["O'Connell St Madrid", `${SITE_NAME} Madrid`],
    description: description(locale),
    url: site,
    telephone: PHONE_DISPLAY,
    email: PUBLIC_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GBP_GEO.latitude,
      longitude: GBP_GEO.longitude,
    },
    hasMap: MAPS_URL,
    sameAs: [GBP_MAPS_CID_URL],
    hasMenu: `${site}${locale === "es" ? "/es/menu" : "/menu"}`,
    image: `${site}/images/oconnell-fachada.jpg`,
    openingHoursSpecification,
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Sports screens",
        value: true,
      },
    ],
  };
}

/**
 * Plain guide Article (no Event node): practical guide pages that must not claim an event
 * at the pub (e.g. New Year's Eve logistics near Sol).
 */
export function guideArticleJsonLd(opts: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  inLanguage: string;
}): Record<string, unknown> {
  const site = getSiteUrl();
  const url = `${site}${opts.path}`;
  const org = { "@type": "Organization", name: SITE_NAME, url: `${site}/` };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    inLanguage: opts.inLanguage,
    url,
    mainEntityOfPage: url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    image: [`${site}/og.jpg`],
    author: org,
    publisher: org,
  };
}

/** NewsArticle + stadium SportsEvent. No pub screening Event. */
export function visitingFansNewsJsonLd(opts: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  sportsEventName: string;
  startDate: string;
  sport: string;
  homeTeam: string;
  awayTeam: string;
  venue: string;
  venueStreet?: string;
  inLanguage?: string;
}): Record<string, unknown> {
  const site = getSiteUrl();
  const url = `${site}${opts.path}`;
  const org = { "@type": "Organization", name: SITE_NAME, url: `${site}/` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: opts.headline,
        description: opts.description,
        inLanguage: opts.inLanguage ?? "en",
        url,
        mainEntityOfPage: url,
        datePublished: opts.datePublished,
        dateModified: opts.datePublished,
        image: [`${site}/og.jpg`],
        author: org,
        publisher: org,
        about: { "@id": `${url}#match` },
      },
      {
        "@type": "SportsEvent",
        "@id": `${url}#match`,
        name: opts.sportsEventName,
        startDate: opts.startDate,
        sport: opts.sport,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        homeTeam: { "@type": "SportsTeam", name: opts.homeTeam },
        awayTeam: { "@type": "SportsTeam", name: opts.awayTeam },
        location: {
          "@type": "StadiumOrArena",
          name: opts.venue,
          address: {
            "@type": "PostalAddress",
            ...(opts.venueStreet ? { streetAddress: opts.venueStreet } : {}),
            addressLocality: "Madrid",
            addressCountry: "ES",
          },
        },
        organizer: org,
      },
    ],
  };
}

/**
 * Home EN/ES: FAQPage for brand queries such as «o'connell st madrid».
 * Complements visible FAQ copy; does not change title or H1.
 */
export function homeBrandFaqJsonLd(locale: "en" | "es") {
  const site = getSiteUrl();
  const path = locale === "es" ? "/es" : "/";
  const en = [
    {
      q: "Where is O'Connell St Madrid?",
      a: `${SITE_NAME} Madrid is the Irish pub and sports bar at ${ADDRESS.full}, a short walk from Puerta del Sol. Google Maps lists this door as O'Connell St on Espoz y Mina 7 — use the pin on our location page for directions.`,
    },
    {
      q: "Is O'Connell St Madrid the same as O'Connell's on Espoz y Mina?",
      a: `Yes. Searches for O'Connell St Madrid or O'Connell's Espoz y Mina 7 refer to this pub at ${ADDRESS.street}: red facade, gold O'CONNELL ST. lettering, live sport on the screens when confirmed on What's On.`,
    },
  ];
  const es = [
    {
      q: "¿Dónde está O'Connell St Madrid?",
      a: `${SITE_NAME} Madrid es el pub irlandés y bar deportivo en ${ADDRESS.full}, a un paso de Puerta del Sol. En Google Maps esta puerta aparece como O'Connell St en Espoz y Mina 7 — usa el pin de nuestra página de ubicación para llegar.`,
    },
    {
      q: "¿O'Connell St Madrid es el mismo local que O'Connell's en Espoz y Mina?",
      a: `Sí. Las búsquedas de O'Connell St Madrid u O'Connell's en Espoz y Mina 7 apuntan a este pub en ${ADDRESS.street}: fachada roja, rótulo dorado O'CONNELL ST., deporte en directo en pantallas cuando está confirmado en la Agenda.`,
    },
  ];
  const items = locale === "es" ? es : en;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site}${path}#brand-faq`,
    url: `${site}${path}`,
    inLanguage: locale === "es" ? "es-ES" : "en",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/**
 * /about and /es/about: AboutPage node with its own @id, pointing at the
 * site-wide O'Connell St entity (`/#pub`). Facts only (lib/venue.ts).
 */
export function aboutPageJsonLd(locale: "en" | "es" = "en") {
  const site = getSiteUrl();
  const path = locale === "es" ? "/es/about" : "/about";
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${site}${path}#webpage`,
    url: `${site}${path}`,
    name: locale === "es" ? `Sobre ${SITE_NAME} Madrid` : `About ${SITE_NAME} Madrid`,
    inLanguage: locale === "es" ? "es-ES" : "en",
    isPartOf: { "@type": "WebSite", "@id": `${site}/#website`, url: site, name: `${SITE_NAME} Madrid` },
    about: { "@id": `${site}/#pub` },
    mainEntity: { "@id": `${site}/#pub` },
    primaryImageOfPage: `${site}/images/oconnell-fachada.jpg`,
  };
}

/**
 * SEO semanal 9 dic 2026: page-level WebPage node for the sports hubs, with its own
 * @id, pointing at the site-wide O'Connell St entity (`/#pub`). Does not alter the
 * BarOrPub node. Facts only; no prices, channels, bookings or phone in the text.
 */
export function hubWebPageJsonLd(opts: {
  path: string;
  name: string;
  description: string;
  locale: "en" | "es";
}) {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site}${opts.path}#webpage`,
    url: `${site}${opts.path}`,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.locale === "es" ? "es-ES" : "en",
    isPartOf: { "@type": "WebSite", "@id": `${site}/#website`, url: site, name: `${SITE_NAME} Madrid` },
    about: { "@id": `${site}/#pub` },
  };
}
