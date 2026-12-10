/** Fury v Joshua videoflyer — home cover only; hidden from Sat 12 Dec 2026 06:00 (Madrid). */
export const FURY_JOSHUA_HOME_HIDE_MS = Date.parse("2026-12-12T06:00:00+01:00");

export const FURY_JOSHUA_VIDEO_SRC =
  "/videos/fury-joshua-dec11-2026/oconnells-fury-joshua-2026-12-11-h264.mp4";

export const FURY_JOSHUA_POSTER_SRC =
  "/videos/fury-joshua-dec11-2026/oconnells-fury-joshua-2026-12-11-poster.webp";

export function furyJoshuaHomeVideoActive(nowMs = Date.now()): boolean {
  return nowMs < FURY_JOSHUA_HOME_HIDE_MS;
}

export const FURY_JOSHUA_HOME_GATE_SCRIPT = `(function(){if(Date.now()>=${FURY_JOSHUA_HOME_HIDE_MS}){var e=document.querySelectorAll("[data-home-fury-joshua-dec11='2026']");for(var i=0;i<e.length;i++){var v=e[i].querySelector("video");if(v){v.pause();}e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;