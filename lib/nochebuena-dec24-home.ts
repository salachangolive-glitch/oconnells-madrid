/** Nochebuena / Christmas Eve 2026 — home cover only (P0 Ovidio 11 Dec 2026). */
export const NOCHEBUENA_HOME_HIDE_MS = Date.parse("2026-12-25T06:00:00+01:00");

export const NOCHEBUENA_FLYER_SRC = {
  en: "/images/nochebuena-2026/nochebuena-oconnells-2026-flyer-en.webp",
  es: "/images/nochebuena-2026/nochebuena-oconnells-2026-flyer-es.webp",
} as const;

export function nochebuenaHomeActive(nowMs = Date.now()): boolean {
  return nowMs < NOCHEBUENA_HOME_HIDE_MS;
}

export const NOCHEBUENA_HOME_GATE_SCRIPT = `(function(){if(Date.now()>=${NOCHEBUENA_HOME_HIDE_MS}){var e=document.querySelectorAll("[data-home-nochebuena-2026='1']");for(var i=0;i<e.length;i++){e[i].style.display="none";e[i].setAttribute("hidden","")}}})();`;