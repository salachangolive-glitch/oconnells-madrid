import Link from "next/link";
import { DirectionsButton, HowToGetHere } from "@/components/HowToGetHere";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PastEventNotice } from "@/components/PastEventNotice";
import { EventPastHero } from "@/components/EventPastHero";
import { Section } from "@/components/Prose";
import { displayHeadlines, resolveEventPast } from "@/lib/event-past";
import { RM_BARCA_BASKET_DEC3 } from "@/lib/articles/real-madrid-barcelona-basket-dec3";
import type { RmBarcaBasketData } from "@/lib/articles/rm-barca-basket-types";
import { visitingFansNewsJsonLd } from "@/lib/jsonld";
import { MAPS_URL } from "@/lib/venue";

/** Real Madrid–FC Barcelona basketball, Thu 3 Dec 2026 20:45 — ES primary + EN twin. */
export function RmBarcaBasketArticle({
  locale,
  data = RM_BARCA_BASKET_DEC3,
}: {
  locale: "es" | "en";
  data?: RmBarcaBasketData;
}) {
  const { paths, published, start, arenaUrl, pastEvent: manualPast, copy } = data;
  const c = copy[locale];
  const s = c.sections;
  const pastEvent = resolveEventPast(start, manualPast);
  const headlines = displayHeadlines(
    { eyebrow: c.eyebrow, title: c.title, description: c.description, h1: c.h1, lead: c.lead },
    locale,
    start,
    manualPast,
  );
  return (
    <PageShell locale={locale} altLangHref={c.other.href}>
      <JsonLd
        data={visitingFansNewsJsonLd({
          path: paths[locale],
          headline: c.h1,
          description: c.description,
          datePublished: published,
          sportsEventName: c.sportsEventName,
          startDate: start,
          sport: "Basketball",
          homeTeam: "Real Madrid",
          awayTeam: "FC Barcelona",
          venue: "Movistar Arena",
          venueStreet: "Avenida de Felipe II",
          inLanguage: locale,
        })}
      />
      <div data-oc-event-start={start} data-oc-event-past={pastEvent ? "1" : "0"}>
        <div data-oc-past-notice="" {...(!pastEvent ? { hidden: true } : {})}>
          <PastEventNotice locale={locale} />
        </div>
        <EventPastHero live={headlines.live} past={headlines.past} isPast={pastEvent} />
      <p className="mb-8">
        <DirectionsButton locale={locale} />
      </p>
      <InteriorPhoto src="/images/interior/bar-taps.webp" alt={c.alt} position="object-[center_40%]" />
      <Section title={s.game.title}>
        <ul className="list-disc space-y-1 pl-5">
          {s.game.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="text-sm text-cream-muted">
          {s.game.note}{" "}
          <a href={arenaUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            {s.game.arenaLabel}
          </a>
          .
        </p>
      </Section>
      <Section title={s.plan.title}>
        <ul className="list-disc space-y-1 pl-5">
          {s.plan.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Section>
      <Section title={s.noTicket.title}>
        {s.noTicket.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={s.after.title}>
        {s.after.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={c.getting}>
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
      <HowToGetHere locale={locale} />
      </div>
    </PageShell>
  );
}
