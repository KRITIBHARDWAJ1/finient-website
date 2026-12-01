"use client";

/**
 * Homepage hero film: decorative, always muted, looping, inline, no controls.
 *
 * Loading: the poster (a still of the first frame) is all the page needs at
 * first paint. The video itself has preload="none" and starts only after the
 * page has finished loading, so it never competes with the hero text, fonts
 * or the Sample MIS card.
 *
 * Playback only starts when all of these hold, otherwise the poster stays:
 * - the visitor has not asked for reduced motion (checked live, so turning
 *   the setting on pauses the film);
 * - the browser has not asked to save data;
 * - the film is on screen (it pauses when scrolled away);
 * - the browser allows muted autoplay (a refused play() keeps the poster).
 * Without JavaScript the poster is shown.
 *
 * The file is served exactly as supplied: the Veo watermark and the embedded
 * content credentials stay intact, and nothing is drawn over the frame.
 */
import { useEffect, useRef } from "react";

export function HeroVideo({
  src,
  poster,
  width,
  height,
  className = "",
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Belt and braces: never play with sound, whatever the markup says.
    video.muted = true;
    video.defaultMuted = true;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    let onScreen = false;
    let pageLoaded = document.readyState === "complete";

    const sync = () => {
      if (!pageLoaded || !onScreen || reducedMotion.matches || saveData) {
        if (!video.paused) video.pause();
        return;
      }
      video.muted = true;
      if (video.paused) video.play().catch(() => {}); // autoplay refused: the poster stays
    };

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting);
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);

    const onLoad = () => {
      pageLoaded = true;
      sync();
    };
    if (!pageLoaded) window.addEventListener("load", onLoad, { once: true });
    reducedMotion.addEventListener("change", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", onLoad);
      reducedMotion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
