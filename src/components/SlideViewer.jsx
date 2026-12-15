import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from "lucide-react";

// Every slide ships in three widths, rendered from the lecture PDF at 2880 px:
//   name-t.webp 320w (thumbnails), name.webp 1280w, name@2x.webp 2560w (Retina / full screen).
const base = (slides, n) => `./slides/${slides.prefix}-${String(n).padStart(2, "0")}`;
export const slideSrc = (slides, n) => `${base(slides, n)}.webp`;
const slideSrcSet = (slides, n) => `${base(slides, n)}-t.webp 320w, ${base(slides, n)}.webp 1280w, ${base(slides, n)}@2x.webp 2560w`;

/** A slide with srcset, a fixed 16:9 box (no layout shift), a loading tint and an error state. */
function SlideImg({ slides, n, alt, sizes, className = "", loading }) {
  const [state, setState] = useState("loading");
  return (
    <span className={`relative block aspect-[16/9] overflow-hidden bg-white ${className}`}>
      {state === "loading" && <span className="absolute inset-0 animate-pulse bg-base-content/[0.04]" aria-hidden="true" />}
      {state === "error" ? (
        <span className="absolute inset-0 grid place-items-center text-[0.8rem] font-medium text-neutral-500" role="img" aria-label={alt || "Slide could not be loaded"}>
          <span className="flex flex-col items-center gap-1.5">
            <ImageOff size={18} aria-hidden="true" />
            {sizes !== THUMB && "Slide could not be loaded"}
          </span>
        </span>
      ) : (
        <img
          src={slideSrc(slides, n)}
          srcSet={slideSrcSet(slides, n)}
          sizes={sizes}
          width={1280}
          height={720}
          alt={alt}
          loading={loading}
          decoding="async"
          draggable={false}
          onLoad={() => setState("ok")}
          onError={() => setState("error")}
          className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${state === "ok" ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </span>
  );
}
const THUMB = "112px";

export default function SlideViewer({ slides, title, page, onPage }) {
  const [full, setFull] = useState(false);
  const strip = useRef(null);
  const n = page;
  const go = (k) => onPage(Math.max(1, Math.min(slides.count, k)));

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.("input,textarea")) return;
      if (e.key === "ArrowRight") go(n + 1);
      else if (e.key === "ArrowLeft") go(n - 1);
      else if (e.key === "Escape") setFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Warm the next slide using the same srcset choice the visible one used.
  useEffect(() => {
    if (n >= slides.count) return;
    const img = new Image();
    img.sizes = "(min-width: 1024px) min(64rem, calc(100vw - 19rem)), 100vw";
    img.srcset = slideSrcSet(slides, n + 1);
    img.src = slideSrc(slides, n + 1);
  }, [n, slides]);

  useEffect(() => {
    strip.current?.querySelector(`[data-n="${n}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [n]);

  return (
    <div className="space-y-3">
      <div className="card-surface relative overflow-hidden !rounded-2xl">
        <SlideImg key={n} slides={slides} n={n} alt={`${title}, slide ${n} of ${slides.count}`} sizes="(min-width: 1024px) min(64rem, calc(100vw - 19rem)), 100vw" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2.5">
          <button type="button" className="btn btn-circle btn-sm glass border-0 shadow-sm" onClick={() => go(n - 1)} disabled={n === 1} aria-label="Previous slide">
            <ChevronLeft size={18} />
          </button>
          <span className="glass rounded-full px-3 py-1 text-xs font-semibold tabular-nums">
            {n} / {slides.count}
          </span>
          <div className="flex gap-1.5">
            <button type="button" className="btn btn-circle btn-sm glass border-0 shadow-sm" onClick={() => setFull(true)} aria-label="View full screen">
              <Maximize2 size={15} />
            </button>
            <button type="button" className="btn btn-circle btn-sm glass border-0 shadow-sm" onClick={() => go(n + 1)} disabled={n === slides.count} aria-label="Next slide">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
      <div ref={strip} className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Slide thumbnails">
        {Array.from({ length: slides.count }, (_, k) => k + 1).map((k) => (
          <button
            key={k}
            data-n={k}
            type="button"
            role="tab"
            aria-selected={k === n}
            aria-label={`Slide ${k}`}
            onClick={() => go(k)}
            className={`relative shrink-0 overflow-hidden rounded-lg ring-2 transition-all duration-200 ${k === n ? "ring-primary" : "opacity-70 ring-transparent hover:opacity-100"}`}
          >
            <SlideImg slides={slides} n={k} alt="" sizes={THUMB} loading="lazy" className="w-28" />
            <span className="absolute right-1 bottom-1 rounded bg-black/55 px-1 text-[0.6875rem] font-semibold text-white">{k}</span>
          </button>
        ))}
      </div>
      {full && (
        <div className="animate-fade fixed inset-0 z-[60] flex flex-col bg-black/90 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Slide viewer">
          <div className="flex items-center justify-between p-3 text-white">
            <span className="text-sm font-medium tabular-nums">
              {title} · {n} / {slides.count}
            </span>
            <button type="button" className="btn btn-circle btn-sm border-0 bg-white/15 text-white hover:bg-white/25" onClick={() => setFull(false)} aria-label="Close" autoFocus>
              <X size={18} />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-2 sm:p-6">
            <SlideImg key={n} slides={slides} n={n} alt={`${title}, slide ${n}`} sizes="100vw" className="max-h-full w-full max-w-[min(100%,calc((100dvh-7rem)*16/9))] rounded-lg" />
            <button type="button" className="btn btn-circle absolute left-3 border-0 bg-white/15 text-white hover:bg-white/25" onClick={() => go(n - 1)} disabled={n === 1} aria-label="Previous slide">
              <ChevronLeft />
            </button>
            <button type="button" className="btn btn-circle absolute right-3 border-0 bg-white/15 text-white hover:bg-white/25" onClick={() => go(n + 1)} disabled={n === slides.count} aria-label="Next slide">
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
