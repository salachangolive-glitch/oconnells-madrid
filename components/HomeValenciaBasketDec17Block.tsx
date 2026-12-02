import { agendaBuildNow, madridTodayYmd } from "@/lib/fixtures";
import { MAPS_URL } from "@/lib/venue";

/** T−14: visible from Wed 3 Dec until after the game (Madrid). */
const SHOW_FROM_YMD = "2026-12-03";
const SHOW_UNTIL_YMD = "2026-12-17";
const HIDE_FROM_MS = Date.parse("2026-12-18T00:00:00+01:00");
const HIDE_SCRIPT = `(function(){var t=Date.now(),on=t<${HIDE_FROM_MS};var e=document.querySelectorAll("[data-home-valencia-basket='2026-12-17']");for(var i=0;i<e.length;i++){if(on&&t>=Date.parse("2026-12-03T00:00:00+01:00")){e[i].style.display="";e[i].removeAttribute("hidden")}else{e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;

const COPY = {
  en: {
    title: "Real Madrid v Valencia Basket · Thu 17 Dec · 19:45 · Movistar Arena",
    line: "EuroLeague — meeting point before and after the game, and live on our screens near Sol.",
    route: "Get directions",
  },
  es: {
    title: "Real Madrid–Valencia Basket · jue 17 dic · 19:45 · Movistar Arena",
    line: "Euroliga — punto de encuentro antes y después, y en directo en nuestras pantallas junto a Sol.",
    route: "Cómo llegar",
  },
} as const;

export function HomeValenciaBasketDec17Block({ locale }: { locale: "en" | "es" }) {
  const today = madridTodayYmd(agendaBuildNow());
  if (today < SHOW_FROM_YMD) return null;
  if (today > SHOW_UNTIL_YMD) return null;
  if (Date.now() >= HIDE_FROM_MS) return null;
  const c = COPY[locale];
  return (
    <>
      <aside
        className="mx-auto mb-8 max-w-2xl rounded-lg border-2 border-gold bg-pub-burgundy-deep p-5 shadow-[0_0_0_1px_rgba(212,175,55,0.25)] sm:p-6"
        data-home-valencia-basket="2026-12-17"
        aria-label={c.title}
        suppressHydrationWarning
      >
        <h2 className="font-serif text-xl font-bold leading-snug text-gold sm:text-2xl">{c.title}</h2>
        <p className="mt-3 text-sm leading-snug text-cream sm:text-base">{c.line}</p>
        <p className="mt-4">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            data-oc-directions="button"
            className="inline-flex items-center justify-center rounded-md bg-pub-green px-5 py-2.5 text-sm font-semibold text-cream hover:bg-pub-green-light"
          >
            {c.route}
          </a>
        </p>
      </aside>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HIDE_SCRIPT }} />
    </>
  );
}