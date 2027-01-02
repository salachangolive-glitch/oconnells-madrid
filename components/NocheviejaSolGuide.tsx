import Link from "next/link";
import { DirectionsButton } from "@/components/HowToGetHere";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { NOCHEVIEJA_SOL_2026 } from "@/lib/articles/nochevieja-sol-guia-2026";
import { guideArticleJsonLd } from "@/lib/jsonld";
import { MAPS_URL } from "@/lib/venue";
import { DateBound } from "@/components/DateBound";
import { NOCHEVIEJA_POSTER, NOCHEVIEJA_POSTER_ALT } from "@/components/HomeNocheviejaDec31Block";

/**
 * New Year's Eve 2026 near Sol — practical logistics guide, ES primary + EN twin.
 * No night hours, prices, promos, menu or 2026 closure claims (see lib/articles/nochevieja-sol-guia-2026.ts).
 */
export function NocheviejaSolGuide({ locale }: { locale: "es" | "en" }) {
  const { paths, published, urls, copy } = NOCHEVIEJA_SOL_2026;
  const c = copy[locale];
  return (
    <PageShell locale={locale} altLangHref={c.other.href}>
      <JsonLd
        data={guideArticleJsonLd({
          path: paths[locale],
          headline: c.h1,
          description: c.description,
          datePublished: published,
          inLanguage: locale,
        })}
      />
      <PageHero eyebrow={c.eyebrow} title={c.h1} lead={c.lead} />
      <div data-date-bound-wrap="">
        <DateBound throughYmd="2026-12-31">
          <figure className="mb-8 max-w-3xl">
            <img
              src={NOCHEVIEJA_POSTER}
              width={1600}
              height={900}
              decoding="async"
              alt={NOCHEVIEJA_POSTER_ALT[locale]}
              className="block h-auto w-full rounded-lg border border-gold/30 object-contain"
              style={{ aspectRatio: "16 / 9" }}
            />
          </figure>
        </DateBound>
      </div>
      <p className="mb-8">
        <DirectionsButton locale={locale} />
      </p>
      <Section title={c.check.title}>
        {c.check.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>
          <a href={urls.ayuntamiento} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            {c.check.linkAyto}
          </a>
          {" · "}
          <a href={urls.crtm} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            {locale === "es" ? "Información del CRTM" : "CRTM transport information (Spanish)"}
          </a>
          {" · "}
          <a href={urls.metro} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            {c.check.linkMetro}
          </a>
        </p>
      </Section>
      <Section title={c.before.title}>
        <ul className="list-disc space-y-1 pl-5">
          {c.before.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Section>
      <Section title={c.after.title}>
        <ul className="list-disc space-y-1 pl-5">
          {c.after.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Section>
      <Section title={c.meet.title}>
        {c.meet.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={c.walk.title} id={locale === "es" ? "a-pie-desde-sol" : "walk-from-sol"}>
        {c.walk.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={c.metro.title} id={locale === "es" ? "alternativas-metro" : "metro-alternatives"}>
        <p>{c.metro.intro}</p>
        <ul className="list-disc space-y-1 pl-5">
          {c.metro.stations.map((s) => (
            <li key={s.name}>
              <strong className="text-cream">{s.name}</strong> ({s.lines}). {s.note}
            </li>
          ))}
        </ul>
        <p className="text-sm text-cream-muted">{c.metro.outro}</p>
      </Section>
      <Section title={c.know.title}>
        {c.know.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={c.find}>
        <p>
          {c.address}{" "}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-cream underline"
          >
            {c.dir}
          </a>
          {c.links.map((l) => (
            <span key={l.href}>
              {" · "}
              <Link href={l.href} className="text-cream underline">
                {l.label}
              </Link>
            </span>
          ))}
          {" · "}
          <Link href={c.other.href} hrefLang={c.other.lang} className="text-cream underline">
            {c.other.label}
          </Link>
        </p>
      </Section>
    </PageShell>
  );
}
