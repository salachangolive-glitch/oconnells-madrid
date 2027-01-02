import Link from "next/link";
import { FourBarsNearSol } from "@/components/FourBarsNearSol";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { Saturday28NovOpeningNotice } from "@/components/Saturday28NovOpeningNotice";
import { DirectionsButton, HowToGetHere } from "@/components/HowToGetHere";
import { PageShell } from "@/components/PageShell";
import { PastEventNotice } from "@/components/PastEventNotice";
import { EventPastHero } from "@/components/EventPastHero";
import { Section } from "@/components/Prose";
import { displayHeadlines, resolveEventPast } from "@/lib/event-past";
import { absoluteUrl } from "@/lib/seo";
import { ADDRESS, MAPS_URL, SITE_NAME } from "@/lib/venue";
import { DateBound } from "@/components/DateBound";
import { NflBearsPackersVideoFlyer } from "@/components/NflBearsPackersVideoFlyer";

/**
 * Generic EN/ES match article (DG 2 Nov 2026): NewsArticle + Event (screening
 * at O'Connell St) + SportsEvent JSON-LD.
 * Copy lives in the per-match data module; facts only from verified sources.
 */
export type MatchLocale = "en" | "es";

export type MatchCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  sections: { title: string; paras?: string[]; list?: string[]; note?: string; extra?: { lang: string; text: string } }[];
  links: { href: string; label: string }[];
  homeLink?: { before: string; href: string; label: string; after: string };
  more: string;
  /** Optional follow-on fixtures after a past (or soon-past) match article. */
  whatsOnNext?: {
    title: string;
    paras: string[];
    links: { href: string; label: string }[];
  };
  find: string;
  dir: string;
  other: { href: string; label: string; lang: string };
  alt: string;
  screeningName: string;
};

/** Address + Maps + FCFS above the fold on match guides (owner PSV 23 Nov 2026). */
export type MatchMeetingFold = {
  address: string;
  mapsLabel: string;
  fcfs: string;
  solProximity: string;
  /** Optional line for visiting fans (e.g. NL on EN PSV guide). */
  extraLang?: { lang: string; text: string };
  /** Overrides the place_id Maps link, e.g. the GBP CID link. */
  mapsUrl?: string;
};

export type MatchArticleData = {
  paths: Record<MatchLocale, string>;
  published: string;
  startDate: string;
  sport: string;
  sportsEventName: string;
  homeTeam: string;
  awayTeam: string;
  venue: string;
  /** Stadium town for SportsEvent JSON-LD (default "Madrid"). */
  venueLocality?: string;
  /** Owner 6 Nov: NFL weekend notes lead with all four sibling bars. */
  fourBars?: boolean;
  /** Past screening: keep the page, drop Event JSON-LD, show archive notice. */
  pastEvent?: boolean;
  /** Non-sport city event: describe it without sports teams. */
  culturalEvent?: boolean;
  /** Owner photo override (path under public/). */
  interiorSrc?: string;
  interiorPosition?: string;
  /** Renders immediately under the hero (before hero image) for mobile fold. */
  meetingFold?: Record<MatchLocale, MatchMeetingFold>;
  /** Owner 25 Nov 2026 — Sat 28 opens 14:00 notice on rugby Finals Weekend guides. */
  showSat28NovNotice?: boolean;
  copy: Record<MatchLocale, MatchCopy>;
  /** Upcoming-game notice above the hero, auto-hidden after throughYmd (Madrid). Page stays published. */
  /** Owner 23 Dec 2026 21:38: show the official Bears vs Packers videoflyer under the hero. */
  videoFlyer?: boolean;
  /** Still flyer under the hero (same slot as videoFlyer). Do not crop flyer text. */
  heroImage?: { src: string; width: number; height: number };
  upcomingNotice?: { throughYmd: string } & Record<MatchLocale, { badge: string; text: string }>;
};

const PUB = {
  "@type": "BarOrPub",
  "@id": "https://oconnellsmadrid.es/#pub",
  name: SITE_NAME,
  url: "https://oconnellsmadrid.es/",
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    postalCode: ADDRESS.postalCode,
    addressLocality: ADDRESS.city,
    addressCountry: ADDRESS.country,
  },
};

function jsonLd(d: MatchArticleData, l: MatchLocale, pastEvent: boolean) {
  const url = absoluteUrl(d.paths[l]);
  const c = d.copy[l];
  const org = { "@type": "Organization", name: SITE_NAME, url: "https://oconnellsmadrid.es/" };
  const article: Record<string, unknown> = {
    "@type": "NewsArticle",
    headline: c.h1,
    description: c.description,
    inLanguage: l,
    url,
    mainEntityOfPage: url,
    datePublished: d.published,
    dateModified: d.published,
    image: [absoluteUrl(d.heroImage?.src ?? "/og.jpg")],
    author: org,
    publisher: org,
  };
  if (pastEvent) {
    return { "@context": "https://schema.org", "@graph": [article] };
  }
  if (d.culturalEvent) {
    article.about = { "@type": "Thing", name: d.sportsEventName };
    return { "@context": "https://schema.org", "@graph": [article] };
  }
  article.about = { "@id": `${url}#screening` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      article,
      {
        "@type": "Event",
        "@id": `${url}#screening`,
        name: c.screeningName,
        description: c.description,
        inLanguage: l,
        url,
        startDate: d.startDate,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: PUB,
        organizer: org,
        about: {
          "@type": "SportsEvent",
          name: d.sportsEventName,
          startDate: d.startDate,
          sport: d.sport,
          homeTeam: { "@type": "SportsTeam", name: d.homeTeam },
          awayTeam: { "@type": "SportsTeam", name: d.awayTeam },
          location: {
            "@type": "StadiumOrArena",
            name: d.venue,
            address: { "@type": "PostalAddress", addressLocality: d.venueLocality ?? "Madrid", addressCountry: "ES" },
          },
          organizer: org,
        },
      },
    ],
  };
}

function MatchMeetingFoldBlock({
  fold,
  mapsUrl,
}: {
  fold: MatchMeetingFold;
  mapsUrl: string;
}) {
  return (
    <section
      className="mb-6 rounded-lg border border-gold/40 bg-pub-burgundy-deep/90 p-4 sm:mb-8 sm:p-5"
      aria-label={fold.mapsLabel}
    >
      <p className="text-base font-semibold text-cream">{fold.address}</p>
      <p className="mt-1 text-sm text-cream-muted">{fold.solProximity}</p>
      <p className="mt-2 text-sm text-cream-muted">{fold.fcfs}</p>
      {fold.extraLang ? (
        <p className="mt-1 text-sm text-cream-muted" lang={fold.extraLang.lang}>
          {fold.extraLang.text}
        </p>
      ) : null}
      <p className="mt-4">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-event="directions"
          className="inline-block rounded border border-gold bg-gold/10 px-4 py-2 text-sm font-semibold text-gold hover:bg-gold/20"
        >
          {fold.mapsLabel}
        </a>
      </p>
    </section>
  );
}

export function MatchNewsArticle({ data, locale }: { data: MatchArticleData; locale: MatchLocale }) {
  const c = data.copy[locale];
  const fold = data.meetingFold?.[locale];
  const pastEvent = resolveEventPast(data.startDate, data.pastEvent);
  const headlines = displayHeadlines(
    { eyebrow: c.eyebrow, title: c.title, description: c.description, h1: c.h1, lead: c.lead },
    locale,
    data.startDate,
    data.pastEvent,
  );
  const showEventClock = Boolean(data.startDate);
  return (
    <PageShell locale={locale} altLangHref={c.other.href}>
      <JsonLd data={jsonLd(data, locale, pastEvent)} />
      {data.upcomingNotice ? (
        <div data-date-bound-wrap="">
          <DateBound throughYmd={data.upcomingNotice.throughYmd}>
            <div className="mb-6 rounded-lg border border-gold/50 bg-pub-burgundy-deep/90 p-4 sm:mb-8 sm:p-5" data-upcoming-notice="">
              <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                {data.upcomingNotice[locale].badge}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-cream sm:text-base">
                {data.upcomingNotice[locale].text}
              </p>
            </div>
          </DateBound>
        </div>
      ) : null}
      <div
        {...(showEventClock
          ? {
              "data-oc-event-start": data.startDate,
              "data-oc-event-past": pastEvent ? "1" : "0",
            }
          : {})}
      >
        {showEventClock ? (
          <div data-oc-past-notice="" {...(!pastEvent ? { hidden: true } : {})}>
            <PastEventNotice locale={locale} />
          </div>
        ) : pastEvent ? (
          <PastEventNotice locale={locale} />
        ) : null}
        {showEventClock ? (
          <EventPastHero live={headlines.live} past={headlines.past} isPast={pastEvent} />
        ) : (
          <header className="mb-8 max-w-3xl">
            {c.eyebrow ? (
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">{c.eyebrow}</p>
            ) : null}
            <h1 className="font-serif text-2xl font-bold leading-snug text-cream sm:text-3xl lg:text-4xl">{c.h1}</h1>
            {c.lead ? (
              <p className="mt-3 text-sm leading-relaxed text-cream-muted sm:mt-4 sm:text-base lg:text-lg">{c.lead}</p>
            ) : null}
          </header>
        )}
      {data.videoFlyer ? (
        <div className="mx-auto mb-8 w-full max-w-2xl" data-article-videoflyer="">
          <NflBearsPackersVideoFlyer locale={locale} />
        </div>
      ) : null}
      {data.heroImage ? (
        <figure className="mx-auto mb-8 w-full max-w-2xl" data-article-hero-image="">
          <img
            src={data.heroImage.src}
            width={data.heroImage.width}
            height={data.heroImage.height}
            decoding="async"
            alt={c.alt}
            className="h-auto w-full rounded object-contain"
          />
        </figure>
      ) : null}
      {data.showSat28NovNotice ? (
        <Saturday28NovOpeningNotice locale={locale} />
      ) : null}
      {fold ? <MatchMeetingFoldBlock fold={fold} mapsUrl={fold.mapsUrl ?? MAPS_URL} /> : null}
      <InteriorPhoto
        src={data.interiorSrc ?? "/images/interior/bar-taps.webp"}
        alt={c.alt}
        position={data.interiorPosition ?? "object-[center_40%]"}
      />
      <p className="mb-8 text-sm text-cream-muted">
        <a href={c.other.href} hrefLang={c.other.lang} lang={c.other.lang} className="text-gold underline">
          {c.other.label}
        </a>
      </p>
      <p className="mb-8">
        <DirectionsButton locale={locale} />
      </p>
      {data.fourBars ? <FourBarsNearSol locale={locale} /> : null}
      {c.sections.map((s) => (
        <Section key={s.title} title={s.title}>
          {s.paras?.map((p) => <p key={p}>{p}</p>)}
          {s.list ? (
            <ul className="list-disc space-y-1 pl-5">
              {s.list.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : null}
          {s.extra ? <p lang={s.extra.lang}>{s.extra.text}</p> : null}
          {s.note ? <p className="text-sm text-cream-muted">{s.note}</p> : null}
        </Section>
      ))}
      {c.whatsOnNext ? (
        <Section title={c.whatsOnNext.title}>
          {c.whatsOnNext.paras.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="space-y-1">
            {c.whatsOnNext.links.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="text-cream underline">
                  {x.label} →
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      <Section title={c.find}>
        <p>
          {ADDRESS.full} ·{" "}
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" data-event="directions" className="text-cream underline">
            {c.dir}
          </a>
        </p>
      </Section>
      <HowToGetHere locale={locale} />
      <Section title={c.more}>
        {c.homeLink ? (
          <p>
            {c.homeLink.before}{" "}
            <Link href={c.homeLink.href} className="text-cream underline">
              {c.homeLink.label}
            </Link>
            {c.homeLink.after}
          </p>
        ) : null}
        <ul className="space-y-1">
          {c.links.map((x) => (
            <li key={x.href}>
              <Link href={x.href} className="text-cream underline">
                {x.label} →
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      </div>
    </PageShell>
  );
}
