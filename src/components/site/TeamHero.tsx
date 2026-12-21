import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { team } from "@/content/team";

const N = team.length;
const STEP = 360 / N;
const wrap = (i: number) => ((i % N) + N) % N;
/** Angle in -180..180 */
const norm = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;

/**
 * Full-screen dark Team opener: a revolving 3D ring of member cards.
 * Drag, swipe, scroll sideways, use the arrows or the keyboard to turn it.
 * Tap the front card to open that member's portfolio; tap another card to bring it forward.
 * It sits in a taller sticky wrapper: scrolling down dims it while the page below (wrap it in
 * <TeamSheet>) slides up over it like a sheet.
 * Member data comes from src/content/team.ts (owned by a teammate): this file only presents it.
 */
export function TeamHero() {
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const target = useRef(0);
  const current = useRef(0);
  const lastInput = useRef(0);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 80);
    return () => clearTimeout(t);
  }, []);

  const touch = () => (lastInput.current = performance.now());
  const goTo = (i: number) => {
    touch();
    const base = Math.round(target.current / STEP) * STEP;
    target.current = base + norm(i * STEP - base);
  };
  const open = (i: number) => {
    const slug = team[i]?.slug;
    if (slug) navigate({ to: "/team/$slug", params: { slug } });
  };
  const turn = (dir: number) => {
    touch();
    target.current = Math.round(target.current / STEP) * STEP + dir * STEP;
  };

  // Animation loop: ease toward the target, idle auto-rotate, shade cards by angle.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let shownIdx = -1;
    lastInput.current = performance.now();
    const frame = () => {
      const card = cardRefs.current[0];
      const w = card?.offsetWidth ?? 220;
      const R = w / 2 / Math.tan(Math.PI / N) + w * 0.22;
      if (!reduce && performance.now() - lastInput.current > 3500) target.current += 0.06;
      current.current += (target.current - current.current) * 0.075;
      const cur = current.current;
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-R}px) rotateY(${-cur}deg)`;
      }
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const a = norm(i * STEP - cur);
        const f = Math.cos((a * Math.PI) / 180); // 1 at front, -1 at back
        const lit = Math.max(0, f);
        el.style.transform = `rotateY(${i * STEP}deg) translateZ(${R}px)`;
        el.style.filter = `brightness(${0.28 + 0.72 * lit ** 1.6}) saturate(${0.5 + 0.5 * lit})`;
        el.style.opacity = String(f < -0.2 ? 0.18 : 0.35 + (0.65 * (f + 0.2)) / 1.2);
        el.style.zIndex = String(Math.round(f * 100) + 100);
      });
      const idx = wrap(Math.round(cur / STEP));
      if (idx !== shownIdx) {
        shownIdx = idx;
        setActive(idx);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Drag / swipe / tap.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let down = false;
    let startX = 0;
    let startTarget = 0;
    let moved = false;
    let downIdx: number | null = null;
    const onDown = (e: PointerEvent) => {
      down = true;
      moved = false;
      startX = e.clientX;
      startTarget = target.current;
      const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-idx]");
      downIdx = hit ? Number(hit.dataset["idx"]) : null;
      touch();
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) {
        moved = true;
        stage.setPointerCapture(e.pointerId);
      }
      if (moved) {
        target.current = startTarget - dx * 0.32;
        touch();
      }
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      touch();
      if (moved) {
        target.current = Math.round(target.current / STEP) * STEP;
        return;
      }
      if (downIdx === null) return;
      const front = wrap(Math.round(current.current / STEP));
      if (downIdx === front) {
        open(downIdx);
      } else goTo(downIdx);
    };
    // Sideways trackpad / shift-wheel turns the ring; vertical scroll is left alone.
    let snap = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      target.current += e.deltaX * 0.12;
      touch();
      clearTimeout(snap);
      snap = window.setTimeout(() => {
        target.current = Math.round(target.current / STEP) * STEP;
      }, 160);
    };
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("wheel", onWheel);
      clearTimeout(snap);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  // Scroll hand-off: the hero shrinks, lifts and fades as the page scrolls on.
  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, window.innerHeight * 0.4);
      const p = Math.min(1, Math.max(0, -r.top / span));
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${-p * 40}px) scale(${1 - p * 0.1})`;
        contentRef.current.style.opacity = String(1 - p * 0.75);
        contentRef.current.style.filter = `blur(${p * 4}px)`;
      }
      if (cueRef.current) cueRef.current.style.opacity = String(Math.max(0, 1 - p * 4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") turn(-1);
    else if (e.key === "ArrowRight") turn(1);
    else if (e.key === "Enter") open(active);
    else return;
    e.preventDefault();
  };

  const rise = (delay: number) => ({
    className: `transition-all duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] ${
      shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-sm"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });
  const m = team[active] ?? team[0]!;

  return (
    <div ref={wrapRef} className="relative -mt-[65px] h-[140svh] bg-[#05070d]">
      {/* Marks where the dark hero ends for the header: the page below slides up over the last 30svh. */}
      <div data-dark-hero className="pointer-events-none absolute inset-x-0 top-0 h-[110svh]" />
      <section className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-4 pt-[calc(65px+4vh)] text-white">
        {/* Atmosphere */}
        <div className="pointer-events-none absolute left-1/2 top-[55%] h-[70vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B2A6B] opacity-60 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-[6%] left-1/2 h-[18vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-star/10 blur-[100px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="film-grain" />
        </div>

        <div
          ref={contentRef}
          className="relative flex min-h-0 flex-1 flex-col will-change-transform"
        >
          <div className="text-center">
            <p
              style={rise(0).style}
              className={`${rise(0).className} text-[11px] font-semibold uppercase tracking-[0.5em] text-star`}
            >
              Our Team
            </p>
            <h1
              style={rise(120).style}
              className={`${rise(120).className} mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl`}
            >
              Eight students.{" "}
              <span className="inline-block bg-gradient-to-b from-[#ffe08a] to-star bg-clip-text text-transparent">
                One stand.
              </span>
            </h1>
            <p
              style={rise(240).style}
              className={`${rise(240).className} mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/55 sm:text-base`}
            >
              APK Section 13 · Universiti Malaysia Sabah
            </p>
          </div>

          {/* Ring */}
          <div
            ref={stageRef}
            tabIndex={0}
            onKeyDown={onKey}
            aria-label="Team members. Use the arrow keys to turn, Enter to open a portfolio."
            style={{ ...rise(360).style, perspective: "1300px" }}
            className={`${rise(360).className} relative mt-2 flex min-h-[260px] flex-1 cursor-grab touch-pan-y select-none items-center justify-center outline-none active:cursor-grabbing`}
          >
            <div
              ref={ringRef}
              className="relative h-[200px] w-[150px] sm:h-[267px] sm:w-[200px] lg:h-[307px] lg:w-[230px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {team.map((p, i) => (
                <div
                  key={p.slug}
                  data-idx={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="absolute inset-0 overflow-hidden rounded-2xl bg-[#0d1220] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {p.photo ? (
                    <img
                      src={p.photo}
                      alt={p.name}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl font-bold text-white/30">
                      {p.name[0]}
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 pt-10 sm:p-4 sm:pt-14">
                    <p className="truncate text-sm font-bold sm:text-base">
                      {p.name.split(" ").slice(0, 2).join(" ")}
                    </p>
                    <p className="truncate text-[11px] text-star sm:text-xs">{p.role}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Floor reflection */}
            <div className="pointer-events-none absolute bottom-[4%] left-1/2 h-10 w-[60%] -translate-x-1/2 rounded-[100%] bg-black/60 blur-2xl" />
          </div>

          {/* Active member */}
          <div
            style={rise(480).style}
            className={`${rise(480).className} relative pb-[max(5.5rem,10vh)] text-center`}
          >
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => turn(-1)}
                aria-label="Previous member"
                className="rounded-full border border-white/15 p-2.5 text-white/80 transition hover:border-star hover:text-star"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div
                key={m.slug}
                className="min-w-0 animate-[fade-in_0.5s_ease-out] sm:min-w-[22rem]"
              >
                <p className="text-lg font-bold sm:text-2xl">{m.name}</p>
                <p className="text-sm text-star">{m.role}</p>
              </div>
              <button
                type="button"
                onClick={() => turn(1)}
                aria-label="Next member"
                className="rounded-full border border-white/15 p-2.5 text-white/80 transition hover:border-star hover:text-star"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {team.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${p.name}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active ? "w-6 bg-star" : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <Link
              to="/team/$slug"
              params={{ slug: m.slug }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#05070d] transition hover:bg-star"
            >
              View portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div
          ref={cueRef}
          className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] uppercase tracking-[0.35em] text-white/40"
        >
          <span className="hidden sm:inline">Drag to turn · Scroll for the full team</span>
          <span className="sm:hidden">Swipe to turn</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </section>
    </div>
  );
}

/** The readable part of the Team page, sliding up over the sticky hero. */
export function TeamSheet({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-10 -mt-[30svh] overflow-hidden rounded-t-[2rem] bg-background shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.6)] sm:rounded-t-[3rem]">
      {children}
    </div>
  );
}
