import { DirectionsButton } from "@/components/HowToGetHere";
import { agendaBuildNow } from "@/lib/fixtures";
import {
  UCL_HOME_GATE_SCRIPT,
  UCL_HOME_HIDE_MS,
  homeChampionsCopy,
  homeChampionsLeagueActive,
  homeChampionsLeagueMatches,
  formatHomeChampionsRow,
} from "@/lib/home-champions-dec7-13";

export function HomeChampionsLeagueDec712Block({ locale }: { locale: "en" | "es" }) {
  const buildNow = agendaBuildNow();
  const buildMs = buildNow.getTime();
  if (buildMs >= UCL_HOME_HIDE_MS) return null;
  const matches = homeChampionsLeagueMatches();
  if (!matches.length) return null;
  const visibleNow = homeChampionsLeagueActive(buildMs);
  const c = homeChampionsCopy(locale);
  return (
    <>
      <section
        className="w-full border-b border-gold/30 bg-[#090c14]"
        data-home-ucl-dec7-13="2026-12-09"
        aria-label={c.aria}
        hidden={!visibleNow ? true : undefined}
        style={visibleNow ? undefined : { display: "none" }}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-5 text-center sm:py-6">
          <h2 className="font-serif text-lg font-bold leading-snug tracking-wide text-gold sm:text-xl">
            {c.headline}
          </h2>
          <p className="mt-2 text-sm font-semibold text-cream sm:text-base">{c.sub}</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream-muted sm:text-base">
            {c.intro}
          </p>
          <ul
            className="mx-auto mt-5 max-w-xl space-y-3 text-left text-sm text-cream sm:text-base"
            aria-label={locale === "es" ? "Partidos en pantalla" : "Matches on our screens"}
          >
            {matches.map((f) => (
              <li
                key={f.id}
                className="rounded-md border border-gold/25 bg-pub-burgundy-deep/60 px-4 py-3 font-semibold leading-snug"
              >
                {formatHomeChampionsRow(f, locale)}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-cream-muted sm:text-sm">{c.fcfs}</p>
          <p className="mt-5">
            <DirectionsButton locale={locale} />
          </p>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: UCL_HOME_GATE_SCRIPT }} />
    </>
  );
}