"use client";

import { useEffect, useRef } from "react";

const VIDEO_SRC = "/videos/champions-diciembre/champions-diciembre.mp4";
const POSTER = "/videos/champions-diciembre/champions-diciembre-poster.webp";

export function HomeChampionsDecemberVideoPlayer({ videoAria }: { videoAria: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    const attempt = () => {
      void v.play().catch(() => {
        v.muted = true;
        void v.play().catch(() => {});
      });
    };
    attempt();
  }, []);

  return (
    <div className="relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={POSTER}
        alt=""
        width={736}
        height={384}
        className="hidden h-full w-full object-contain object-center motion-reduce:block"
      />
      <video
        ref={videoRef}
        className="block h-full w-full object-contain object-center motion-reduce:hidden"
        autoPlay
        loop
        playsInline
        preload="auto"
        poster={POSTER}
        width={736}
        height={384}
        aria-label={videoAria}
        data-home-champions-dec-video
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
    </div>
  );
}