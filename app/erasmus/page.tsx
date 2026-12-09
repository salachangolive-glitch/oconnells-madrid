import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { hubWebPageJsonLd } from "@/lib/jsonld";
import { ADDRESS, HOURS, MAPS_URL, SITE_NAME } from "@/lib/venue";

export const metadata = buildMetadata({
  title: "Study abroad Madrid: student night near Puerta del Sol",
  description:
    "Study abroad in Madrid? American students and Erasmus students: Thursday 10 December student night near Puerta del Sol at O'Connell St, Espoz y Mina 7.",
  path: "/erasmus",
});

export default function ErasmusPage() {
  return (
    <PageShell locale="en" altLangHref="/es/erasmus">
      {/* Convocatoria universitaria jueves 10 dic 2026 (P0 dueño vía DG, 9 dic). WebPage schema. */}
      <JsonLd
        data={hubWebPageJsonLd({
          path: "/erasmus",
          name: "Study abroad Madrid: student night near Puerta del Sol | O'Connell St",
          description:
            "Study abroad in Madrid? American students and Erasmus students: Thursday 10 December student night near Puerta del Sol at O'Connell St, Espoz y Mina 7.",
          locale: "en",
        })}
      />
      <PageHero
        eyebrow="Erasmus · Thursday · Sol"
        title="Erasmus in Madrid: Thursday nights next to Sol"
        lead="Erasmus students, visitors and people from all over end up at this Irish pub, a short walk from Puerta del Sol. Thursday is the night the international crowd fills the bar."
      />
      {/* Convocatoria universitaria jueves 10 dic 2026 (P0 dueño vía DG, 9 dic; TAREAS.md 09/12). Solo promo fija: Thursday €1 shots. */}
      <Section title="Thursday 10 December: student night near Puerta del Sol">
        <p>
          This Thursday, 10 December, {SITE_NAME} opens at {HOURS.monThu.open}.
          If you are studying abroad in Madrid, an American student on exchange
          or an Erasmus student, come by for a Thursday student night near
          Puerta del Sol and meet fellow international students at this Irish
          pub, {ADDRESS.full}.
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
          <Link href="/thursday-1-euro-shots" className="text-gold underline">
            Thursday €1 shots
          </Link>
        </p>
      </Section>
      <Section title="Thursday nights">
        <p>
          On Thursdays {SITE_NAME} opens at {HOURS.monThu.open} and stays open
          until {HOURS.monThu.close}. Live sport is on the big screens when it is
          confirmed, there is beer at the bar and pub food from the kitchen. It is
          a normal night at the pub with an international crowd, not a separate
          party.
        </p>
      </Section>
      <Section title="Where we are">
        <p>
          {ADDRESS.full}, next to Puerta del Sol in Madrid centre: easy to find
          for a group that has just arrived in the city.
        </p>
        <p>Opening hours: {HOURS.summaryEn}.</p>
        <p>
          <Link href="/whats-on" className="text-gold underline">
            What&apos;s On
          </Link>
          {" · "}
          <Link href="/sports" className="text-gold underline">
            Live Sports
          </Link>
          {" · "}
          <Link href="/menu" className="text-gold underline">
            Food & drinks
          </Link>
          {" · "}
          <Link href="/location" className="text-gold underline">
            Location
          </Link>
        </p>
        {/* Nochevieja 2026: enlazado de la guía (DG 9 dic 2026). Sin horario de Nochevieja. */}
        <p>
          If you are in Madrid for New Year&apos;s Eve, our{" "}
          <Link href="/news/new-years-eve-sol-practical-guide" className="text-gold underline">
            practical guide to New Year&apos;s Eve near Sol
          </Link>{" "}
          explains how to plan the night around the chimes.
        </p>
      </Section>
    </PageShell>
  );
}
