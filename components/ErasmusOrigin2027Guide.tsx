import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LangAttr } from "@/components/LangAttr";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import {
  ORIGIN_GUIDES,
  ORIGIN_GUIDES_PUBLISHED,
  ORIGIN_GUIDE_ORDER,
  type OriginGuideId,
} from "@/lib/articles/erasmus-origin-2027-guides";
import { absoluteUrl } from "@/lib/seo";
import { MAPS_URL, SITE_NAME } from "@/lib/venue";

const WELCOME = {
  en: "/news/erasmus-madrid-january-2027-welcome-guide-sol",
  es: "/es/noticias/guia-bienvenida-erasmus-enero-2027-madrid-sol",
};

const HUB_LINKS: Record<string, { href: string; label: string }[]> = {
  en: [
    { href: "/erasmus", label: "Erasmus and study abroad near Sol" },
    { href: WELCOME.en, label: "Erasmus Madrid January 2027 welcome guide near Sol" },
    { href: "/whats-on", label: "What's On: confirmed live sport in Madrid time" },
    { href: "/location", label: "Location: Espoz y Mina 7" },
  ],
  it: [
    { href: WELCOME.en, label: "Guida di benvenuto Erasmus Madrid gennaio 2027 (inglese)" },
    { href: "/erasmus", label: "Erasmus e studenti internazionali vicino a Sol (inglese)" },
    { href: "/whats-on", label: "What's On: sport in diretta confermato (inglese)" },
  ],
  fr: [
    { href: WELCOME.en, label: "Guide de bienvenue Erasmus Madrid janvier 2027 (anglais)" },
    { href: "/erasmus", label: "Erasmus et étudiants internationaux près de Sol (anglais)" },
    { href: "/whats-on", label: "What's On : sport en direct confirmé (anglais)" },
  ],
  de: [
    { href: "/de", label: "O'Connell St auf Deutsch" },
    { href: WELCOME.en, label: "Erasmus Madrid Januar 2027: Willkommensguide (Englisch)" },
    { href: "/whats-on", label: "What's On: bestätigter Live-Sport (Englisch)" },
  ],
};

function buildJsonLd(id: OriginGuideId) {
  const g = ORIGIN_GUIDES[id];
  const url = absoluteUrl(g.path);
  const org = {
    "@type": "Organization",
    name: SITE_NAME,
    url: "https://oconnellsmadrid.es/",
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.description,
      inLanguage: g.lang,
      url,
      datePublished: ORIGIN_GUIDES_PUBLISHED,
      author: org,
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: g.lang,
      mainEntity: g.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

export function ErasmusOrigin2027Guide({ id }: { id: OriginGuideId }) {
  const g = ORIGIN_GUIDES[id];
  const others = ORIGIN_GUIDE_ORDER.filter((o) => o !== id).map((o) => ORIGIN_GUIDES[o]);
  const shellLocale = g.lang === "de" ? "de" : "en";
  const altLangHref = g.lang === "de" ? WELCOME.en : "/es/erasmus";

  return (
    <PageShell locale={shellLocale} altLangHref={altLangHref}>
      {g.lang !== "en" ? <LangAttr lang={g.lang} /> : null}
      {buildJsonLd(id).map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}

      <PageHero eyebrow={g.eyebrow} title={g.h1} lead={g.lead} />

      <section
        className="mb-8 rounded-lg border border-gold/40 bg-pub-burgundy-deep/80 p-4 sm:p-5"
        aria-label={g.mapsCta}
      >
        <p className="text-base font-semibold text-cream">{g.addressLabel}</p>
        <p className="mt-1 text-sm text-cream-muted">{g.solLine}</p>
        <p className="mt-2 text-xs font-semibold tracking-wider text-gold uppercase">
          {g.hoursLabel}
        </p>
        <ul className="mt-1 space-y-0.5 text-sm text-cream-muted">
          {g.hoursLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-4">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="inline-block rounded bg-gold px-4 py-2 text-sm font-semibold text-pub-dark no-underline hover:opacity-90"
          >
            {g.mapsCta}
          </a>
        </p>
      </section>

      {g.sections.map((sec) => (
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

      <Section title={g.faqTitle}>
        <dl className="space-y-3">
          {g.faq.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-cream">{f.q}</dt>
              <dd className="mt-1">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={g.linksTitle}>
        {id === "uk-ie" ? (
          <p>
            New to the city? Start with{" "}
            <Link href="/" className="text-gold underline">
              O&apos;Connell St, an Irish pub in central Madrid
            </Link>{" "}
            for photos, opening hours and meeting point details.
          </p>
        ) : null}
        <ul className="space-y-1.5">
          {others.map((o) => (
            <li key={o.path}>
              <Link href={o.path} hrefLang={o.lang} className="text-gold underline">
                {o.linkLabel}
              </Link>
            </li>
          ))}
          {HUB_LINKS[g.lang].map((l) => (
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
