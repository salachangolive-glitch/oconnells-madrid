import {
  sat28Nov14NoticeActive,
  sat28Nov14SchemaSpec,
} from "@/lib/hours-exceptions";
import {
  ADDRESS,
  FACTS,
  GBP_CID,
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

/** Search variants of the pub name. Shared by BarOrPub, WebSite and Organization. */
export const BRAND_ALTERNATE_NAMES = [
  "O'Connell St Madrid",
  "O'Connell's Madrid",
  "O'Connells Madrid",
  "OConnell St Madrid",
  "O Connell St Madrid",
  "O'Connell Street Madrid",
  "O'Connell's",
] as const;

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
    alternateName: [...BRAND_ALTERNATE_NAMES],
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
 * Home (/ and /es) only: add the served city and the www CID Maps URL to the
 * existing site-wide venue entity, without adding a second BarOrPub node.
 */
export function homeVenueJsonLd(locale: SchemaLocale = "en") {
  const venue = barOrPubJsonLd(locale);
  return {
    ...venue,
    areaServed: [
      { "@type": "City", name: "Madrid" },
      { "@type": "Place", name: "Puerta del Sol, Madrid" },
    ],
    sameAs: [HOME_MAPS_CID_URL],
  };
}

const HOME_MAPS_CID_URL = `https://www.google.com/maps?cid=${GBP_CID}`;

/**
 * Home (/ and /es) only: WebSite + Organization. BarOrPub stays in PageShell
 * (same @id /#pub); this graph does not repeat it.
 */
export function homeBrandJsonLd(): Record<string, unknown> {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        url: `${site}/`,
        name: `${SITE_NAME} Madrid`,
        alternateName: [...BRAND_ALTERNATE_NAMES],
        publisher: { "@id": `${site}/#pub` },
      },
      {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: SITE_NAME,
        alternateName: [...BRAND_ALTERNATE_NAMES],
        url: `${site}/`,
        sameAs: [HOME_MAPS_CID_URL],
      },
    ],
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
