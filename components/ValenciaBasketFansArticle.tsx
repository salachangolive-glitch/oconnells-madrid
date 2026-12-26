import Link from "next/link";
import { VALENCIA_BASKET_FANS_DEC17 } from "@/lib/articles/valencia-basket-fans-dec17";
import { DirectionsButton, HowToGetHere } from "@/components/HowToGetHere";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { visitingFansNewsJsonLd } from "@/lib/jsonld";
import { HOURS, MAPS_URL } from "@/lib/venue";

/** Real Madrid–Valencia Basket, jue 17 dic 2026 20:45 — ES-only visiting-fans guide. */
export function ValenciaBasketFansArticle() {
  const { path, published, start, arenaUrl, copy: c } = VALENCIA_BASKET_FANS_DEC17;
  const s = c.sections;
  return (
    <PageShell locale="es">
      <JsonLd
        data={visitingFansNewsJsonLd({
          path,
          headline: c.h1,
          description: c.description,
          datePublished: published,
          sportsEventName: c.sportsEventName,
          startDate: start,
          sport: "Basketball",
          homeTeam: "Real Madrid",
          awayTeam: "Valencia Basket",
          venue: "Movistar Arena",
          venueStreet: "Avenida de Felipe II",
          inLanguage: "es",
        })}
      />
      <PageHero eyebrow={c.eyebrow} title={c.h1} lead={c.lead} />
      <p className="mb-8">
        <DirectionsButton locale="es" />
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
      <Section title={s.pub.title}>
        {s.pub.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={s.after.title}>
        {s.after.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title="Horario del jueves 17 (O'Connell St)">
        <p className="text-cream-muted">
          Según el horario publicado en esta web: lun–jue {HOURS.monThu.open}–{HOURS.monThu.close}.
        </p>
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
        </p>
      </Section>
      <HowToGetHere locale="es" />
    </PageShell>
  );
}