import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type HeroStat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

/**
 * Full-screen dark page opener in the style of the Home teaser and Product hero:
 * centred type, navy glow, film grain, and big numbers that count up when the page opens.
 * The site header floats over it (see SiteLayout's overlay pages).
 * Only pass real figures: every number comes from src/content.
 */
export function DarkHero({
  eyebrow,
  title,
  intro,
  feature,
  stats,
  footnote,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  feature?: HeroStat;
  stats: HeroStat[];
  footnote?: ReactNode;
}) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 80);
    return () => clearTimeout(t);
  }, []);

  const rise = (delay: number) => ({
    className: `transition-all duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] ${
      shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-sm"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section data-dark-hero className="relative -mt-[65px] flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#05070d] px-6 pb-24 pt-[calc(65px+6vh)] text-white">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[75vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B2A6B] opacity-55 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-[20vmin] w-[70vmin] -translate-x-1/2 rounded-full bg-star/10 blur-[100px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="film-grain" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl text-center">
        <p
          style={rise(0).style}
          className={`${rise(0).className} text-[11px] font-semibold uppercase tracking-[0.5em] text-star`}
        >
          {eyebrow}
        </p>
        <h1
          style={rise(120).style}
          className={`${rise(120).className} mx-auto mt-5 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl`}
        >
          {title}
        </h1>
        {intro && (
          <p
            style={rise(240).style}
            className={`${rise(240).className} mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60`}
          >
            {intro}
          </p>
        )}

        {feature && (
          <div style={rise(380).style} className={`${rise(380).className} mt-14`}>
            <p className="bg-gradient-to-b from-[#FFE08A] via-star to-[#C98A00] bg-clip-text text-6xl font-extrabold tabular-nums tracking-tight text-transparent max-[400px]:text-5xl sm:text-8xl md:text-[9rem] md:leading-none">
              <CountUp stat={feature} start={shown} delay={500} duration={2200} />
            </p>
            <p className="mt-4 text-sm font-medium uppercase tracking-[0.3em] text-white/55">
              {feature.label}
            </p>
          </div>
        )}

        <dl
          style={rise(feature ? 560 : 380).style}
          className={`${rise(feature ? 560 : 380).className} mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-y-10 border-t border-white/10 pt-10 ${
            stats.length >= 4 ? "lg:grid-cols-4" : "sm:grid-cols-3"
          }`}
        >
          {stats.map((s, i) => (
            <div key={s.label} className="min-w-0 px-2">
              <dt className="whitespace-nowrap text-2xl font-bold tabular-nums tracking-tight sm:text-4xl xl:text-[2.75rem]">
                <CountUp stat={s} start={shown} delay={700 + i * 150} duration={1800} />
              </dt>
              <dd className="mx-auto mt-3 max-w-[15rem] text-sm leading-relaxed text-white/50">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>

        {footnote && (
          <p
            style={rise(800).style}
            className={`${rise(800).className} mx-auto mt-10 max-w-2xl text-xs leading-relaxed text-white/35`}
          >
            {footnote}
          </p>
        )}
      </div>

      <a
        href="#content"
        aria-label="Scroll to the report"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white/50 transition hover:text-white"
      >
        <ChevronDown className="h-7 w-7" />
      </a>
    </section>
  );
}

const fmt = (n: number, decimals = 0) =>
  n.toLocaleString("en-MY", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Counts from 0 to the value with an ease-out, once `start` is true. */
function CountUp({
  stat,
  start,
  delay,
  duration,
}: {
  stat: HeroStat;
  start: boolean;
  delay: number;
  duration: number;
}) {
  const { value, prefix = "", suffix = "", decimals = 0 } = stat;
  const [n, setN] = useState(value);
  const raf = useRef(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    setN(0);
    let t0 = 0;
    const timer = setTimeout(() => {
      const step = (now: number) => {
        if (!t0) t0 = now;
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(2, -10 * p); // ease-out expo
        setN(p >= 1 ? value : value * eased);
        if (p < 1) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf.current);
    };
  }, [start, value, delay, duration]);

  return (
    <span aria-label={`${prefix}${fmt(value, decimals)}${suffix}`}>
      {prefix}
      {fmt(n, decimals)}
      {suffix}
    </span>
  );
}
