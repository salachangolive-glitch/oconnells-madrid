import Link from "next/link";
import { DateBound } from "@/components/DateBound";
import { DirectionsButton } from "@/components/HowToGetHere";
import { HomeSpotlightHeadline } from "@/components/HomeSpotlightHeadline";
import { agendaBuildNow, madridTodayYmd } from "@/lib/fixtures";
import {
  HOME_SPOTLIGHT_GATE_SCRIPT,
  HOME_SPOTLIGHT_HIDE_MS,
  HOME_SPOTLIGHT_LAST_YMD,
  HOME_SPOTLIGHT_SHOW_FROM_YMD,
  getVisibleSpotlightRows,
  homeSpotlightHeadline,
} from "@/lib/home-spotlight-dec10-17";
import { furyJoshuaHomeVideoActive } from "@/lib/fury-joshua-home-video";

const COPY = {
  en: {
    lead:
      "O'Connell St, Espoz y Mina 7 — European nights, weekend rugby and Premier League, LaLiga, Copa and more on our screens while we're open.",
    featuredLabel: "Next big day",
    featuredTitle: "Saturday 12 December — rugby Champions Cup & Premier League",
    featuredHref: "/news/saturday-12-december-rugby-premier-league-sol",
    featuredCta: "Saturday hour by hour",
    agendaAria: "Confirmed screenings, Madrid time",
    moreHref: "/whats-on",
    more: "Full What's On agenda",
  },
  es: {
    lead:
      "O'Connell St, Espoz y Mina 7 — noches europeas, rugby y Premier el fin de semana, LaLiga, Copa y más en nuestras pantallas dentro de nuestro horario.",
    featuredLabel: "Próxima jornada fuerte",
    featuredTitle: "Sábado 12 de diciembre — Champions Cup de rugby y Premier League",
    featuredHref: "/es/noticias/sabado-12-diciembre-rugby-premier-sol",
    featuredCta: "El sábado hora a hora",
    agendaAria: "Emisiones confirmadas, hora de Madrid",
    moreHref: "/es/whats-on",
    more: "Agenda completa",
  },
} as const;

export function HomeSpotlightDec1017Block({ locale }: { locale: "en" | "es" }) {
  const now = agendaBuildNow();
  if (furyJoshuaHomeVideoActive(now.getTime())) return null;
  const today = madridTodayYmd(now);
  if (now.getTime() >= HOME_SPOTLIGHT_HIDE_MS) return null;
  if (today < HOME_SPOTLIGHT_SHOW_FROM_YMD || today > HOME_SPOTLIGHT_LAST_YMD) return null;

  const rows = getVisibleSpotlightRows(locale, now);
  if (!rows.length) return null;

  const c = COPY[locale];
  const headline = homeSpotlightHeadline(locale, now);
  const showFeatured = today <= "2026-12-12";

  return (
    <>
      <section
        className="w-full border-b border-gold/30 bg-[#090c14]"
        data-home-spotlight-dec10-17="2026"
        data-date-bound-wrap=""
        aria-label={headline}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-5 text-center sm:py-6">
          <HomeSpotlightHeadline
            locale={locale}
            initial={headline}
            className="font-serif text-lg font-bold leading-snug tracking-wide text-gold sm:text-xl"
          />
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream-muted sm:text-base">
            {c.lead}
          </p>
          {showFeatured ? (
            <DateBound throughYmd="2026-12-12">
              <FeaturedCard locale={locale} c={c} />
            </DateBound>
          ) : null}
          <ul
            className="mx-auto mt-5 max-w-xl space-y-3 text-left text-sm text-cream sm:text-base"
            aria-label={c.agendaAria}
          >
            {rows.map((row) => (
              <li
                key={row.href + row.line}
                data-through-ymd={row.throughYmd}
                {...(row.fromYmd ? { "data-from-ymd": row.fromYmd } : {})}
                className="rounded-md border border-gold/25 bg-pub-burgundy-deep/60 px-4 py-3 leading-snug"
              >
                <p className="font-semibold">{row.line}</p>
                <p className="mt-2">
                  <Link href={row.href} className="text-gold underline">
                    {row.label}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link href={c.moreHref} className="text-sm text-gold underline">
              {c.more}
            </Link>
          </p>
          <p className="mt-4">
            <DirectionsButton locale={locale} />
          </p>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HOME_SPOTLIGHT_GATE_SCRIPT }} />
    </>
  );
}

function FeaturedCard({
  locale,
  c,
}: {
  locale: "en" | "es";
  c: (typeof COPY)[typeof locale];
}) {
  return (
    <div className="mx-auto mt-5 max-w-xl rounded-lg border-2 border-gold/40 bg-pub-burgundy-deep/80 px-4 py-4 text-left sm:px-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{c.featuredLabel}</p>
      <p className="mt-2 font-serif text-base font-bold text-cream sm:text-lg">{c.featuredTitle}</p>
      <p className="mt-3">
        <Link href={c.featuredHref} className="text-gold underline" hrefLang={locale}>
          {c.featuredCta}
        </Link>
        {locale === "en" ? (
          <>
            {" · "}
            <Link
              href="/es/noticias/sabado-12-diciembre-rugby-premier-sol"
              hrefLang="es"
              className="text-gold underline"
            >
              Español
            </Link>
          </>
        ) : (
          <>
            {" · "}
            <Link
              href="/news/saturday-12-december-rugby-premier-league-sol"
              hrefLang="en"
              className="text-gold underline"
            >
              English
            </Link>
          </>
        )}
      </p>
    </div>
  );
}