import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { hubWebPageJsonLd } from "@/lib/jsonld";
import { HOURS, MAPS_URL, SITE_NAME } from "@/lib/venue";

export const metadata = buildMetadata({
  title: "Thursday student night near Puerta del Sol | O'Connell St Madrid",
  description:
    "Thursday student night near Puerta del Sol, 10 December, at O'Connell St. For study abroad, American students in Madrid and Erasmus students. Thursday €1 shots.",
  path: "/thursday-1-euro-shots",
});

export default function ThursdayShotsPage() {
  return (
    <PageShell locale="en" altLangHref="/es/thursday-1-euro-shots">
      {/* Convocatoria universitaria jueves 10 dic 2026 (DG 9 dic, seguimiento; TAREAS.md 09/12). WebPage schema. */}
      <JsonLd
        data={hubWebPageJsonLd({
          path: "/thursday-1-euro-shots",
          name: "Thursday student night near Puerta del Sol | O'Connell St Madrid",
          description:
            "Thursday student night near Puerta del Sol, 10 December, at O'Connell St. For study abroad, American students in Madrid and Erasmus students. Thursday €1 shots.",
          locale: "en",
        })}
      />
      <PageHero
        eyebrow="Thursday · €1"
        title="Thursday shots near Sol · €1"
        lead="€1 shots every Thursday, with live sport on the screens. Ask at the bar for that night’s selection."
      />
      {/* Convocatoria universitaria jueves 10 dic 2026 (DG 9 dic, seguimiento; TAREAS.md 09/12). Solo promo fija: Thursday €1 shots. */}
      <Section title="Thursday 10 December: student night near Puerta del Sol">
        <p>
          This Thursday, 10 December, {SITE_NAME} opens at {HOURS.monThu.open}.
          If you are studying abroad in Madrid, an American student on exchange
          or an Erasmus student, come by for a Thursday student night near
          Puerta del Sol and meet fellow international students at this Irish
          pub, Calle de Espoz y Mina 7.
        </p>
        <p>
          Thursday €1 shots are served at the bar. First come, first served.
        </p>
        <p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            O&apos;Connell St on Google Maps
          </a>
          {" · "}
          <Link href="/erasmus" className="text-gold underline">
            Erasmus and study abroad in Madrid
          </Link>
        </p>
      </Section>
      <Section title="Shots and matches on Thursday">
        <p>
          €1 shots every Thursday. Ask at the bar for that night’s selection.
        </p>
        <p>
          Thursday nights come with live sport too: with Movistar we show
          practically every sport.
        </p>
        <p>
          {SITE_NAME} is at Calle de Espoz y Mina 7, just off Puerta
          del Sol.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Thursdays only.</li>
          <li>
            This week&apos;s matches are on{" "}
            <Link href="/whats-on" className="text-gold underline">
              What&apos;s On
            </Link>
            .
          </li>
        </ul>
        <p>
          Questions?{" "}
          <Link href="/contact" className="text-gold underline">
            Contact us
          </Link>
          .{" "}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            Directions
          </a>
          {" · "}
          <Link href="/location" className="text-gold underline">
            Location
          </Link>
        </p>
      </Section>
      <Section title="FAQ">
        <h3 className="font-semibold">What time do you open on Thursdays?</h3>
        <p>
          On Thursdays we are open {HOURS.monThu.open}–{HOURS.monThu.close}.
        </p>
      </Section>
    </PageShell>
  );
}
