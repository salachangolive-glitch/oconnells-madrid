import Link from "next/link";
import { DateBound } from "@/components/DateBound";
import { MAPS_URL } from "@/lib/venue";

/** Owner order 23 Dec 2026 21:05: NFL Christmas Day poster on the home cover, under the Nochebuena flyer. Auto-hides after 25 Dec 2026 (Madrid). */
export const NFL_BEARS_PACKERS_POSTER_SRC = "/images/nfl-navidad-2026/oconnells-bears-packers-25dic.webp";

const COPY = {
  en: {
    aria: "NFL Christmas Day at O'Connell St: Chicago Bears vs Green Bay Packers",
    alt: "NFL Christmas Day poster: Chicago Bears vs Green Bay Packers, Friday 25 December 2026, 19:00 CET, at O'Connell St, Calle de Espoz y Mina 7",
    title: "Chicago Bears vs Green Bay Packers",
    date: "Friday 25 December 2026 · 19:00 CET",
    second: "Second game of Christmas Day: Buffalo Bills vs Denver Broncos · 22:30 CET",
    where: "O'Connell St · Calle de Espoz y Mina, 7 · less than a minute from Sol",
    cta: "Get directions",
    article: "/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol",
    articleLabel: "Christmas Day NFL meeting point near Sol",
  },
  es: {
    aria: "NFL día de Navidad en O'Connell St: Chicago Bears vs Green Bay Packers",
    alt: "Cartel NFL día de Navidad: Chicago Bears vs Green Bay Packers, viernes 25 de diciembre de 2026, 19:00 CET, en O'Connell St, Calle de Espoz y Mina 7",
    title: "Chicago Bears vs Green Bay Packers",
    date: "viernes 25 de diciembre de 2026 · 19:00 CET",
    second: "Segundo partido del día de Navidad: Buffalo Bills vs Denver Broncos · 22:30 CET",
    where: "O'Connell St · Calle de Espoz y Mina, 7 · a menos de un minuto de Sol",
    cta: "Cómo llegar",
    article: "/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol",
    articleLabel: "Punto de encuentro NFL de Navidad junto a Sol",
  },
} as const;

export function HomeNflBearsPackersDec25Block({ locale }: { locale: "en" | "es" }) {
  const c = COPY[locale];
  return (
    <div data-date-bound-wrap="">
      <DateBound throughYmd="2026-12-25">
        <section
          className="w-full border-b border-gold/30 bg-[#04170f]"
          data-home-nfl-bears-packers-2026="1"
          aria-label={c.aria}
        >
          <div className="mx-auto w-full max-w-3xl px-4 py-3 sm:px-6 sm:py-4">
            <div className="mx-auto w-full max-w-[280px] sm:max-w-sm">
              <Link href={c.article} aria-label={c.articleLabel}>
                <img
                  src={NFL_BEARS_PACKERS_POSTER_SRC}
                  width={1080}
                  height={1350}
                  alt={c.alt}
                  decoding="async"
                  className="block h-auto w-full rounded-md border border-gold/30 shadow-lg"
                  data-home-nfl-bears-packers-poster
                />
              </Link>
            </div>
            <div className="mx-auto mt-2.5 max-w-md text-center sm:mt-3">
              <h2 className="font-serif text-base font-bold leading-snug tracking-wide text-gold sm:text-lg">
                {c.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-cream sm:text-base">{c.date}</p>
              <p className="mt-1 text-xs text-cream-muted sm:text-sm">{c.second}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-cream-muted sm:text-sm">{c.where}</p>
              <p className="mt-2.5 flex flex-wrap items-center justify-center gap-3 sm:mt-3">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="directions"
                  className="inline-flex items-center rounded-md bg-pub-green px-4 py-2 text-sm font-semibold text-cream hover:bg-pub-green-light"
                >
                  {c.cta}
                </a>
                <Link href={c.article} className="text-sm text-gold underline">
                  {c.articleLabel}
                </Link>
              </p>
            </div>
          </div>
        </section>
      </DateBound>
    </div>
  );
}
