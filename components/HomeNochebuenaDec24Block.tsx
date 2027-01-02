import { agendaBuildNow } from "@/lib/fixtures";
import { DirectionsButton } from "@/components/HowToGetHere";
import {
  NOCHEBUENA_HOME_FLYER_SRC,
  NOCHEBUENA_HOME_GATE_SCRIPT,
  NOCHEBUENA_HOME_HIDE_MS,
  nochebuenaHomeActive,
} from "@/lib/nochebuena-dec24-home";

/** Home cover EN+ES: same compact English notice (12 Dec 2026). ES must not use Spanish copy here. */
const SECTION_ARIA = "Christmas Eve 2026 at O'Connell St";
const FLYER_ALT =
  "Christmas Eve banner: 24 December from 6 pm at O'Connell's, Calle de Espoz y Mina 7 near Puerta del Sol";
const HEADLINE = "Christmas Eve at O'Connell's";
const BODY =
  "O'Connell St is the only venue announced for Christmas Eve: Calle de Espoz y Mina 7, steps from Puerta del Sol.";

function NochebuenaDateLine() {
  const parts = ["24 December", "·", "From 6 pm"] as const;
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
              className="block h-auto w-full rounded-md border border-gold/25 shadow-md"
              data-home-nochebuena-flyer
            />
          </div>
          <div className="mx-auto mt-2.5 max-w-md text-center sm:mt-3">
            <h2 className="font-serif text-base font-bold leading-snug tracking-wide text-gold sm:text-lg">
              {HEADLINE}
            </h2>
            <NochebuenaDateLine />
            <p className="mt-1.5 text-xs leading-relaxed text-cream-muted sm:text-sm">{BODY}</p>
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