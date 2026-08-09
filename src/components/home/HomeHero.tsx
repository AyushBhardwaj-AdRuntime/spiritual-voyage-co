import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { media } from "@/data/media";

/**
 * Full-viewport hero. Desktop plays the looping film; mobile shows a still
 * frame from it (video backgrounds are heavy on mobile data).
 */
const VIDEO_SRC = media.heroVideo;

export function HomeHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const showVideo = isDesktop && VIDEO_SRC !== "";

  return (
    <section className="relative isolate flex min-h-screen items-end overflow-hidden bg-navy">
      <div className="absolute inset-0">
        {showVideo ? (
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={media.heroPoster}
            autoPlay
            loop
            muted={muted}
            playsInline
            preload="metadata"
            aria-label="Looping footage of the Haram in Makkah"
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={media.heroPoster}
            alt="The Haram in Makkah"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-navy via-navy/70 to-navy/40"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-40 pb-24 lg:px-10">
        <p
          className="eyebrow"
          style={{ animation: "soft-fade-in 1400ms ease-out 300ms both" }}
        >
          Makkah &amp; Madinah
        </p>
        <h1
          className="mt-8 max-w-3xl text-4xl leading-[1.1] text-cream sm:text-5xl lg:text-6xl"
          style={{ animation: "soft-fade-in 1600ms ease-out 500ms both" }}
        >
          Some journeys are not travelled. They are answered.
        </h1>
        <p
          className="mt-8 max-w-xl text-base leading-relaxed text-cream/75"
          style={{ animation: "soft-fade-in 1600ms ease-out 800ms both" }}
        >
          Guided Umrah and Ziyarah for pilgrims from every corner of the world, arranged so that
          nothing stands between you and the moment you arrive.
        </p>
        <div
          className="mt-12 flex flex-wrap items-center gap-6"
          style={{ animation: "soft-fade-in 1600ms ease-out 1100ms both" }}
        >
          <a href="#promise" className="btn-gold">
            Begin your journey
          </a>
          {showVideo && (
            <button
              type="button"
              onClick={() => setMuted((v) => !v)}
              aria-label={muted ? "Unmute background video" : "Mute background video"}
              className="inline-flex size-11 items-center justify-center border border-cream/30 text-cream transition-colors hover:border-gold hover:text-gold"
            >
              {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
