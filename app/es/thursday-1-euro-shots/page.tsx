import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { hubWebPageJsonLd } from "@/lib/jsonld";
import { HOURS, MAPS_URL, SITE_NAME } from "@/lib/venue";

export const metadata = buildMetadata({
  title: "Noche universitaria de los jueves junto a la Puerta del Sol | O'Connell St Madrid",
  description:
    "Noche universitaria de los jueves junto a la Puerta del Sol, 10 de diciembre, en O'Connell St. Estudiantes Erasmus Madrid y de intercambio. Chupitos a 1 €.",
  path: "/es/thursday-1-euro-shots",
  locale: "es",
});

export default function EsThursdayShotsPage() {
  return (
    <PageShell locale="es" altLangHref="/thursday-1-euro-shots">
      {/* Convocatoria universitaria jueves 10 dic 2026 (DG 9 dic, seguimiento; TAREAS.md 09/12). WebPage schema. */}
      <JsonLd
        data={hubWebPageJsonLd({
          path: "/es/thursday-1-euro-shots",
          name: "Noche universitaria de los jueves junto a la Puerta del Sol | O'Connell St Madrid",
          description:
            "Noche universitaria de los jueves junto a la Puerta del Sol, 10 de diciembre, en O'Connell St. Estudiantes Erasmus Madrid y de intercambio. Chupitos a 1 €.",
          locale: "es",
        })}
      />
      <PageHero
        eyebrow="Jueves · 1 €"
        title="Chupitos a 1 euro los jueves en Madrid"
        lead="Los jueves tenemos chupitos a 1 € y deporte en directo en las pantallas, junto a Sol. Consulta en barra la selección disponible esa noche."
      />
      {/* Convocatoria universitaria jueves 10 dic 2026 (DG 9 dic, seguimiento; TAREAS.md 09/12). Solo promo fija: chupitos del jueves a 1 €. */}
      <Section title="Jueves 10 de diciembre: noche universitaria junto a la Puerta del Sol">
        <p>
          Este jueves 10 de diciembre, {SITE_NAME} abre a las{" "}
          {HOURS.monThu.open}. Si eres estudiante Erasmus en Madrid o estás de
          intercambio, pásate por una noche universitaria de jueves junto a la
          Puerta del Sol y queda con otros estudiantes internacionales en este
          pub irlandés, Calle de Espoz y Mina 7.
        </p>
        <p>
          Los jueves hay chupitos a 1 € en la barra. Por orden de llegada.
        </p>
        <p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            O&apos;Connell St en Google Maps
          </a>
          {" · "}
          <Link href="/es/erasmus" className="text-gold underline">
            Erasmus en Madrid
          </Link>
        </p>
      </Section>
      <Section title="Chupitos y partidos los jueves">
        <p>
          Los jueves tenemos chupitos a 1 €. Consulta en barra la selección
          disponible esa noche.
        </p>
        <p>
          Y el jueves también hay deporte en directo: con Movistar tenemos
          prácticamente todos los deportes.
        </p>
        <p>
          {SITE_NAME} está en Calle de Espoz y Mina 7, junto a la Puerta del
          Sol.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Solo los jueves.</li>
          <li>
            Los partidos de esta semana están en la{" "}
            <Link href="/es/whats-on" className="text-gold underline">
              Agenda
            </Link>
            .
          </li>
        </ul>
        <p>
          ¿Dudas?{" "}
          <Link href="/es/contact" className="text-gold underline">
            Escríbenos
          </Link>
          .{" "}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            Cómo llegar
          </a>
          {" · "}
          <Link href="/es/location" className="text-gold underline">
            Ubicación
          </Link>
        </p>
      </Section>
      <Section title="Preguntas frecuentes">
        <h3 className="font-semibold">¿A qué hora abrís los jueves?</h3>
        <p>
          Los jueves abrimos de {HOURS.monThu.open} a {HOURS.monThu.close}.
        </p>
      </Section>
    </PageShell>
  );
}
