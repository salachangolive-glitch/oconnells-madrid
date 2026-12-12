import { agendaBuildNow } from "@/lib/fixtures";
import { DirectionsButton } from "@/components/HowToGetHere";
import { HomeFuryJoshuaDec11VideoPlayer } from "@/components/HomeFuryJoshuaDec11VideoPlayer";
import {
  FURY_JOSHUA_HOME_GATE_SCRIPT,
  FURY_JOSHUA_HOME_HIDE_MS,
  furyJoshuaHomeVideoActive,
} from "@/lib/fury-joshua-home-video";

const COPY = {
  en: {
    headline: "FURY v JOSHUA — LIVE NEAR PUERTA DEL SOL",
    line:
      "Friday 11 December into Saturday 12 December: main card from midnight, the fight around 02:00 Madrid time. Live at O'Connell St, Espoz y Mina 7, by Puerta del Sol.",
    videoAria: "Videoflyer: Fury v Joshua, live at O'Connell St near Puerta del Sol",
    sectionAria: "Fury v Joshua live screening",
  },
  es: {
    headline: "FURY v JOSHUA — EN DIRECTO JUNTO A SOL",
    line:
      "Noche del viernes 11 al sábado 12 de diciembre: cartelera principal desde las 00:00 y combate hacia las 02:00, hora de Madrid. En directo en O'Connell St, Espoz y Mina 7, junto a Puerta del Sol.",
    videoAria: "Videoflyer: Fury v Joshua, en directo en O'Connell St junto a Sol",
    sectionAria: "Emisión en directo Fury v Joshua",
  },
} as const;

export function HomeFuryJoshuaDec11Block({ locale }: { locale: "en" | "es" }) {
  const now = agendaBuildNow();
  if (!furyJoshuaHomeVideoActive(now.getTime())) return null;
  if (now.getTime() >= FURY_JOSHUA_HOME_HIDE_MS) return null;
  const c = COPY[locale];
  return (
    <>
      <section
        className="w-full border-b border-gold/30 bg-[#090c14]"
        data-home-fury-joshua-dec11="2026"
        aria-label={c.sectionAria}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-4 sm:py-5">
          <div className="mx-auto aspect-[9/14] w-full max-w-md sm:max-w-lg lg:aspect-video lg:max-w-3xl">
            <HomeFuryJoshuaDec11VideoPlayer videoAria={c.videoAria} />
          </div>
          <div className="mx-auto mt-4 max-w-2xl text-center">
            <h2 className="font-serif text-lg font-bold leading-snug tracking-wide text-gold sm:text-xl">
              {c.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream-muted sm:text-base">{c.line}</p>
            <p className="mt-4">
              <DirectionsButton locale={locale} />
            </p>
          </div>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: FURY_JOSHUA_HOME_GATE_SCRIPT }} />
    </>
  );
}