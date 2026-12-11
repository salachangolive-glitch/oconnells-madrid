import Link from "next/link";
import { agendaBuildNow } from "@/lib/fixtures";
import { DirectionsButton } from "@/components/HowToGetHere";
import { CHRISTMAS_EVE_OCONNELLS } from "@/lib/articles/christmas-eve-oconnells-sol";
import {
  NOCHEBUENA_FLYER_SRC,
  NOCHEBUENA_HOME_GATE_SCRIPT,
  NOCHEBUENA_HOME_HIDE_MS,
  nochebuenaHomeActive,
} from "@/lib/nochebuena-dec24-home";

const COPY = {
  en: {
    headline: "Christmas Eve at O'Connell's",
    line:
      "Thursday 24 December: we open from 18:00 at Calle de Espoz y Mina 7, by Puerta del Sol. The Dubliners team joins the O'Connell's team that night — one address.",
    flyerAlt:
      "Christmas Eve at O'Connell's and Dubliners together: 24 December from 18:00, Calle de Espoz y Mina 7 near Puerta del Sol",
    sectionAria: "Christmas Eve 2026 at O'Connell St",
    articleLabel: "Full Christmas Eve plan",
  },
  es: {
    headline: "Nochebuena en O'Connell's",
    line:
      "Jueves 24 de diciembre: abrimos desde las 18:00 en Calle de Espoz y Mina 7, junto a Puerta del Sol. El equipo de Dubliners se une al de O'Connell's esa noche — una sola sede.",
    flyerAlt:
      "Cartel de Nochebuena en O'Connell's con Dubliners: 24 de diciembre desde las 18:00, Calle de Espoz y Mina 7 junto a Puerta del Sol",
    sectionAria: "Nochebuena 2026 en O'Connell St",
    articleLabel: "Plan completo de Nochebuena",
  },
} as const;

export function HomeNochebuenaDec24Block({ locale }: { locale: "en" | "es" }) {
  const now = agendaBuildNow().getTime();
  if (!nochebuenaHomeActive(now)) return null;
  if (now >= NOCHEBUENA_HOME_HIDE_MS) return null;
  const c = COPY[locale];
  const articlePath = locale === "en" ? CHRISTMAS_EVE_OCONNELLS.paths.en : CHRISTMAS_EVE_OCONNELLS.paths.es;
  const flyerSrc = NOCHEBUENA_FLYER_SRC[locale];

  return (
    <>
      <section
        className="w-full border-b border-gold/40 bg-[#140a10]"
        data-home-nochebuena-2026="1"
        aria-label={c.sectionAria}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-4 sm:py-5">
          <Link href={articlePath} className="mx-auto block w-full max-w-md sm:max-w-lg">
            <img
              src={flyerSrc}
              width={1080}
              height={1350}
              alt={c.flyerAlt}
              decoding="async"
              fetchPriority="high"
              className="block w-full rounded-lg border border-gold/30 shadow-lg"
              data-home-nochebuena-flyer
            />
          </Link>
          <div className="mx-auto mt-4 max-w-2xl text-center">
            <h2 className="font-serif text-lg font-bold leading-snug tracking-wide text-gold sm:text-xl">
              {c.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream-muted sm:text-base">{c.line}</p>
            <p className="mt-4">
              <Link href={articlePath} className="text-sm font-medium text-gold underline hover:text-cream">
                {c.articleLabel} →
              </Link>
            </p>
            <p className="mt-4">
              <DirectionsButton locale={locale} />
            </p>
          </div>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: NOCHEBUENA_HOME_GATE_SCRIPT }} />
    </>
  );
}