import Link from "next/link";
import { getVisibleComingUp } from "@/lib/home-coming-up";

type Locale = "en" | "es";

const HEADING: Record<Locale, string> = {
  en: "Upcoming matches",
  es: "Próximos partidos",
};

const INTRO: Record<Locale, { before: string; link: string; after: string; href: string }> = {
  en: {
    before: "A few of the next fixtures already listed on ",
    link: "What's On",
    after: " — times as confirmed on the agenda.",
    href: "/whats-on",
  },
  es: {
    before: "Algunos de los próximos partidos que ya están en la ",
    link: "Agenda",
    after: " — horarios según lo confirmado allí.",
    href: "/es/whats-on",
  },
};

const AGENDA: Record<Locale, { href: string; label: string }> = {
  en: { href: "/whats-on", label: "See the full agenda" },
  es: { href: "/es/whats-on", label: "Ver la agenda completa" },
};

export function HomeComingUp({ locale }: { locale: Locale }) {
  const items = getVisibleComingUp(locale);
  if (!items.length) return null;

  const intro = INTRO[locale];
  const agenda = AGENDA[locale];

  return (
    <section
      className="mb-12 max-w-2xl"
      aria-labelledby="home-coming-up"
      data-date-bound-wrap=""
    >
      <h2
        id="home-coming-up"
        className="font-serif text-xl font-bold text-cream"
      >
        {HEADING[locale]}
      </h2>
      <div className="pub-rule my-3" />
      <p className="mb-4 text-sm text-cream-muted sm:text-base">
        {intro.before}
        <Link href={intro.href} className="text-gold underline hover:text-cream">
          {intro.link}
        </Link>
        {intro.after}
      </p>
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.id}
            data-through-ymd={item.hideAfterYmd}
            className="text-sm text-cream-muted sm:text-base"
          >
            <p>{item.detail}</p>
            <p className="mt-1">
              <Link href={item.href} className="text-gold underline hover:text-cream">
                {item.label} →
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">
        <Link href={agenda.href} className="text-gold underline hover:text-cream">
          {agenda.label} →
        </Link>
      </p>
    </section>
  );
}
