"use client";

/**
 * Hero film box: the poster (first paint, and the likely LCP on phones), the
 * film over it once it plays, then the overlays passed as children (tint,
 * shade, intro cover). Poster and film drift together while the film plays.
 *
 * The film is decorative: muted, looping, inline, no controls, hidden from
 * assistive technology. Its source is only attached when the visitor has not
 * asked for reduced motion or Save-Data, so those visitors download no video
 * at all and keep the poster. Phones get the 960px encode. Playback pauses
 * when the hero is scrolled off screen, and when reduced motion is switched on.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersSaveData } from "@/lib/motion/gsap";

const PHONE = "(max-width: 767px)";

export function HeroFilm({
  desktopSrc,
  mobileSrc,
  poster,
  className = "",
  children,
}: {
  desktopSrc: string;
  mobileSrc: string;
  poster: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    const video = videoRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!box || !video || reducedMotion.matches || prefersSaveData()) return;

    video.muted = true;
    video.src = window.matchMedia(PHONE).matches ? mobileSrc : desktopSrc;

    let onScreen = false;
    const sync = () => {
      if (onScreen && !reducedMotion.matches) video.play().catch(() => {}); // autoplay refused: the poster stays
      else video.pause();
    };
    const observer = new IntersectionObserver((entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      sync();
    });
    observer.observe(box);
    const onPlaying = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    reducedMotion.addEventListener("change", sync);

    return () => {
      observer.disconnect();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      reducedMotion.removeEventListener("change", sync);
      video.pause();
    };
  }, [desktopSrc, mobileSrc]);

  return (
    <div ref={boxRef} data-playing={playing || undefined} className={`hero-film overflow-hidden ${className}`}>
      <div className="hero-film-media absolute inset-0">
        {poster}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>
      {children}
    </div>
  );
}
