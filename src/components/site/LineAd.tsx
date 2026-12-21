import { useEffect, useRef } from "react";

/**
 * Dark showcase band for the minimalist line-art animated ad.
 * The video is rendered from docs/ad/line-ad.html (an SVG animation stepped frame by frame
 * and encoded with ffmpeg). It plays muted and loops while on screen.
 */
export function LineAd() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#05070d] px-6 py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B2A6B] opacity-55 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.75)_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="film-grain" />
      </div>
      <div className="relative mx-auto max-w-5xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.5em] text-star">
          Animated ad
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          One line.{" "}
          <span className="inline-block bg-gradient-to-b from-[#ffe08a] to-star bg-clip-text text-transparent">
            One tap.
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/60">
          A 14-second minimalist line-art ad: a single flowing line draws the stand, a phone taps
          it, and five stars appear. Made in-house in our brand navy, gold and cream, for Instagram,
          TikTok and WhatsApp Status.
        </p>
        <div className="mt-10 overflow-hidden rounded-[1.75rem] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
          <video
            ref={ref}
            className="block aspect-video w-full bg-[#F6EBD9]"
            src="/video/revutap-line-ad.mp4"
            poster="/video/revutap-line-ad-poster.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            controls
            aria-label="RevuTAP animated line-art ad"
          />
        </div>
      </div>
    </section>
  );
}
