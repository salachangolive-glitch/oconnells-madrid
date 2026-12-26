"use client";

import { useEffect, useRef, useState } from "react";

const AUDIO_SRC = "/audio/galway-pub-loop.mp3";

type Locale = "en" | "es" | "de";

/**
 * Optional pub music toggle (owner via DG, 23 Dec 2026, 22:06).
 * Off by default. No <audio> element and no Audio object exists until the visitor
 * taps the button, so 0 bytes of the .mp3 are downloaded on page load.
 * The first tap creates `new Audio(...)` and calls play() synchronously inside
 * the click handler (required by iOS Safari).
 * Track: "Galway" by Kevin MacLeod (incompetech.com), CC BY 4.0 — credit in the footer.
 */
export function PubMusicToggle({ locale = "en" }: { locale?: Locale }) {
  const isEs = locale === "es";
  const offLabel = isEs ? "Música pub" : "Pub music";
  const onLabel = isEs ? "Silenciar" : "Mute";
  const offAria = isEs ? "Activar música de pub" : "Turn on pub music";
  const onAria = isEs ? "Silenciar música de pub" : "Mute pub music";

  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  function onClick() {
    const current = audioRef.current;
    if (current && !current.paused) {
      current.pause();
      setPlaying(false);
      return;
    }
    let audio = current;
    if (!audio) {
      // Lazy: the Audio object (and the .mp3 request) is only created on this first tap.
      audio = new Audio(AUDIO_SRC);
      audio.loop = true;
      audio.preload = "auto";
      audio.addEventListener("pause", () => setPlaying(false));
      audio.addEventListener("play", () => setPlaying(true));
      audioRef.current = audio;
    }
    audio.loop = true;
    audio.volume = 0.35;
    // Synchronous call inside the user gesture (iOS Safari requirement).
    const p = audio.play();
    setPlaying(true);
    if (p && typeof p.catch === "function") {
      p.catch(() => setPlaying(false));
    }
  }

  // Stop playback and release the media when leaving the page.
  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        audioRef.current = null;
      }
    };
  }, []);

  // Placement: never cover the sticky CTA bar, the cookie banner or native video controls.
  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const root = document.documentElement;
    let raf = 0;
    const place = () => {
      raf = 0;
      const vh = window.innerHeight;
      let bottom = 18;
      const sticky = document.querySelector<HTMLElement>("nav.fixed.bottom-0");
      let stickyTop = vh;
      if (sticky) {
        const sr = sticky.getBoundingClientRect();
        if (getComputedStyle(sticky).display !== "none" && sr.height > 0) {
          stickyTop = sr.top;
          bottom = Math.max(bottom, vh - sr.top + 10);
        }
      }
      if (window.innerWidth < 900) {
        const btnH = btn.offsetHeight || 36;
        const btnW = btn.offsetWidth || 120;
        const bRight = window.innerWidth - 12;
        const bLeft = bRight - btnW;
        document.querySelectorAll<HTMLVideoElement>("video[controls]").forEach((v) => {
          const vr = v.getBoundingClientRect();
          if (vr.width === 0 || vr.bottom < 0 || vr.top > vh) return;
          if (vr.right <= bLeft || vr.left >= bRight) return;
          const visBottom = Math.min(vr.bottom, stickyTop);
          const ctrlTop = visBottom - 100;
          const btnBottom = vh - bottom;
          const btnTop = btnBottom - btnH;
          if (btnBottom > vr.top && btnTop < visBottom && btnBottom > ctrlTop) {
            bottom = Math.max(bottom, vh - ctrlTop + 8);
          }
        });
      }
      const banner = document.querySelector<HTMLElement>("[data-cookie-banner]");
      if (banner) {
        const br = banner.getBoundingClientRect();
        if (br.height > 0) bottom = Math.max(bottom, vh - br.top + 10);
      }
      root.style.setProperty("--pub-music-bottom", Math.round(bottom) + "px");
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(place);
    };
    place();
    window.addEventListener("resize", schedule);
    window.addEventListener("orientationchange", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "style", "class"] });
    const t = window.setTimeout(place, 300);
    return () => {
      window.removeEventListener("resize", schedule);
      window.removeEventListener("orientationchange", schedule);
      window.removeEventListener("scroll", schedule);
      mo.disconnect();
      window.clearTimeout(t);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      ref={btnRef}
      type="button"
      className={"pub-music-toggle" + (playing ? " is-playing" : "")}
      data-pub-music-toggle=""
      aria-pressed={playing}
      aria-label={playing ? onAria : offAria}
      onClick={onClick}
    >
      {playing ? (
        <svg className="pub-music-toggle__icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4-2.7-2.7z" />
        </svg>
      ) : (
        <svg className="pub-music-toggle__icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
        </svg>
      )}
      <span data-pub-music-label="">{playing ? onLabel : offLabel}</span>
    </button>
  );
}
