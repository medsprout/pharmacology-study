import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export const slideSrc = (slides, n) => `./slides/${slides.prefix}-${String(n).padStart(2, "0")}.webp`;

export default function SlideViewer({ slides, title, page, onPage }) {
  const [full, setFull] = useState(false);
  const strip = useRef(null);
  const n = page;
  const go = (k) => onPage(Math.max(1, Math.min(slides.count, k)));

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest("input,textarea")) return;
      if (e.key === "ArrowRight") go(n + 1);
      else if (e.key === "ArrowLeft") go(n - 1);
      else if (e.key === "Escape") setFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    strip.current?.querySelector(`[data-n="${n}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [n]);

  return (
    <div className="space-y-3">
      <div className="card-surface relative overflow-hidden !rounded-2xl">
        <img key={n} src={slideSrc(slides, n)} alt={`${title}, slide ${n} of ${slides.count}`} className="animate-fade aspect-[16/9] w-full bg-white object-contain" />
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
            <img src={slideSrc(slides, k)} alt="" loading="lazy" className="aspect-[16/9] w-28 bg-white object-cover" />
            <span className="absolute right-1 bottom-1 rounded bg-black/55 px-1 text-[0.6rem] font-semibold text-white">{k}</span>
          </button>
        ))}
      </div>
      {full && (
        <div className="animate-fade fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Slide viewer">
          <div className="flex items-center justify-between p-3 text-white">
            <span className="text-sm font-medium tabular-nums">
              {title} · {n} / {slides.count}
            </span>
            <button type="button" className="btn btn-circle btn-sm border-0 bg-white/15 text-white hover:bg-white/25" onClick={() => setFull(false)} aria-label="Close" autoFocus>
              <X size={18} />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-2 sm:p-6">
            <img src={slideSrc(slides, n)} alt={`Slide ${n}`} className="max-h-full max-w-full rounded-lg bg-white object-contain" />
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
