import { agendaBuildNow, madridTodayYmd } from "@/lib/fixtures";
import { GBP_MAPS_CID_URL } from "@/lib/venue";

/** Owner 26 Nov 2026 00:30 Madrid — hide from Thu 3 Dec 00:00 (Europe/Madrid). */
const SHOW_UNTIL_YMD = "2026-12-02";
const HIDE_FROM_MS = Date.parse("2026-12-03T00:00:00+01:00");
const HIDE_SCRIPT = `(function(){if(Date.now()>=${HIDE_FROM_MS}){var e=document.querySelectorAll("[data-home-barca-atleti='2026-12-02']");for(var i=0;i<e.length;i++){var v=e[i].querySelector("video");if(v){v.pause();}e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;

const VIDEO_SRC = "/videos/barca-atletico-02dic/barcelona-atletico-02-12-2026.mp4";
const POSTER = "/videos/barca-atletico-02dic/barcelona-atletico-02-12-2026-poster.webp";

/** Owner-approved EN copy (29 Nov 2026) — do not use «Clásico». */
const COPY = {
  en: {
    headline: "FC BARCELONA vs ATLÉTICO MADRID — LIVE IN MADRID",
    when: "Wednesday, 2 December · 9:30 PM",
    body:
      "Watch the big game live near Puerta del Sol. Barcelona and Atlético Madrid fans are equally welcome! Join us before, during and after the match. No reservations required. First come, first served.",
    directions: "Get Directions",
    videoAria:
      "Video: FC Barcelona v Atlético Madrid, Wednesday 2 December 2026, live near Puerta del Sol",
    posterAlt:
      "FC Barcelona v Atlético Madrid — live near Puerta del Sol, Wednesday 2 December 2026",
  },
  es: {
    headline: "FC BARCELONA vs ATLÉTICO DE MADRID — EN DIRECTO EN MADRID",
    when: "Miércoles, 2 de diciembre · 21:30",
    body:
      "Vive el partido en directo junto a Puerta del Sol. Aficionados del Barça y del Atlético, todos bienvenidos. Venid antes, durante y después del partido. Sin reservas. Por orden de llegada.",
    directions: "Cómo llegar",
    videoAria:
      "Vídeo: FC Barcelona–Atlético de Madrid, miércoles 2 de diciembre de 2026, en directo junto a Sol",
    posterAlt:
      "FC Barcelona–Atlético de Madrid en directo junto a Sol, miércoles 2 de diciembre de 2026",
  },
} as const;

export function HomeBarcaAtleticoDec2Block({ locale }: { locale: "en" | "es" }) {
  const today = madridTodayYmd(agendaBuildNow());
  if (today > SHOW_UNTIL_YMD) return null;
  if (Date.now() >= HIDE_FROM_MS) return null;
  const c = COPY[locale];
  return (
    <>
      <section
        className="w-full border-b border-gold/30 bg-[#090c14]"
        data-home-barca-atleti="2026-12-02"
        aria-label={c.headline}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-5 text-center sm:py-6">
          <h2 className="font-serif text-lg font-bold leading-snug tracking-wide text-gold sm:text-xl">
            {c.headline}
          </h2>
          <p className="mt-2 text-sm font-semibold text-cream sm:text-base">{c.when}</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream-muted sm:text-base">
            {c.body}
          </p>
          <div className="mx-auto mt-5 aspect-[3/1] w-full max-w-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={POSTER}
              alt={c.posterAlt}
              width={960}
              height={320}
              className="hidden h-full w-full object-contain motion-reduce:block"
            />
            <video
              className="block h-full w-full object-contain object-center motion-reduce:hidden"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={POSTER}
              width={960}
              height={320}
              aria-label={c.videoAria}
            >
              <source src={VIDEO_SRC} type="video/mp4" />
            </video>
          </div>
          <p className="mt-5">
            <a
              href={GBP_MAPS_CID_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-event="directions"
              data-oc-directions="button"
              className="inline-flex items-center rounded-md bg-pub-green px-5 py-2.5 font-semibold text-cream hover:bg-pub-green-light"
            >
              {c.directions}
            </a>
          </p>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HIDE_SCRIPT }} />
    </>
  );
}