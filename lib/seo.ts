import { SEO_SHORT } from "@/lib/seo-short";
import type { Metadata } from "next";
import { isEventPast, pastEventMetaTitle, type EventPastLocale } from "./event-past";
import { isPlayedMatchPage, MATCH_PAGE_LAST_KICKOFF } from "./match-pages";
import {
  getSiteUrl,
  HREFLANG_GROUPS,
  HREFLANG_PAIRS,
  shouldNoindex,
  SITE_NAME,
} from "./venue";

type BuildMetaOpts = {
  title: string;
  description: string;
  path: string;
  locale?: "en" | "es" | "de" | "tr" | "it" | "fr";
  /** When set, rel=canonical points here (self path if omitted). Used to consolidate overlapping hubs without 404. */
  canonicalPath?: string;
  /** When true, page stays reachable (200) but is omitted from index (e.g. pending channel). */
  noindex?: boolean;
  /** Open Graph / Twitter image path. Defaults to `/og.jpg` for every other page. */
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
};

/** Locale index paths served with a trailing slash (matches sitemap hreflang). */
const TRAILING_SLASH_PATHS = new Set(["/", "/es", "/de"]);

export function absoluteUrl(path: string): string {
  const base = getSiteUrl().replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${base}/`;
  if (normalized === "/es" || normalized === "/de") return `${base}${normalized}/`;
  return `${base}${normalized}`;
}

/** Resolve en path key for a given page path (en, /es/…, or /de/…). */
function resolveEnKey(path: string): string | undefined {
  if (path.startsWith("/es")) {
    return Object.entries(HREFLANG_PAIRS).find(([, es]) => es === path)?.[0];
  }
  if (path === "/de" || path.startsWith("/de/")) {
    const group = Object.entries(HREFLANG_GROUPS).find(
      ([, g]) => g.de === path,
    );
    return group?.[0];
  }
  const groupByPath = Object.entries(HREFLANG_GROUPS).find(([, g]) =>
    [g.en, g.es, g.de, g.ca, g.nl, g.no, g.lt, g.tr, g.it, g.fr].filter(Boolean).includes(path),
  );
  if (groupByPath) return groupByPath[0];
  return path;
}

function buildLanguages(path: string): Record<string, string> | undefined {
  const enKey = resolveEnKey(path);
  if (!enKey) return undefined;

  const group = HREFLANG_GROUPS[enKey];
  if (group) {
    const languages: Record<string, string> = {
      en: absoluteUrl(group.en),
      "x-default": absoluteUrl(group.en),
    };
    if (group.es) languages.es = absoluteUrl(group.es);
    if (group.de) languages.de = absoluteUrl(group.de);
    if (group.nl) languages.nl = absoluteUrl(group.nl);
    if (group.no) languages.no = absoluteUrl(group.no);
    if (group.lt) languages.lt = absoluteUrl(group.lt);
    if (group.ca) languages.ca = absoluteUrl(group.ca);
    if (group.tr) languages.tr = absoluteUrl(group.tr);
    if (group.it) languages.it = absoluteUrl(group.it);
    if (group.fr) languages.fr = absoluteUrl(group.fr);
    return languages;
  }

  const esPath = HREFLANG_PAIRS[enKey];
  if (!esPath) return undefined;
  return {
    en: absoluteUrl(enKey),
    es: absoluteUrl(esPath),
    "x-default": absoluteUrl(enKey),
  };
}

export function buildMetadata({
  title,
  description,
  path,
  locale = "en",
  canonicalPath,
  noindex,
  ogImage,
  ogImageWidth,
  ogImageHeight,
}: BuildMetaOpts): Metadata {
  const canonical = absoluteUrl(canonicalPath ?? path);
  const o = SEO_SHORT[path];
  if (o?.description) description = o.description;
  const localeForPast: EventPastLocale =
    path.startsWith("/es") || path === "/es" ? "es" : "en";
  const kickoff = MATCH_PAGE_LAST_KICKOFF[path];
  let base = o?.title ?? title;
  if (kickoff && isEventPast(kickoff)) {
    base = pastEventMetaTitle(base, localeForPast);
  }
  const long = `${base} | ${SITE_NAME} Madrid`;
  const fullTitle = base.includes(SITE_NAME)
    ? base
    : long.length <= 60
      ? long
      : `${base} | ${SITE_NAME}`;
  const preview = shouldNoindex();
  // Owner order 23 Nov 2026: played match pages go noindex, follow at build time.
  const played = isPlayedMatchPage(path);
  if (played) noindex = true;
  const languages = buildLanguages(path);

  const ogLocale =
    locale === "es"
      ? "es_ES"
      : locale === "de"
        ? "de_DE"
        : locale === "tr"
          ? "tr_TR"
          : locale === "it"
            ? "it_IT"
            : locale === "fr"
              ? "fr_FR"
              : "en_GB";

  const ogImageUrl = ogImage ?? "/og.jpg";
  const ogW = ogImage ? (ogImageWidth ?? 1600) : 1200;
  const ogH = ogImage ? (ogImageHeight ?? 900) : 630;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical,
      ...(languages ? { languages } : undefined),
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: `${SITE_NAME} Madrid`,
      locale: ogLocale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: ogW,
          height: ogH,
          alt: "O'Connell St Irish Pub Madrid",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    ...(played
      ? { other: { "oc-match-played": MATCH_PAGE_LAST_KICKOFF[path] } }
      : undefined),
    robots: preview
      ? { index: false, follow: false }
      : noindex
        ? { index: false, follow: true }
        : { index: true, follow: true },
  };
}
