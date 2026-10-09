"use client";

import { useEffect, useRef, useState } from "react";
import { VIDEO } from "@/content/summit";

const CONTROL =
  "liquid-glass flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-paper transition-transform duration-300 hover:-translate-y-px focus-visible:outline-offset-[3px] focus-visible:[outline:2px_solid_var(--color-acid)]";

// Full-width aftermovie. Autoplays muted on loop; visitors can pause and turn the sound on.
// With prefers-reduced-motion it starts paused on the poster.
export default function SummitVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (video && window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
  }, []);

  if (!VIDEO.src) return null;

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.paused) void video.play();
  }

  return (
    <section id="video" aria-label={VIDEO.title} className="relative">
      <div className="relative aspect-video max-h-[100svh] w-full overflow-hidden bg-void">
        <video
          ref={videoRef}
          src={VIDEO.src}
          poster={VIDEO.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {VIDEO.title}
        </video>

        <div className="absolute bottom-[clamp(14px,2.4vw,28px)] right-[clamp(20px,4vw,40px)] flex gap-3">
          <button type="button" className={CONTROL} onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7L8 5Z" />}
            </svg>
          </button>
          <button type="button" className={CONTROL} onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-[18px] w-[18px]">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="none" />
              {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
