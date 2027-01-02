import Link from "next/link";
import { DateBound } from "@/components/DateBound";
import { JsonLd } from "@/components/JsonLd";
import { LangAttr } from "@/components/LangAttr";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import {
  ATLETICO_FENERBAHCE_2027,
  type AtletiFenerLocale,
} from "@/lib/articles/atletico-fenerbahce-27-jan-2027-sol";
import { absoluteUrl } from "@/lib/seo";
import { ADDRESS, SITE_NAME } from "@/lib/venue";

function buildJsonLd(locale: AtletiFenerLocale) {
  const d = ATLETICO_FENERBAHCE_2027;
  const c = d.copy[locale];
  const url = absoluteUrl(d.paths[locale]);
  const org = {
    "@type": "Organization",
    name: SITE_NAME,
    url: "https://oconnellsmadrid.es/",
  };
  const pub = {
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
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: c.h1,
        description: c.description,
        inLanguage: locale,
        url,
        datePublished: d.published,
        author: org,
        publisher: org,
      },
      {
        "@type": "Event",
        name: c.screeningName,
        startDate: d.startDate,
        eventStatus: "https://schema.org/EventScheduled",
        location: pub,
        organizer: org,
        about: {
          "@type": "SportsEvent",
          name: d.sportsEventName,
          startDate: d.startDate,
          location: {
            "@type": "StadiumOrArena",
            name: d.venue,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Madrid",
              addressCountry: "ES",
            },
          },
          homeTeam: { "@type": "SportsTeam", name: d.homeTeam },
          awayTeam: { "@type": "SportsTeam", name: d.awayTeam },
          organizer: org,
        },
      },
    ],
  };
}

export function AtleticoFenerbahceArticle({
  locale,
}: {
  locale: AtletiFenerLocale;
}) {
  const d = ATLETICO_FENERBAHCE_2027;
  const c = d.copy[locale];

  return (
    <PageShell locale="en" altLangHref={c.otherLang.href}>
      <LangAttr lang={locale} />
      <JsonLd data={buildJsonLd(locale)} />

      <div data-date-bound-wrap="">
        <DateBound throughYmd={d.throughYmd}>
          <div className="mb-6 rounded-lg border border-gold/50 bg-pub-burgundy-deep/90 p-4 sm:mb-8 sm:p-5">
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              {c.upcomingBadge}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-cream sm:text-base">
              {c.upcomingText}
            </p>
          </div>
        </DateBound>
      </div>

      <PageHero eyebrow={c.eyebrow} title={c.h1} lead={c.lead} />

      <section
        className="mb-8 rounded-lg border border-gold/40 bg-pub-burgundy-deep/80 p-4 sm:p-5"
        aria-label={c.mapsCta}
      >
        <p className="text-base font-semibold text-cream">{c.addressLabel}</p>
        <p className="mt-1 text-sm text-cream-muted">{c.solLine}</p>
        <p className="mt-1 text-sm text-cream-muted">{c.hoursLine}</p>
        <p className="mt-4">
          <a
            href={d.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="inline-block rounded bg-gold px-4 py-2 text-sm font-semibold text-pub-dark no-underline hover:opacity-90"
          >
            {c.mapsCta}
          </a>
        </p>
      </section>

      {c.sections.map((sec) => (
        <Section key={sec.title} title={sec.title}>
          {sec.paras?.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {sec.list ? (
            <ul className="list-disc space-y-1.5 pl-5">
              {sec.list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          ) : null}
        </Section>
      ))}

      <Section title={c.linksTitle}>
        <ul className="space-y-1.5">
          {c.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-gold underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
