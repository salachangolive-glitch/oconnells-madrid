import Link from "next/link";
import { DateBound } from "@/components/DateBound";

/** Owner-approved New Year's Eve poster. Auto-hides after 31 Dec 2026 (Madrid). */
export const NOCHEVIEJA_POSTER = "/images/nochevieja-2026/nochevieja-2026-premium-web.webp";

export const NOCHEVIEJA_POSTER_ALT = {
  en: "Illustration for New Year's Eve: 31 December, Madrid Sol, open until late",
  es: "Ilustración de Nochevieja: 31 de diciembre, Madrid Sol, abiertos hasta la madrugada",
} as const;

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=O%27Connell+St+Calle+de+Espoz+y+Mina+7+28012+Madrid&query_place_id=ChIJLdKNhYAoQg0RSYjRwIO4dZQ";

const COPY = {
  en: {
    eyebrow: "Next event at O'Connell St",
    title: "New Year's Eve near Sol",
    date: "Thursday 31 December 2026",
    location: "Calle de Espoz y Mina, 7 · less than a minute from Sol",
    text: "Meet your friends before or after the chimes. Plan your way around Sol and back with our practical guide.",
    href: "/news/new-years-eve-sol-practical-guide",
    guide: "Read the New Year's Eve guide →",
    directions: "Get directions",
  },
  es: {
    eyebrow: "Próxima cita en O'Connell St",
    title: "Nochevieja junto a Sol",
    date: "jueves 31 de diciembre de 2026",
    location: "Calle de Espoz y Mina, 7 · a menos de un minuto de Sol",
    text: "Queda con tus amigos antes o después de las campanadas. Organiza cómo moverte por Sol y la vuelta con nuestra guía práctica.",
    href: "/es/noticias/nochevieja-sol-guia-practica",
    guide: "Lee la guía de Nochevieja →",
    directions: "Cómo llegar",
  },
} as const;

export function HomeNocheviejaDec31Block({ locale }: { locale: "en" | "es" }) {
  const c = COPY[locale];
  return (
    <div data-date-bound-wrap="">
      <DateBound throughYmd="2026-12-31">
        <section
          id="nochevieja"
          className="w-full border-b border-gold/30 bg-[#04170f]"
          data-home-nochevieja-2026="1"
          aria-labelledby="home-nochevieja-title"
        >
          <div className="mx-auto grid w-full max-w-5xl items-center gap-4 px-4 py-4 sm:px-6 md:grid-cols-[3fr_2fr] md:gap-6 md:py-6">
            <div className="text-center md:col-start-2 md:row-start-1 md:self-end md:text-left">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gold">{c.eyebrow}</p>
              <h2 id="home-nochevieja-title" className="font-serif text-2xl font-bold leading-tight text-cream sm:text-3xl">
                {c.title}
              </h2>
            </div>
            <Link href={c.href} className="block min-w-0 md:col-start-1 md:row-span-2 md:row-start-1">
              <img
                src={NOCHEVIEJA_POSTER}
                width={1600}
                height={900}
                decoding="async"
                fetchPriority="high"
                alt={NOCHEVIEJA_POSTER_ALT[locale]}
                className="block h-auto w-full rounded-lg border border-gold/30 object-contain"
                style={{ aspectRatio: "16 / 9" }}
              />
            </Link>
            <div className="text-center md:col-start-2 md:row-start-2 md:self-start md:text-left">
              <p className="font-semibold text-gold">
                <time dateTime="2026-12-31">{c.date}</time>
              </p>
              <p className="mt-1 text-sm text-cream sm:text-base">{c.location}</p>
              <p className="mt-2 hidden text-sm leading-relaxed text-cream-muted sm:block">{c.text}</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center md:flex-col">
                <Link
                  href={c.href}
                  className="inline-flex items-center justify-center rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-[#04170f] hover:opacity-90"
                >
                  {c.guide}
                </Link>
                <a
                  href={MAPS}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="directions"
                  className="inline-flex items-center justify-center rounded-md border border-gold/60 bg-pub-green px-4 py-2.5 text-sm font-semibold text-cream hover:bg-pub-green-light"
                >
                  {c.directions}
                </a>
              </div>
            </div>
          </div>
        </section>
      </DateBound>
    </div>
  );
}
