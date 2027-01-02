import Link from "next/link";
import { LASK_FANS_MADRID } from "@/lib/articles/lask-fans-madrid-treffpunkt";
import { HowToGetHere } from "@/components/HowToGetHere";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { visitingFansNewsJsonLd } from "@/lib/jsonld";
import { ADDRESS } from "@/lib/venue";

type GuideLocale = "en" | "de";

export function LaskFansMadridArticle({ locale }: { locale: GuideLocale }) {
  const d = LASK_FANS_MADRID;
  const path = d.paths[locale];
  const c = d.copy[locale];
  const fold = d.meetingFold[locale];
  const laskSrc = locale === "de" ? d.sources.laskDe : d.sources.laskEn;

  return (
    <PageShell locale={locale} altLangHref={c.other.href}>
      <JsonLd
        data={visitingFansNewsJsonLd({
          path,
          headline: c.h1,
          description: c.description,
          datePublished: d.published,
          sportsEventName: "Real Madrid v LASK (UEFA Champions League)",
          startDate: d.start,
          sport: "Football",
          homeTeam: "Real Madrid",
          awayTeam: "LASK",
          venue: "Estadio Santiago Bernabéu",
          venueStreet: "Av. Concha Espina 1",
          inLanguage: locale,
        })}
      />
      <section
        className="mb-6 rounded-lg border border-gold/40 bg-pub-burgundy-deep/90 p-4 sm:mb-8 sm:p-5"
        aria-label={fold.mapsLabel}
      >
        <p className="text-base font-semibold text-cream">{fold.address}</p>
        <p className="mt-1 text-sm text-cream-muted">{fold.solProximity}</p>
        <p className="mt-2 text-sm text-cream-muted">
          <a href={d.phoneTel} data-event="phone_click" className="text-gold underline">
            {d.phoneDisplay}
          </a>
        </p>
        <p className="mt-1 text-sm text-cream-muted" lang={fold.extraLang.lang}>
          {fold.extraLang.text}
        </p>
        <p className="mt-4">
          <a
            href={d.mapsUrl}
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
            ? s.paras.map((p: string) => <p key={p}>{p}</p>)
            : null}
          {"list" in s && s.list ? (
            <ul className="list-disc space-y-1 pl-5">
              {s.list.map((x: string) => (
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
                href={d.sources.realMadrid}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                Real Madrid
              </a>
              {" · "}
              <a
                href={laskSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                LASK
              </a>
              {" · "}
              <a
                href={d.sources.laskFanreisen}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                {locale === "de" ? "LASK Fanreisen" : "LASK supporter travel"}
              </a>
              .
            </p>
          ) : null}
        </Section>
      ))}
      <Section title={d.otherMeetingPointsTitle[locale]}>
        <p>{d.otherMeetingPointsIntro[locale]}</p>
        <ul className="mt-3 space-y-4">
          {d.otherMeetingPoints.map((bar) => (
            <li key={bar.name}>
              <p className="font-semibold text-cream">{bar.name}</p>
              <p className="text-sm text-cream-muted">{bar.address}</p>
              <p className="text-sm text-cream-muted">
                <a
                  href={bar.phoneTel}
                  data-event="phone_click"
                  className="text-gold underline"
                >
                  {bar.phoneDisplay}
                </a>
                {" · "}
                <a
                  href={bar.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="directions"
                  className="text-gold underline"
                >
                  {d.otherMapsLabel[locale]}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={c.find}>
        <p>
          {ADDRESS.full} ·{" "}
          <a href={d.phoneTel} data-event="phone_click" className="text-cream underline">
            {d.phoneDisplay}
          </a>
          {" · "}
          <a
            href={d.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-cream underline"
          >
            {c.dir}
          </a>
        </p>
      </Section>
      {locale === "en" ? <HowToGetHere locale="en" /> : null}
      <Section title={c.more}>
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
    </PageShell>
  );
}
