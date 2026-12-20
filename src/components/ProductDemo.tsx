"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { demoSlides } from "./DemoSlides";

const DURATION = 6000;

export function ProductDemo({ slug, accent }: { slug: string; accent: string }) {
  const slides = demoSlides[slug] ?? [];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const touch = useRef<number | null>(null);
  const n = slides.length;

  const go = useCallback((to: number) => { setI(((to % n) + n) % n); setTick(0); }, [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    const id = setInterval(() => {
      setTick((t) => {
        if (t + 100 >= DURATION) { setI((x) => (x + 1) % n); return 0; }
        return t + 100;
      });
    }, 100);
    return () => clearInterval(id);
  }, [paused, n]);

  if (!n) return null;
  const s = slides[i];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16" aria-roledescription="carousel" aria-label="Product tour">
      <div className="text-center">
        <p className={`bg-gradient-to-r ${accent} bg-clip-text text-sm font-semibold uppercase tracking-widest text-transparent`}>Product tour</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">See it in action</h2>
        <p className="mt-2 text-slate-400">Click through the screens — no signup needed.</p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist">
        {slides.map((sl, k) => (
          <button key={sl.tab} role="tab" aria-selected={k === i} onClick={() => go(k)}
            className={`relative overflow-hidden rounded-full border px-4 py-2 text-sm transition ${k === i ? "border-white/40 bg-white/10 text-white" : "border-white/10 text-slate-400 hover:text-white"}`}>
            {sl.tab}
            {k === i && !paused && <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${accent}`} style={{ width: `${(tick / DURATION) * 100}%` }} />}
          </button>
        ))}
      </div>

      <div
        className="relative mt-8 grid items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-10 lg:grid-cols-5"
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; setPaused(true); }}
        onTouchEnd={(e) => { if (touch.current !== null) { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); } touch.current = null; }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}
        tabIndex={0}
      >
        <div className="lg:col-span-2">
          <p className="text-sm text-slate-500">Step {i + 1} of {n}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{s.title}</h3>
          <p className="mt-3 text-slate-300">{s.body}</p>
          <div className="mt-8 flex items-center gap-3">
            <button onClick={() => go(i - 1)} aria-label="Previous slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10">←</button>
            <button onClick={() => go(i + 1)} aria-label="Next slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10">→</button>
            <div className="ml-2 flex gap-1.5">
              {slides.map((_, k) => (
                <button key={k} onClick={() => go(k)} aria-label={`Go to slide ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? `w-6 bg-gradient-to-r ${accent}` : "w-2 bg-white/20"}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="min-h-[470px] lg:col-span-3">
          <div key={i} className="animate-[slidein_.45s_ease]">{s.render()}</div>
        </div>
      </div>
    </section>
  );
}
