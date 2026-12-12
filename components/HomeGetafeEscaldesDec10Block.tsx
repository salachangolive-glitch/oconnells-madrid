import { agendaBuildNow, madridTodayYmd } from "@/lib/fixtures";
import { GETAFE_INTER_ESCALDES } from "@/lib/articles/getafe-inter-escaldes-dec10";

const SHOW_UNTIL_YMD = "2026-12-10";
/** After Conference League kick-off (18:45 Madrid); hero off once the match is over. */
const HIDE_FROM_MS = Date.parse("2026-12-10T21:15:00+01:00");
const HIDE_SCRIPT = `(function(){if(Date.now()>=${HIDE_FROM_MS}){var e=document.querySelectorAll("[data-home-getafe-escaldes='2026-12-10']");for(var i=0;i<e.length;i++){e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;

const COPY = {
  en: {
    title: "Getafe v Inter Club d'Escaldes · Thu 10 Dec · 18:45 · Conference League",
    line: "Conference League at the Coliseum — meeting point and live on our screens near Sol.",
    href: GETAFE_INTER_ESCALDES.paths.ca,
    hrefLang: "ca",
    label: "Punt de trobada (català)",
  },
  es: {
    title: "Getafe–Inter Club d'Escaldes · jue 10 dic · 18:45 · Conference League",
    line: "Conference League en el Coliseum — punto de encuentro y en directo en nuestras pantallas junto a Sol.",
    href: GETAFE_INTER_ESCALDES.paths.es,
    hrefLang: "es",
    label: "Guía del partido",
  },
} as const;

export function HomeGetafeEscaldesDec10Block({ locale }: { locale: "en" | "es" }) {
  const today = madridTodayYmd(agendaBuildNow());
  if (today > SHOW_UNTIL_YMD) return null;
  if (Date.now() >= HIDE_FROM_MS) return null;
  const c = COPY[locale];
  return (
    <>
      <aside
        className="mx-auto mb-8 max-w-2xl rounded-lg border-2 border-gold bg-pub-burgundy-deep p-5 shadow-[0_0_0_1px_rgba(212,175,55,0.25)] sm:p-6"
        data-home-getafe-escaldes="2026-12-10"
        aria-label={c.title}
        suppressHydrationWarning
      >
        <h2 className="font-serif text-xl font-bold leading-snug text-gold sm:text-2xl">{c.title}</h2>
        <p className="mt-3 text-sm leading-snug text-cream sm:text-base">{c.line}</p>
        <p className="mt-4">
          <a
            href={c.href}
            hrefLang={c.hrefLang}
            className="text-sm text-gold underline hover:text-cream"
          >
            {c.label} →
          </a>
        </p>
      </aside>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HIDE_SCRIPT }} />
    </>
  );
}