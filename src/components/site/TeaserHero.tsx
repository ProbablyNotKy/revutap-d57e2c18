import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

const SRC = "/video/revutap-teaser.mp4";
const POSTER = "/video/revutap-teaser-poster.jpg";

const glassBtn =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

const ease = "ease-[cubic-bezier(0.77,0,0.18,1)]";

/**
 * Full-screen cinematic teaser at the top of the home page. The site header floats over it
 * (see SiteLayout), so the section is pulled up under the header with a negative margin.
 * - Opens like a film: black curtains part into a letterbox, the picture fades up with a slow push-in.
 * - Autoplays muted (browsers only allow muted autoplay); "Sound on" brings in the audio.
 * - When the teaser ends on the logo, the letterbox opens fully and the title reveals word by word.
 * The video is the team's own teaser, cropped to 16:9 and compressed to about 2.3 MB.
 */
export function TeaserHero() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState(0);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setMobile(mq.matches);
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener("change", onChange);

    const v = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (v && !reduced) {
      v.muted = true;
      v.play().catch(() => {
        // Autoplay blocked (e.g. low-power mode): show the first frame and the title straight away.
        setStarted(true);
        setRevealed(true);
      });
    } else {
      setStarted(true);
      setRevealed(true);
    }
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const play = (fromStart = false) => {
    const v = ref.current;
    if (!v) return;
    if (fromStart || v.ended) v.currentTime = 0;
    void v.play();
  };

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused || v.ended) play();
    else v.pause();
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && (v.paused || v.ended)) play();
  };

  // Desktop letterbox: closed before the film starts, cinematic bars while it plays, open at the end.
  const barHeight = !started ? "md:h-1/2" : revealed ? "md:h-0" : "md:h-[9vh]";
  const showTitle = revealed || mobile;
  const showCaption = playing && time > 0.4 && time < 3.6;

  return (
    <section data-dark-hero
      className="relative -mt-[65px] h-[100svh] min-h-[620px] overflow-hidden bg-black text-white"
      aria-label="RevuTAP teaser"
    >
      {/* Mobile: blurred, glowing backdrop from the film's first frame */}
      <img
        src={POSTER}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl md:hidden"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black md:hidden" />

      {/* The film */}
      <div className="absolute inset-x-0 top-[16%] aspect-video overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] md:inset-0 md:aspect-auto md:shadow-none">
        <video
          ref={ref}
          className={`h-full w-full object-cover ease-out ${
            started ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
          }`}
          style={{
            transitionProperty: "opacity, transform",
            transitionDuration: started ? "1800ms, 14000ms" : "0ms",
          }}
          src={SRC}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          aria-label="RevuTAP cinematic teaser"
          onPlaying={() => {
            setStarted(true);
            setPlaying(true);
            setRevealed(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setRevealed(true);
          }}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            setTime(v.currentTime);
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
        />

        {/* Mobile controls and progress sit on the film */}
        <Controls
          className="absolute bottom-3 right-3 md:hidden"
          playing={playing}
          muted={muted}
          onPlay={togglePlay}
          onReplay={() => play(true)}
          onSound={toggleSound}
        />
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10 md:hidden">
          <div className="h-full bg-star" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>

      {/* Atmosphere: vignette, film grain and a warm gold glow at the end */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.7)_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="film-grain" />
      </div>
      <div
        className={`pointer-events-none absolute -bottom-1/3 left-1/2 hidden h-2/3 w-2/3 -translate-x-1/2 rounded-full bg-star/20 blur-[120px] transition-opacity duration-[2000ms] md:block ${
          revealed ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Desktop letterbox curtains */}
      <div
        className={`absolute inset-x-0 top-0 hidden bg-black transition-[height] duration-[1600ms] md:block ${ease} ${barHeight}`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 hidden bg-black transition-[height] duration-[1600ms] md:block ${ease} ${barHeight}`}
      >
        <div
          className={`absolute inset-x-0 top-0 h-px bg-white/10 transition-opacity duration-700 ${
            revealed ? "opacity-0" : "opacity-100"
          }`}
        >
          <div
            className="h-full bg-gradient-to-r from-star/40 to-star shadow-[0_0_12px_var(--star)]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Opening title card */}
      <p
        className={`pointer-events-none absolute left-1/2 top-[14%] hidden -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.6em] text-white/80 transition-all duration-1000 md:block ${
          showCaption ? "translate-y-0 opacity-100 blur-0" : "translate-y-1 opacity-0 blur-sm"
        }`}
      >
        A RevuTAP film
      </p>

      {/* Desktop controls */}
      <Controls
        className={`absolute right-10 z-10 hidden transition-[bottom] duration-[1600ms] md:flex ${ease} ${
          revealed ? "bottom-14" : "bottom-[calc(9vh+1.5rem)]"
        }`}
        playing={playing}
        muted={muted}
        onPlay={togglePlay}
        onReplay={() => play(true)}
        onSound={toggleSound}
      />

      {/* Title */}
      <div className="absolute inset-x-0 bottom-0 z-[5] px-6 pb-16 md:px-10 md:pb-14">
        <div className="mx-auto max-w-6xl">
          <p
            className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.45em] text-white/70 transition-opacity duration-1000 ${
              showTitle ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="h-px w-10 bg-star" />
            Business e-Portfolio · UMS 2026
          </p>
          <h1 className="mt-4 max-w-4xl text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            {["Five", "stars,", "one", "tap", "away."].map((w, i) => (
              <span
                key={w}
                className={`mr-[0.25em] inline-block transition-all duration-[1100ms] ease-out ${
                  i >= 2
                    ? "bg-gradient-to-br from-[#FFE08A] via-star to-[#E09A00] bg-clip-text text-transparent"
                    : ""
                } ${showTitle ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-md"}`}
                style={{ transitionDelay: showTitle ? `${250 + i * 130}ms` : "0ms" }}
              >
                {w}
              </span>
            ))}
          </h1>
          <div
            className={`mt-7 flex flex-col gap-3 transition-all duration-1000 sm:flex-row sm:items-center ${
              showTitle
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: showTitle ? "1000ms" : "0ms" }}
          >
            <a
              href="#intro"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-black transition hover:bg-star"
            >
              Explore the report
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/achievements"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/10"
            >
              See our results
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Controls({
  className,
  playing,
  muted,
  onPlay,
  onReplay,
  onSound,
}: {
  className: string;
  playing: boolean;
  muted: boolean;
  onPlay: () => void;
  onReplay: () => void;
  onSound: () => void;
}) {
  return (
    <div className={`flex gap-2 ${className}`}>
      <button
        type="button"
        onClick={onPlay}
        className={glassBtn}
        aria-label={playing ? "Pause teaser" : "Play teaser"}
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-white" />}
      </button>
      <button type="button" onClick={onReplay} className={glassBtn} aria-label="Replay teaser">
        <RotateCcw className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onSound}
        className={`${glassBtn} w-auto gap-2.5 px-4 text-sm font-semibold`}
        aria-label={muted ? "Turn sound on" : "Mute"}
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        <span className="hidden sm:inline">{muted ? "Sound on" : "Sound off"}</span>
        <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`w-[2px] rounded-full bg-star ${muted || !playing ? "h-[3px]" : "animate-eq"}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </span>
      </button>
    </div>
  );
}
