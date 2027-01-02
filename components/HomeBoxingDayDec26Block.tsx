import Link from "next/link";
import { DateBound } from "@/components/DateBound";

/** Compact Boxing Day flyer on the home cover, under NFL Christmas Day. Auto-hides after 26 Dec 2026 (Madrid). */

const COPY = {
  en: {
    aria: "Boxing Day Premier League at O'Connell St, Saturday 26 December",
    alt: "Premier League Boxing Day on screen at pub near Sol",
    eyebrow: "Next · Boxing Day Saturday 26 December",
    href: "/news/premier-league-boxing-day-saturday-26-december-sol",
  },
  es: {
    aria: "Premier League Boxing Day en O'Connell St, sábado 26 de diciembre",
    alt: "Premier League Boxing Day en pantalla en pub junto a Sol",
    eyebrow: "Siguiente · Boxing Day sábado 26 de diciembre",
    href: "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol",
  },
} as const;

export function HomeBoxingDayDec26Block({ locale }: { locale: "en" | "es" }) {
  const c = COPY[locale];
  return (
    <div data-date-bound-wrap="">
      <DateBound throughYmd="2026-12-26">
        <section
          className="w-full border-b border-gold/30 bg-[#04170f]"
          data-home-boxing-day-2026="1"
          aria-label={c.aria}
        >
          <div className="mx-auto w-full max-w-xl px-4 py-2 sm:px-6 sm:py-3">
            <p className="mb-1.5 text-center text-[11px] font-semibold tracking-wide text-gold sm:text-xs">
              {c.eyebrow}
            </p>
            <Link href={c.href} className="block">
              <img
                src="/images/boxing-day-2026-web.webp"
                width={1600}
                height={900}
                decoding="async"
                alt={c.alt}
                className="h-auto w-full rounded object-contain"
              />
            </Link>
          </div>
        </section>
      </DateBound>
    </div>
  );
}
