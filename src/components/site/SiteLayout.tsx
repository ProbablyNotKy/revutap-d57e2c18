import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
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

/** On the home page the header floats over the teaser video until the visitor scrolls past it. */
function useOverlayHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Pages that open with a full-screen dark hero.
  const isHome = ["/", "/product", "/marketing", "/achievements", "/financial", "/team"].includes(pathname);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      // A taller hero (e.g. Team's sticky ring) marks itself with data-dark-hero.
      const hero = document.querySelector("[data-dark-hero]");
      setScrolled(
        hero
          ? hero.getBoundingClientRect().bottom < 80
          : window.scrollY > window.innerHeight * 0.75,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome, pathname]);
  return isHome && !scrolled;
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
          : "border-border/60 bg-background/85 backdrop-blur-md"
      }`}
    >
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
  return (
    <footer id="contact" className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="text-center md:text-left">
          <span className="flex items-center justify-center gap-2 text-xl font-extrabold text-primary md:justify-start">
            <img
              src="/brand/revutap-logo-96.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12"
            />
            RevuTAP
          </span>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap. Review. Share. · UMS Kota Kinabalu, Sabah.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">© 2026 RevuTAP. All rights reserved.</p>
        </div>
        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex items-center gap-2 font-medium transition-colors hover:text-primary"
        >
          <Mail className="h-4 w-4" /> {EMAIL}
        </a>
        <div className="flex gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="RevuTAP on Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="RevuTAP on TikTok"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            <TikTokIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
