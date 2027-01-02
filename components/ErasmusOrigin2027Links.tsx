import Link from "next/link";
import { Section } from "@/components/Prose";
import {
  ORIGIN_GUIDES,
  ORIGIN_GUIDE_ORDER,
} from "@/lib/articles/erasmus-origin-2027-guides";

/** Enlaces a las guías Erasmus / Study Abroad enero 2027 por mercado de origen (26 dic 2026). */
export function ErasmusOrigin2027Links({ locale }: { locale: "en" | "es" }) {
  const title =
    locale === "es"
      ? "Guías de enero 2027 por país de origen (Study Abroad EE. UU. y Erasmus)"
      : "January 2027 guides by home country (US Study Abroad and Erasmus)";
  const intro =
    locale === "es"
      ? "Guías para estudiantes que llegan a Madrid en enero de 2027, según su país de origen:"
      : "Guides for students arriving in Madrid in January 2027, by home country:";
  return (
    <Section title={title}>
      <p>{intro}</p>
      <ul className="list-disc space-y-1.5 pl-5">
        {ORIGIN_GUIDE_ORDER.map((id) => {
          const g = ORIGIN_GUIDES[id];
          return (
            <li key={g.path}>
              <Link href={g.path} hrefLang={g.lang} className="text-gold underline">
                {g.linkLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
