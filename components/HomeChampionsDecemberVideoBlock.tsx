import { HomeChampionsDecemberVideoPlayer } from "@/components/HomeChampionsDecemberVideoPlayer";
import { agendaBuildNow } from "@/lib/fixtures";
import { UCL_HOME_HIDE_MS } from "@/lib/home-champions-dec7-13";

const HIDE_SCRIPT = `(function(){if(Date.now()>=${UCL_HOME_HIDE_MS}){var e=document.querySelectorAll("[data-home-champions-dec-video-wrap='2026-12']");for(var i=0;i<e.length;i++){var v=e[i].querySelector("video");if(v){v.pause();}e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;

const COPY = {
  en: {
    videoAria:
      "Video: UEFA Champions League at O'Connell St near Puerta del Sol, December 2026",
    sectionAria: "Champions League video",
  },
  es: {
    videoAria:
      "Vídeo: UEFA Champions League en O'Connell St junto a Puerta del Sol, diciembre de 2026",
    sectionAria: "Vídeo Champions League",
  },
} as const;

/** Champions League MP4 hero — visible from deploy; sits under Barça until Barça hides 2 Dec 23:30 Madrid. */
export function HomeChampionsDecemberVideoBlock({ locale }: { locale: "en" | "es" }) {
  if (agendaBuildNow().getTime() >= UCL_HOME_HIDE_MS) return null;
  const c = COPY[locale];
  return (
    <>
      <section
        className="w-full border-b border-gold/30 bg-[#090c14]"
        data-home-champions-dec-video-wrap="2026-12"
        aria-label={c.sectionAria}
        suppressHydrationWarning
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-4 sm:py-5">
          <div className="mx-auto aspect-[736/384] w-full max-w-3xl">
            <HomeChampionsDecemberVideoPlayer videoAria={c.videoAria} />
          </div>
        </div>
      </section>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HIDE_SCRIPT }} />
    </>
  );
}