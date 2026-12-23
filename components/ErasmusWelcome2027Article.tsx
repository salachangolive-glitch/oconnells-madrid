import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import {
  ERASMUS_WELCOME_JAN_2027,
  type Erasmus2027Locale,
} from "@/lib/articles/erasmus-january-2027-welcome-sol";
import { absoluteUrl } from "@/lib/seo";
import { SITE_NAME } from "@/lib/venue";

function buildJsonLd(locale: Erasmus2027Locale) {
  const d = ERASMUS_WELCOME_JAN_2027;
  const c = d.copy[locale];
  const url = absoluteUrl(d.paths[locale]);
  const org = {
    "@type": "Organization",
    name: SITE_NAME,
    url: "https://oconnellsmadrid.es/",
  };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.h1,
    description: c.description,
    inLanguage: locale,
    url,
    datePublished: d.published,
    author: org,
    publisher: org,
  };
}

export function ErasmusWelcome2027Article({
  locale,
}: {
  locale: Erasmus2027Locale;
}) {
  const d = ERASMUS_WELCOME_JAN_2027;
  const c = d.copy[locale];

  return (
    <PageShell locale={locale} altLangHref={c.otherLang.href}>
      <JsonLd data={buildJsonLd(locale)} />

      <PageHero eyebrow={c.eyebrow} title={c.h1} lead={c.lead} />

      <section
        className="mb-8 rounded-lg border border-gold/40 bg-pub-burgundy-deep/80 p-4 sm:p-5"
        aria-label={c.mapsCta}
      >
        <p className="text-base font-semibold text-cream">{c.addressLabel}</p>
        <p className="mt-1 text-sm text-cream-muted">{c.solLine}</p>
        <p className="mt-2 text-xs font-semibold tracking-wider text-gold uppercase">
          {c.hoursLabel}
        </p>
        <ul className="mt-1 space-y-0.5 text-sm text-cream-muted">
          {c.hoursLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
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
