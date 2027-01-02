import Link from "next/link";
import {
  GETAFE_INTER_ESCALDES,
  type EscaldesLocale,
} from "@/lib/articles/getafe-inter-escaldes-dec10";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { LangAttr } from "@/components/LangAttr";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { ADDRESS, SITE_NAME } from "@/lib/venue";
import { absoluteUrl } from "@/lib/seo";

function jsonLd(
  d: typeof GETAFE_INTER_ESCALDES,
  locale: EscaldesLocale,
) {
  const url = absoluteUrl(d.paths[locale]);
  const c = d.copy[locale];
  const org = { "@type": "Organization", name: SITE_NAME, url: "https://oconnellsmadrid.es/" };
  const pub = {
    "@type": "BarOrPub",
    name: SITE_NAME,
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
          homeTeam: { "@type": "SportsTeam", name: d.homeTeam },
          awayTeam: { "@type": "SportsTeam", name: d.awayTeam },
          organizer: org,
        },
      },
    ],
  };
}

export function GetafeInterEscaldesArticle({ locale }: { locale: EscaldesLocale }) {
  const d = GETAFE_INTER_ESCALDES;
  const path = d.paths[locale];
  const c = d.copy[locale];
  const fold = d.meetingFold[locale];

  return (
    <PageShell locale="es" altLangHref={c.other.href}>
      <LangAttr lang={locale === "ca" ? "ca" : "es"} />
      <JsonLd data={jsonLd(d, locale)} />
      <section
        className="mb-6 rounded-lg border border-gold/40 bg-pub-burgundy-deep/90 p-4 sm:mb-8 sm:p-5"
        aria-label={fold.mapsLabel}
      >
        <p className="text-base font-semibold text-cream">{fold.address}</p>
        <p className="mt-1 text-sm text-cream-muted">{fold.solProximity}</p>
        <p className="mt-2 text-sm text-cream-muted">{fold.fcfs}</p>
        <p className="mt-2 text-sm text-cream-muted">
          <a href={d.phoneTel} data-event="phone_click" className="text-gold underline">
            {d.phoneDisplay}
          </a>
        </p>
        <p className="mt-4">
          <a
            href={fold.mapsUrl ?? d.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            data-oc-directions="button"
            className="inline-flex items-center rounded-md bg-pub-green px-5 py-2.5 text-sm font-semibold text-cream hover:bg-pub-green-light"
          >
            {fold.mapsLabel}
          </a>
        </p>
      </section>
      <PageHero eyebrow={c.eyebrow} title={c.h1} lead={c.lead} />
      <p className="mb-8 text-sm text-cream-muted">
        <a
          href={c.other.href}
          hrefLang={c.other.lang}
          lang={c.other.lang}
          className="text-gold underline"
        >
          {c.other.label}
        </a>
      </p>
      <InteriorPhoto
        src="/images/interior/bar-taps.webp"
        alt={c.alt}
        position="object-[center_40%]"
      />
      {c.sections.map((s) => (
        <Section key={s.title} title={s.title}>
          {"paras" in s && s.paras
            ? s.paras.map((p) => <p key={p}>{p}</p>)
            : null}
          {"list" in s && s.list ? (
            <ul className="list-disc space-y-1 pl-5">
              {s.list.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          ) : null}
          {"note" in s && s.note ? (
            <p className="text-sm text-cream-muted">
              {s.note}{" "}
              <a
                href={d.sources.uefa}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                UEFA
              </a>
              {" · "}
              <a
                href={d.sources.getafe}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                Getafe CF
              </a>
            </p>
          ) : null}
        </Section>
      ))}
      <Section title={c.more}>
        <ul className="list-disc space-y-1 pl-5">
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