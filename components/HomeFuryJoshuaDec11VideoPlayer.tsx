"use client";

import { useEffect, useRef, useState } from "react";
import {
  FURY_JOSHUA_POSTER_SRC,
  FURY_JOSHUA_VIDEO_SRC,
} from "@/lib/fury-joshua-home-video";

function videoShowsFrames(v: HTMLVideoElement): boolean {
  return v.currentTime > 0 && v.videoWidth > 0;
}

export function HomeFuryJoshuaDec11VideoPlayer({ videoAria }: { videoAria: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [posterVisible, setPosterVisible] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    v.muted = true;

    const hidePosterIfPlaying = () => {
      if (videoShowsFrames(v)) setPosterVisible(false);
    };

    const onError = () => {
      setPosterVisible(true);
    };

    v.addEventListener("timeupdate", hidePosterIfPlaying);
    v.addEventListener("playing", hidePosterIfPlaying);
    v.addEventListener("loadeddata", hidePosterIfPlaying);
    v.addEventListener("canplay", hidePosterIfPlaying);
    v.addEventListener("error", onError);

    void v.play().catch(() => {
      setPosterVisible(true);
    });

    return () => {
      v.removeEventListener("timeupdate", hidePosterIfPlaying);
      v.removeEventListener("playing", hidePosterIfPlaying);
      v.removeEventListener("loadeddata", hidePosterIfPlaying);
      v.removeEventListener("canplay", hidePosterIfPlaying);
      v.removeEventListener("error", onError);
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden" data-home-fury-joshua-video-wrap>
      {posterVisible ? (
        <img
          src={FURY_JOSHUA_POSTER_SRC}
          alt=""
          width={512}
          height={576}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 z-10 block h-full w-full object-contain object-center"
          data-home-fury-joshua-poster
          aria-hidden
        />
      ) : null}
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 block h-full w-full object-contain object-center"
        autoPlay
        loop
        playsInline
        muted
        preload="auto"
        aria-label={videoAria}
        data-home-fury-joshua-video
      >
        <source src={FURY_JOSHUA_VIDEO_SRC} type="video/mp4" />
      </video>
    </div>
  );
}