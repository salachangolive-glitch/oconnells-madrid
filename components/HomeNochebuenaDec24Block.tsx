import Link from "next/link";
import { agendaBuildNow } from "@/lib/fixtures";
import { DirectionsButton } from "@/components/HowToGetHere";
import {
  NOCHEBUENA_HOME_FLYER_SRC,
  NOCHEBUENA_HOME_GATE_SCRIPT,
  NOCHEBUENA_HOME_HIDE_MS,
  nochebuenaHomeActive,
} from "@/lib/nochebuena-dec24-home";

const COPY = {
  en: {
    headline: "Christmas Eve at O'Connell's",
    date: "Thursday 24 December · From 18:00",
    venue:
      "Only announced venue: O'Connell St, Calle de Espoz y Mina 7, by Puerta del Sol. Dubliners does not open separately that night.",
    articleHref: "/news/christmas-eve-oconnells-sol",
    articleLabel: "Christmas Eve details",
    flyerAlt:
      "Christmas Eve banner: O'Connell St at Espoz y Mina 7 near Puerta del Sol, open Thursday 24 December from 18:00",
    sectionAria: "Christmas Eve 2026 at O'Connell St",
  },
  es: {
    headline: "Nochebuena en O'Connell's",
    date: "Jueves 24 de diciembre · Desde las 18:00",
    venue:
      "Único local anunciado: O'Connell St, Calle de Espoz y Mina 7, junto a Puerta del Sol. Dubliners no abre por su cuenta esa noche.",
    articleHref: "/es/noticias/nochebuena-oconnells-sol",
    articleLabel: "Detalles de Nochebuena",
    flyerAlt:
      "Cartel Nochebuena: O'Connell St en Espoz y Mina 7 junto a Sol, abierto el jueves 24 de diciembre desde las 18:00",
    sectionAria: "Nochebuena 2026 en O'Connell St",
  },
} as const;

export function HomeNochebuenaDec24Block({ locale }: { locale: "en" | "es" }) {
  const now = agendaBuildNow().getTime();
  if (!nochebuenaHomeActive(now)) return null;
  if (now >= NOCHEBUENA_HOME_HIDE_MS) return null;

  const c = COPY[locale];

  return (
    <>
      <section
        className="w-full border-b border-gold/30 bg-[#140a10]"
        data-home-nochebuena-2026="1"
        aria-label={c.sectionAria}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-3xl px-4 py-2.5 sm:px-6 sm:py-3">
          <div className="mx-auto w-full max-w-sm sm:max-w-md">
            <img
              src={NOCHEBUENA_HOME_FLYER_SRC}
              width={1080}
              height={576}
              alt={c.flyerAlt}
              decoding="async"
              fetchPriority="high"
              className="block w-full rounded-md border border-gold/25 shadow-md"
              data-home-nochebuena-flyer
            />
          </div>
          <div className="mx-auto mt-2.5 max-w-md text-center sm:mt-3">
            <h2 className="font-serif text-base font-bold leading-snug tracking-wide text-gold sm:text-lg">
              {c.headline}
            </h2>
            <p className="mt-1 text-xs font-semibold text-cream sm:text-sm">{c.date}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-cream-muted sm:text-sm">{c.venue}</p>
            <p className="mt-2 text-xs sm:text-sm">
              <Link href={c.articleHref} className="text-gold underline">
                {c.articleLabel}
              </Link>
            </p>
            <p className="mt-2.5 sm:mt-3">
              <DirectionsButton locale={locale} className="!px-4 !py-2 text-sm" />
            </p>
          </div>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: NOCHEBUENA_HOME_GATE_SCRIPT }} />
    </>
  );
}