import { agendaBuildNow } from "@/lib/fixtures";
import { DirectionsButton } from "@/components/HowToGetHere";
import {
  NOCHEBUENA_HOME_FLYER_SRC,
  NOCHEBUENA_HOME_GATE_SCRIPT,
  NOCHEBUENA_HOME_HIDE_MS,
  nochebuenaHomeActive,
} from "@/lib/nochebuena-dec24-home";

/** Home cover EN+ES: English notice only (Ovidio 12 Dec 2026). Mandatory phrases appear once across flyer + HTML. */
const HEADLINE = "Christmas Eve at O'Connell's";
const TEAM_LINE = "The Dubliners team will join us at O'Connell's.";
const VENUE_LINE = "One venue: O'Connell St, Calle de Espoz y Mina 7, by Puerta del Sol.";
const FLYER_ALT =
  "Compact Christmas Eve banner: Dubliners staff with O'Connell St at Espoz y Mina 7 near Puerta del Sol";
const SECTION_ARIA = "Christmas Eve 2026 notice at O'Connell St";

export function HomeNochebuenaDec24Block({ locale }: { locale: "en" | "es" }) {
  void locale;
  const now = agendaBuildNow().getTime();
  if (!nochebuenaHomeActive(now)) return null;
  if (now >= NOCHEBUENA_HOME_HIDE_MS) return null;

  return (
    <>
      <section
        className="w-full border-b border-gold/30 bg-[#140a10]"
        data-home-nochebuena-2026="1"
        aria-label={SECTION_ARIA}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-3xl px-4 py-2.5 sm:px-6 sm:py-3">
          <div className="mx-auto w-full max-w-sm sm:max-w-md">
            <img
              src={NOCHEBUENA_HOME_FLYER_SRC}
              width={1080}
              height={576}
              alt={FLYER_ALT}
              decoding="async"
              fetchPriority="high"
              className="block w-full rounded-md border border-gold/25 shadow-md"
              data-home-nochebuena-flyer
            />
          </div>
          <div className="mx-auto mt-2.5 max-w-md text-center sm:mt-3">
            <h2 className="font-serif text-base font-bold leading-snug tracking-wide text-gold sm:text-lg">
              {HEADLINE}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-cream-muted sm:text-sm">
              {TEAM_LINE} {VENUE_LINE}
            </p>
            <p className="mt-2.5 sm:mt-3">
              <DirectionsButton locale="en" className="!px-4 !py-2 text-sm" />
            </p>
          </div>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: NOCHEBUENA_HOME_GATE_SCRIPT }} />
    </>
  );
}