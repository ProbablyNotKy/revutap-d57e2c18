import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Full-screen dark Marketing opener. The minimalist line-art ad autoplays (muted, looping)
 * in a floating frame, in the same style as the Home teaser and Product hero.
 * The video is rendered from docs/ad/line-ad.html.
 */
export function MarketingHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 80);
    const v = videoRef.current;
    v?.play().catch(() => {});
    let raf = 0;
    const tick = () => {
      if (v && barRef.current && v.duration) {
        barRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, []);

  const rise = (delay: number) => ({
    className: `transition-all duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] ${
      shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-sm"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section data-dark-hero className="relative -mt-[65px] flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#05070d] px-5 pb-20 pt-[calc(65px+3vh)] text-white">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute left-1/2 top-[58%] h-[70vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B2A6B] opacity-60 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/2 top-[60%] h-[40vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-[#F6EBD9]/10 blur-[110px] [animation-duration:5s]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.8)_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="film-grain" />
      </div>

      <div className="relative w-full text-center">
        <p
          style={rise(0).style}
          className={`${rise(0).className} text-[11px] font-semibold uppercase tracking-[0.5em] text-star`}
        >
          Marketing
        </p>
        <h1
          style={rise(120).style}
          className={`${rise(120).className} mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl`}
        >
          One line.{" "}
          <span className="inline-block bg-gradient-to-b from-[#ffe08a] to-star bg-clip-text text-transparent">
            One tap.
          </span>
        </h1>
        <p
          style={rise(240).style}
          className={`${rise(240).className} mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base`}
        >
          How we promoted RevuTAP, starting with our own minimalist line-art ad.
        </p>

        {/* The ad */}
        <div
          style={{ transitionDelay: "380ms" }}
          className={`relative mx-auto mt-6 w-full max-w-[min(1040px,calc((100svh-420px)*16/9))] transition-all duration-[1600ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] ${
            shown ? "scale-100 opacity-100 blur-0" : "scale-[0.92] opacity-0 blur-md"
          }`}
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-star/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[1.25rem] shadow-[0_50px_140px_-30px_rgba(0,0,0,0.95)] ring-1 ring-white/15 sm:rounded-[1.75rem]">
            <video
              ref={videoRef}
              className="block aspect-video w-full bg-[#F6EBD9]"
              src="/video/revutap-line-ad.mp4"
              poster="/video/revutap-line-ad-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="RevuTAP animated line-art ad"
            />
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-black/10">
              <div ref={barRef} className="h-full origin-left scale-x-0 bg-star" />
            </div>
          </div>
          {/* Floor reflection */}
          <div className="pointer-events-none mx-auto mt-3 h-8 w-[80%] rounded-[100%] bg-[#F6EBD9]/10 blur-2xl" />
        </div>

        <dl
          style={rise(700).style}
          className={`${rise(700).className} mx-auto mt-4 grid max-w-2xl grid-cols-3 divide-x divide-white/10`}
        >
          {[
            ["RM0", "Marketing spend"],
            ["2,157", "TikTok teaser views"],
            ["7", "Channels used"],
          ].map(([v, l]) => (
            <div key={l} className="px-2">
              <dt className="text-2xl font-extrabold tracking-tight sm:text-3xl">{v}</dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/45">{l}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#content"
        aria-label="Scroll to the marketing report"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/40 transition hover:text-star"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
