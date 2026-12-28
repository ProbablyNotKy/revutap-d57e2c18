import { useEffect, useState } from "react";
import { MousePointer2 } from "lucide-react";
import { INSERTS, Stand3D, type Version } from "@/components/site/Stand3D";

const specs = [
  { value: "A5", label: "Insert designed for each business, black or white" },
  { value: "NFC + QR", label: "NTAG215 tag, with a QR code backup" },
  { value: "RM40", label: "Per stand. RM350 for a pack of 10" },
];

/**
 * Full-screen, dark product hero for the Product page: Apple-style centred typography over the
 * interactive 3D stand. The site header floats over it (see SiteLayout), so it is pulled up
 * under the header with a negative margin, like the home page teaser.
 */
export function ProductHero() {
  const [version, setVersion] = useState<Version>("navy");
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
    <section data-dark-hero
      className="relative -mt-[65px] flex min-h-[100svh] flex-col overflow-hidden bg-[#05070d] text-white"
      aria-label="The RevuTAP stand"
    >
      {/* Atmosphere: navy glow behind the stand, a faint gold rim, grain and vignette */}
      <div className="pointer-events-none absolute left-1/2 top-[55%] h-[70vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B2A6B] opacity-60 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-[78%] h-[18vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-star/10 blur-[90px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="film-grain" />
      </div>

      {/* Headline */}
      <div className="relative z-10 px-6 pt-[calc(65px+7vh)] text-center">
        <p
          {...rise(0)}
          className={`${rise(0).className} text-[11px] font-semibold uppercase tracking-[0.5em] text-star`}
        >
          The RevuTAP Stand
        </p>
        <h1
          {...rise(120)}
          className={`${rise(120).className} mx-auto mt-5 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]`}
        >
          One tap.{" "}
          <span className="bg-gradient-to-b from-white to-white/45 bg-clip-text text-transparent">
            Five stars.
          </span>
        </h1>
        <p
          {...rise(240)}
          className={`${rise(240).className} mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60 md:text-xl`}
        >
          Clear acrylic. NFC inside. Customers tap their phone and the Google review form opens
          straight away.
        </p>
      </div>

      {/* The stand */}
      <div {...rise(380)} className={`${rise(380).className} relative z-0 min-h-[46vh] flex-1`}>
        <Stand3D version={version} className="absolute inset-0" />
      </div>

      {/* Finish picker, hint and specs */}
      <div className="relative z-10 px-6 pb-12">
        <div {...rise(520)} className={`${rise(520).className} flex flex-col items-center gap-3`}>
          <div className="flex gap-1 rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-md">
            {(Object.keys(INSERTS) as Version[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVersion(v)}
                aria-pressed={version === v}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  version === v ? "bg-white text-black" : "text-white/60 hover:text-white"
                }`}
              >
                <span
                  className={`h-3 w-3 rounded-full border ${
                    v === "navy" ? "border-white/40 bg-[#1B2A6B]" : "border-black/20 bg-white"
                  }`}
                />
                {INSERTS[v].label}
              </button>
            ))}
          </div>
          <p className="flex items-center gap-2 text-xs text-white/40">
            <MousePointer2 className="h-3.5 w-3.5" /> Move your cursor, or drag on a phone, to tilt
          </p>
        </div>

        <dl
          {...rise(660)}
          className={`${rise(660).className} mx-auto mt-10 grid max-w-4xl gap-6 border-t border-white/10 pt-8 text-center sm:grid-cols-3`}
        >
          {specs.map((s) => (
            <div key={s.value}>
              <dt className="text-3xl font-bold tracking-tight md:text-4xl">{s.value}</dt>
              <dd className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-white/50">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
