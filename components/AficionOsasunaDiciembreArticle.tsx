import Link from "next/link";
import { AFICION_OSASUNA_DICIEMBRE } from "@/lib/articles/aficion-osasuna-diciembre-sol";
import { DirectionsButton, HowToGetHere } from "@/components/HowToGetHere";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { visitingFansNewsJsonLd } from "@/lib/jsonld";
import { MAPS_URL } from "@/lib/venue";

/** Afición Osasuna — dom 13 Bernabéu + mié 16 Copa Majadahonda — ES-only guide. */
export function AficionOsasunaDiciembreArticle() {
  const d = AFICION_OSASUNA_DICIEMBRE;
  const c = d.copy;
  const s = c.sections;
  const fold = c.meetingFold;
  return (
    <PageShell locale="es">
      <JsonLd
        data={visitingFansNewsJsonLd({
          path: d.path,
          headline: c.h1,
          description: c.description,
          datePublished: d.published,
          sportsEventName: c.sportsEventName,
          startDate: d.majadahondaStart,
          sport: "Football",
          homeTeam: "CF Rayo Majadahonda",
          awayTeam: "Osasuna",
          venue: "Estadio Cerro del Espino",
          venueStreet: "Calle Cerro del Espino",
          inLanguage: "es",
        })}
      />
      <section
        className="mb-6 rounded-lg border border-gold/40 bg-pub-burgundy-deep/90 p-4 sm:mb-8 sm:p-5"
        aria-label={fold.mapsLabel}
      >
        <p className="text-sm leading-snug text-cream sm:text-base">{fold.address}</p>
        <p className="mt-2 text-sm text-cream-muted">{fold.solProximity}</p>
        <p className="mt-4">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            data-oc-directions="button"
            className="text-gold underline"
          >
            {fold.mapsLabel}
          </a>
        </p>
      </section>
      <PageHero eyebrow={c.eyebrow} title={c.h1} lead={c.lead} />
      <p className="mb-8">
        <DirectionsButton locale="es" />
      </p>
      <InteriorPhoto src="/images/interior/bar-taps.webp" alt={c.alt} position="object-[center_40%]" />
      <Section title={s.domingo.title}>
        <ul className="list-disc space-y-1 pl-5">
          {s.domingo.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="text-sm text-cream-muted">{s.domingo.note}</p>
        <h3 className="mt-4 text-lg font-semibold text-cream">{s.domingo.transportTitle}</h3>
        {s.domingo.transportParas.map((p) => (
          <p key={p} className="text-cream-muted">
            {p}
          </p>
        ))}
      </Section>
      <Section title={s.miercoles.title}>
        <ul className="list-disc space-y-1 pl-5">
          {s.miercoles.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="text-sm text-cream-muted">
          {s.miercoles.note}{" "}
          <a href={c.rfefUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            {s.miercoles.rfefLabel}
          </a>
          .
        </p>
        <h3 className="mt-4 text-lg font-semibold text-cream">{s.miercoles.transportTitle}</h3>
        {s.miercoles.transportParas.map((p) => (
          <p key={p} className="text-cream-muted">
            {p}
          </p>
        ))}
      </Section>
      <Section title={s.pub.title}>
        {s.pub.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={s.plan.title}>
        {s.plan.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={c.hoursTitle}>
        <ul className="list-disc space-y-1 pl-5">
          {c.hoursBullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-cream-muted">{c.hoursNote}</p>
      </Section>
      <Section title={c.getting}>
        <p>
          {fold.address}{" "}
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