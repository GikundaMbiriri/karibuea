"use client";

import { useRef, useState } from "react";
import { FaPlay, FaVolumeMute, FaVolumeUp } from "react-icons/fa";

const VIDEO_SRC = "/videos/hero.mp4";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  async function handlePlayClick() {
    const video = videoRef.current;
    if (!video) return;

    // First interaction: unmute while keeping playback
    if (muted) {
      video.muted = false;
      setMuted(false);
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      return;
    }

    if (playing) {
      video.pause();
      setPlaying(false);
    } else {
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <section className="relative h-[64vh] min-h-[400px] w-full overflow-hidden bg-black sm:h-[74vh] sm:min-h-[520px]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/k1.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      <div
        className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
        aria-hidden
      />

      {/* Center play: unmute on first click, then toggles play/pause */}
      {(muted || !playing) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={muted ? "Play with sound" : "Play video"}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[#b90046] shadow-lg transition-transform hover:scale-105 sm:h-20 sm:w-20"
          >
            <FaPlay className="ml-1 h-6 w-6 sm:h-7 sm:w-7" aria-hidden />
          </button>
        </div>
      )}

      {/* Mute / unmute when sound is on or as a hint while muted */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute" : "Mute"}
        className="absolute bottom-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white transition-opacity hover:opacity-80 sm:bottom-6 sm:right-6"
      >
        {muted ? (
          <FaVolumeMute className="h-4 w-4" aria-hidden />
        ) : (
          <FaVolumeUp className="h-4 w-4" aria-hidden />
        )}
      </button>
    </section>
  );
}
