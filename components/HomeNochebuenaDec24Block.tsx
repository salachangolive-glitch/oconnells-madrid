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
    aria: "Christmas Eve 2026 at O'Connell St",
    alt: "Christmas Eve banner: 24 December from 6 pm at O'Connell's, Calle de Espoz y Mina 7 near Puerta del Sol",
    headline: "Christmas Eve at O'Connell's",
    body: "O'Connell St is the only venue announced for Christmas Eve: Calle de Espoz y Mina 7, steps from Puerta del Sol.",
    detailsHref: "/news/christmas-eve-oconnells-sol",
    detailsLabel: "Christmas Eve details",
  },
  es: {
    aria: "Nochebuena 2026 en O'Connell St",
    alt: "Cartel de Nochebuena: 24 de diciembre desde las 18:00 en O'Connell's, Calle de Espoz y Mina 7 junto a Puerta del Sol",
    headline: "Nochebuena en O'Connell's",
    body: "O'Connell St es el único local anunciado para Nochebuena: Calle de Espoz y Mina 7, a pocos pasos de Puerta del Sol.",
    detailsHref: "/es/noticias/nochebuena-oconnells-sol",
    detailsLabel: "Detalles de Nochebuena",
  },
} as const;

/** EN date at text-xs collapsed spaces on some mobile fonts; flex segments keep gaps visible. */
function NochebuenaDateLine({ locale }: { locale: "en" | "es" }) {
  const parts =
    locale === "en"
      ? (["Thursday 24 December", "·", "From 18:00"] as const)
      : (["Jueves 24 de diciembre", "·", "Desde las 18:00"] as const);
  return (
    <p
      className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 text-sm font-sans font-semibold tracking-normal text-cream sm:text-base"
      data-home-nochebuena-date=""
    >
      <span>{parts[0]}</span>
      <span aria-hidden="true">{parts[1]}</span>
      <span>{parts[2]}</span>
    </p>
  );
}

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
        aria-label={c.aria}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-3xl px-4 py-2.5 sm:px-6 sm:py-3">
          <div className="mx-auto w-full max-w-sm sm:max-w-md">
            <img
              src={NOCHEBUENA_HOME_FLYER_SRC}
              width={1080}
              height={576}
              alt={c.alt}
              decoding="async"
              fetchPriority="high"
              className="block h-auto w-full rounded-md border border-gold/25 shadow-md"
              data-home-nochebuena-flyer
            />
          </div>
          <div className="mx-auto mt-2.5 max-w-md text-center sm:mt-3">
            <h2 className="font-serif text-base font-bold leading-snug tracking-wide text-gold sm:text-lg">
              {c.headline}
            </h2>
            <NochebuenaDateLine locale={locale} />
            <p className="mt-1.5 text-xs leading-relaxed text-cream-muted sm:text-sm">{c.body}</p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 sm:mt-3">
              <DirectionsButton locale={locale} className="!px-4 !py-2 text-sm" />
              <Link
                href={c.detailsHref}
                className="text-xs font-medium text-gold underline underline-offset-4 hover:text-cream sm:text-sm"
              >
                {c.detailsLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: NOCHEBUENA_HOME_GATE_SCRIPT }} />
    </>
  );
}