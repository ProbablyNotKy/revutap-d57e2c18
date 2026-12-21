import { useEffect, useRef, useState } from "react";
import { ChevronDown, Pause, Play, RotateCcw, Star, Volume2, VolumeX } from "lucide-react";

const SRC = "/video/revutap-teaser.mp4";
const POSTER = "/video/revutap-teaser-poster.jpg";

const ctrl =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

/**
 * Full-width cinematic teaser at the top of the home page.
 * Autoplays muted (browsers only allow muted autoplay), with sound, pause and replay controls.
 * The video is the team's own teaser, cropped from its letterbox to 16:9 and compressed (~2.3 MB).
 */
export function TeaserHero() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // Respect reduced-motion: show the poster and let the visitor press play.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    v.play().catch(() => setPlaying(false));
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && (v.paused || v.ended)) {
      if (v.ended) v.currentTime = 0;
      void v.play();
    }
  };

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.ended) {
      v.currentTime = 0;
      void v.play();
    } else if (v.paused) void v.play();
    else v.pause();
  };

  const replay = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    void v.play();
  };

  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="relative aspect-video w-full md:aspect-auto md:h-[calc(100svh-4.1rem)] md:min-h-[520px]">
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={SRC}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          aria-label="RevuTAP cinematic teaser video"
          onPlay={() => {
            setPlaying(true);
            setEnded(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setEnded(true);
          }}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
        />

        {/* Cinematic vignette and bottom fade into the page */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

        {/* Title, revealed once the teaser has played to its logo ending (desktop overlay) */}
        <div
          className={`absolute inset-x-0 bottom-0 hidden px-10 pb-14 transition-all duration-1000 md:block ${
            ended ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-6xl">
            <TeaserTitle />
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 right-4 flex gap-2 md:bottom-14 md:right-10">
          <button
            type="button"
            onClick={togglePlay}
            className={ctrl}
            aria-label={playing ? "Pause teaser" : "Play teaser"}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-white" />}
          </button>
          <button type="button" onClick={replay} className={ctrl} aria-label="Replay teaser">
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className={`${ctrl} w-auto gap-2 px-4 text-sm font-semibold`}
            aria-label={muted ? "Turn sound on" : "Mute"}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{muted ? "Sound on" : "Mute"}</span>
          </button>
        </div>

        {/* Progress line */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
          <div
            className="h-full bg-star transition-[width] duration-200 ease-linear"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <a
          href="#intro"
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce ${ended ? "hidden" : "hidden md:block"} text-white/70 transition hover:text-white`}
          aria-label="Scroll to the report"
        >
          <ChevronDown className="h-7 w-7" />
        </a>
      </div>

      {/* Mobile: title under the video */}
      <div className="px-6 py-8 md:hidden">
        <TeaserTitle />
      </div>
    </section>
  );
}

function TeaserTitle() {
  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
        <span className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-star text-star" />
          ))}
        </span>
        RevuTAP · Business e-Portfolio 2026
      </p>
      <h2 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
        Five stars, one tap away.
      </h2>
    </div>
  );
}
