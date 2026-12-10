"use client";

import { useEffect, useRef } from "react";
import { FURY_JOSHUA_VIDEO_SRC } from "@/lib/fury-joshua-home-video";

export function HomeFuryJoshuaDec11VideoPlayer({ videoAria }: { videoAria: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    void v.play().then(() => {
      v.muted = false;
      void v.play().catch(() => {
        v.muted = true;
      });
    });
  }, []);

  return (
    <video
      ref={videoRef}
      className="block h-full w-full object-contain object-center"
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
  );
}