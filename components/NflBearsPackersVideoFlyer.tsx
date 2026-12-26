/** Owner order 23 Dec 2026 21:38 (via DG): official videoflyer replaces the static WebP poster for Chicago Bears vs Green Bay Packers, Friday 25 December 2026, 19:00 CET. */
export const NFL_BEARS_PACKERS_VIDEO_SRC = "/images/nfl-navidad-2026/bears-packers-videoflyer-25dic-web.mp4";
export const NFL_BEARS_PACKERS_VIDEO_POSTER = "/images/nfl-navidad-2026/bears-packers-videoflyer-25dic-poster.jpg";

const LABEL = {
  en: "NFL Christmas Day videoflyer: Chicago Bears vs Green Bay Packers, Friday 25 December 2026, 19:00 Madrid time, O'Connell St, Calle Espoz y Mina 7",
  es: "Videoflyer NFL día de Navidad: Chicago Bears vs Green Bay Packers, viernes 25 de diciembre de 2026, 19:00 hora de Madrid, O'Connell St, Calle Espoz y Mina 7",
} as const;

export function NflBearsPackersVideoFlyer({
  locale,
  className = "",
  homePoster = false,
}: {
  locale: "en" | "es";
  className?: string;
  homePoster?: boolean;
}) {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
      poster={NFL_BEARS_PACKERS_VIDEO_POSTER}
      width={736}
      height={384}
      aria-label={LABEL[locale]}
      title={LABEL[locale]}
      className={`block h-auto w-full rounded-md border border-gold/30 bg-black shadow-md ${className}`}
      style={{ width: "100%", aspectRatio: "736 / 384", objectFit: "contain", display: "block" }}
      data-nfl-bears-packers-videoflyer=""
      {...(homePoster ? { "data-home-nfl-bears-packers-poster": "" } : {})}
    >
      <source src={NFL_BEARS_PACKERS_VIDEO_SRC} type="video/mp4" />
    </video>
  );
}
