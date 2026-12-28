import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Instagram, Mail, Menu, X } from "lucide-react";

export const INSTAGRAM_URL = "https://www.instagram.com/official.revutap/";
export const TIKTOK_URL = "https://www.tiktok.com/@off.revutap";
export const EMAIL = "revutapkk@gmail.com";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/team", label: "Team" },
  { to: "/product", label: "Product" },
  { to: "/marketing", label: "Marketing" },
  { to: "/achievements", label: "Achievements" },
  { to: "/financial", label: "Financial" },
  { to: "/problems-and-future", label: "Problems & Future" },
  { to: "/appendix", label: "Appendix" },
] as const;

export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.59-2.6 2.6 2.6 0 0 1 3.4-2.47V9.67a5.73 5.73 0 0 0-.81-.06 5.69 5.69 0 0 0-5.69 5.69A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48Z" />
    </svg>
  );
}

const navLinkClass =
  "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary";
const navActiveClass = "bg-accent text-primary";

const navLinkOverlayClass =
  "rounded-full px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:text-white";
const navActiveOverlayClass = "bg-white/15 text-white";

/**
 * Every page opens on a dark hero marked with data-dark-hero. The header floats over it
 * (transparent, white text) until the hero has scrolled away.
 */
function useOverlayHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [overlay, setOverlay] = useState(true);
  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector("[data-dark-hero]");
      setOverlay(!!hero && hero.getBoundingClientRect().bottom >= 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
  return overlay;
}

/** Thin gold line along the bottom of the header that fills as the page scrolls. */
function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current)
        ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]">
      <div
        ref={ref}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-star/40 via-star to-[#ffe08a]"
      />
    </div>
  );
}

/**
 * Site-wide motion: fades up every [data-reveal] element as it enters the screen
 * (staggered among siblings) and moves the gold card spotlight with the cursor.
 */
function useSiteMotion(pathname: string) {
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const sibs = el.parentElement
            ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-reveal"))
            : [];
          el.style.setProperty("--reveal-delay", `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
          el.classList.add("in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );
    const scan = () =>
      document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [pathname]);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const overlay = useOverlayHeader() && !open;
  const linkClass = overlay ? navLinkOverlayClass : navLinkClass;
  const activeClass = overlay ? navActiveOverlayClass : navActiveClass;
  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        overlay
          ? "border-transparent bg-gradient-to-b from-black/60 to-transparent"
          : "border-border/60 bg-background/80 backdrop-blur-xl backdrop-saturate-150"
      }`}
    >
      <ScrollProgress />
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
        <Link
          to="/"
          className={`flex items-center gap-2.5 text-2xl font-extrabold tracking-tight transition-colors duration-500 ${
            overlay ? "text-white" : "text-primary"
          }`}
          onClick={() => setOpen(false)}
        >
          <img
            src="/brand/revutap-logo-96.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
          RevuTAP
        </Link>
        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeProps={{ className: activeClass }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors xl:hidden ${
            overlay ? "border-white/30 text-white" : "border-border"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background xl:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-6 py-4 sm:grid-cols-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={navLinkClass}
                activeProps={{ className: navActiveClass }}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const phrase = "Five stars, one tap away";
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#05070d] text-white">
      <div className="pointer-events-none absolute -top-[30%] left-1/2 h-[50vmin] w-[100vmin] -translate-x-1/2 rounded-full bg-[#1B2A6B] opacity-60 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="film-grain" />
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden border-b border-white/10 py-8" aria-hidden="true">
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="flex items-center gap-12 text-5xl font-extrabold tracking-tight md:text-7xl"
            >
              <span
                className={
                  i % 2
                    ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]"
                    : "text-white"
                }
              >
                {phrase}
              </span>
              <span className="text-star">★</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <span className="flex items-center gap-3 text-2xl font-extrabold">
            <img
              src="/brand/revutap-logo-96.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12"
            />
            RevuTAP
          </span>
          <p className="mt-4 max-w-xs leading-relaxed text-white/55">
            NFC + QR review stands for local businesses. A student venture from UMS, Kota Kinabalu,
            Sabah.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium transition hover:border-star hover:text-star"
          >
            <Mail className="h-4 w-4" /> {EMAIL}
          </a>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-star">
            The report
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-white/60 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-star">
            Follow us
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="RevuTAP on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-star hover:text-star"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="RevuTAP on TikTok"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-star hover:text-star"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-6 text-sm text-white/40">Tap. Review. Share.</p>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-6 text-center text-xs text-white/35">
        © 2026 RevuTAP · Business e-Portfolio · Universiti Malaysia Sabah
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useSiteMotion(pathname);
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
      <SiteHeader />
      <main key={pathname} className="page-in flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
