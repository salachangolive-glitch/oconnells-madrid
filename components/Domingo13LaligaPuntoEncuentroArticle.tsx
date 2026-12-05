import Link from "next/link";
import { DOMINGO_13_LALIGA_SOL } from "@/lib/articles/domingo-13-laliga-punto-encuentro-sol";
import { DirectionsButton, HowToGetHere } from "@/components/HowToGetHere";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { visitingFansNewsJsonLd } from "@/lib/jsonld";
import { HOURS, MAPS_URL } from "@/lib/venue";

/** LaLiga domingo 13 dic 2026 — ES-only combined meeting-point guide. */
export function Domingo13LaligaPuntoEncuentroArticle() {
  const d = DOMINGO_13_LALIGA_SOL;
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
          sportsEventName: "Real Madrid–Osasuna (LaLiga)",
          startDate: d.osasunaStart,
          sport: "Football",
          homeTeam: "Real Madrid",
          awayTeam: "Osasuna",
          venue: "Estadio Santiago Bernabéu",
          venueStreet: "Av. de Concha Espina 1",
          inLanguage: "es",
        })}
      />
      <section
        className="mb-6 rounded-lg border border-gold/40 bg-pub-burgundy-deep/90 p-4 sm:mb-8 sm:p-5"
        aria-label={fold.mapsLabel}
      >
        <p className="text-sm leading-snug text-cream sm:text-base">{fold.address}</p>
        <p className="mt-2 text-sm text-cream-muted">{fold.fcfs}</p>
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
        {s.domingo.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={s.atletico.title}>
        <ul className="list-disc space-y-1 pl-5">
          {s.atletico.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="text-sm text-cream-muted">{s.atletico.note}</p>
      </Section>
      <Section title={s.osasuna.title}>
        <ul className="list-disc space-y-1 pl-5">
          {s.osasuna.bullets.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="text-sm text-cream-muted">{s.osasuna.note}</p>
      </Section>
      <Section title={s.plan.title}>
        {s.plan.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={s.after.title}>
        {s.after.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>
      <Section title={c.hoursTitle}>
        <ul className="list-disc space-y-1 pl-5">
          {HOURS.linesEs.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Section>
      <Section title="Enlaces">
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