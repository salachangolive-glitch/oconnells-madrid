import Link from "next/link";
import { ErasmusOrigin2027Links } from "@/components/ErasmusOrigin2027Links";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { hubWebPageJsonLd } from "@/lib/jsonld";
import { ADDRESS, HOURS, MAPS_URL, SITE_NAME } from "@/lib/venue";

export const metadata = buildMetadata({
  title: "Estudiantes Erasmus Madrid: noche universitaria junto a Sol",
  description:
    "Estudiantes Erasmus e internacionales en Madrid: cada jueves desde las 18:00 junto a la Puerta del Sol, en O'Connell St, Espoz y Mina 7. Chupitos a 1 €.",
  path: "/es/erasmus",
  locale: "es",
});

export default function EsErasmusPage() {
  return (
    <PageShell locale="es" altLangHref="/erasmus">
      {/* Evergreen: cada jueves (DG 22 dic 2026). WebPage schema. */}
      <JsonLd
        data={hubWebPageJsonLd({
          path: "/es/erasmus",
          name: "Estudiantes Erasmus Madrid: noche universitaria junto a Sol | O'Connell St",
          description:
            "Estudiantes Erasmus e internacionales en Madrid: cada jueves desde las 18:00 junto a la Puerta del Sol, en O'Connell St, Espoz y Mina 7. Chupitos a 1 €.",
          locale: "es",
        })}
      />
      <PageHero
        eyebrow="Erasmus · Jueves · Sol"
        title="Erasmus en Madrid: los jueves, junto a Sol"
        lead="Estudiantes Erasmus, visitantes y gente de todas partes acaban en este pub irlandés, a un paso de la Puerta del Sol. El jueves es la noche en que el ambiente internacional llena la barra."
      />
      {/* Evergreen: cada jueves (DG 22 dic 2026). Solo promo fija: chupitos del jueves a 1 €. */}
      <Section title="Cada jueves: punto de encuentro internacional junto a Sol">
        <p>
          Cada jueves, {SITE_NAME} abre a las{" "}
          {HOURS.monThu.open}. Si eres estudiante Erasmus en Madrid o estás de
          intercambio, pásate por el punto de encuentro internacional y Erasmus junto a Sol y queda
          con otros estudiantes internacionales en este pub irlandés,{" "}
          {ADDRESS.full}.
        </p>
        <p>
          Los jueves hay chupitos a 1 € en la barra.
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
          <Link href="/es/thursday-1-euro-shots" className="text-gold underline">
            Chupitos del jueves a 1 €
          </Link>
        </p>
      </Section>
      <Section title="Los jueves">
        <p>
          Los jueves {SITE_NAME} abre a las {HOURS.monThu.open} y cierra a las{" "}
          {HOURS.monThu.close}. Deporte en directo en pantalla grande cuando está
          confirmado, cerveza en la barra y comida de pub. Es una noche normal de
          pub con ambiente internacional, no una fiesta aparte.
        </p>
      </Section>
      <Section title="Dónde estamos">
        <p>
          {ADDRESS.full}, junto a la Puerta del Sol, en pleno centro de Madrid:
          fácil de encontrar para un grupo recién llegado a la ciudad.
        </p>
        <p>Horario: {HOURS.summaryEs}.</p>
        <p>
          <Link href="/es/whats-on" className="text-gold underline">
            Agenda
          </Link>
          {" · "}
          <Link href="/es/sports" className="text-gold underline">
            Deportes en directo
          </Link>
          {" · "}
          <Link href="/es/menu" className="text-gold underline">
            Comida y bebida
          </Link>
          {" · "}
          <Link href="/es/location" className="text-gold underline">
            Cómo llegar
          </Link>
        </p>
        <p>
          ¿Llegas en el segundo cuatrimestre? Consulta nuestra{" "}
          <Link href="/es/noticias/guia-bienvenida-erasmus-enero-2027-madrid-sol" className="text-gold underline">
            guía de bienvenida Erasmus enero 2027 en Madrid centro
          </Link>
          .
        </p>
        {/* Nochevieja 2026: enlazado de la guía (DG 9 dic 2026). Sin horario de Nochevieja. */}
        <p>
          Si estás en Madrid en Nochevieja, nuestra{" "}
          <Link href="/es/noticias/nochevieja-sol-guia-practica" className="text-gold underline">
            guía práctica de Nochevieja junto a Sol
          </Link>{" "}
          te ayuda a organizar la noche en torno a las campanadas.
        </p>
      </Section>
      <ErasmusOrigin2027Links locale="es" />
    </PageShell>
  );
}
