"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { company } from "@/lib/products";

const words = ["small teams", "cities", "students", "commuters"];
const grads = ["from-sky-400 to-emerald-400", "from-orange-400 to-rose-400", "from-emerald-400 to-teal-400", "from-amber-400 to-orange-400"];

function BusScene() {
  return (
    <div className="relative min-h-[270px] overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-orange-500/10 md:col-span-3 md:min-h-[330px]">
      <iframe
        src="/demos/bus-scene.html"
        title="A night street in Karachi with the route 07 bus driving past"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 h-full w-full border-0"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070b16]/85 via-[#070b16]/25 to-transparent" />
      <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
        <div>
          <span className="inline-block rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs text-slate-200 backdrop-blur">Kestrel Bus Route</span>
          <h3 className="mt-4 max-w-[15rem] text-2xl font-semibold leading-tight text-white md:max-w-[17rem] md:text-3xl">
            Plan the smartest bus journey across the city.
          </h3>
        </div>
        <Link
          href="/products/bus-route#live-demo"
          className="pointer-events-auto mt-6 w-fit rounded-full bg-gradient-to-r from-orange-400 to-rose-500 px-5 py-2.5 text-sm font-medium text-slate-900 transition hover:scale-105"
        >
          Try the live planner →
        </Link>
      </div>
    </div>
  );
}

function LearnCard({ tick }: { tick: number }) {
  const phase = tick % 4; // 0 waiting, 1 wrong pick, 2-3 right pick
  const opts = ["10", "20", "An address", "Error"];
  const cls = (i: number) =>
    phase === 1 && i === 0 ? "border-rose-400 bg-rose-400/15 text-white"
    : phase >= 2 && i === 1 ? "border-emerald-400 bg-emerald-400/15 text-white"
    : "border-white/10 text-slate-300";
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#0c1223]/90 p-5 text-left shadow-xl shadow-emerald-500/10 backdrop-blur">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="font-medium text-white">Kestrel Learn</span>
        <span className="rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-semibold text-slate-900">C</span>
      </div>
      <pre className="mt-3 rounded-lg bg-black/40 p-2.5 font-mono text-[11px] leading-5 text-slate-200">{`int x = 10;\nint *p = &x;\n*p = 20;\nprintf("%d", x);`}</pre>
      <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[11px]">
        {opts.map((o, i) => (
          <span key={o} className={`rounded-md border px-2 py-1 transition-colors duration-500 ${cls(i)}`}>{o}</span>
        ))}
      </div>
      <p className="mt-2 h-4 text-[11px] text-slate-400">
        {phase === 0 ? "Pick an answer…" : phase === 1 ? "❌ Not quite — *p changes x itself." : "✅ Correct: the answer is 20."}
      </p>
      <Link href="/products/learn#live-demo" className="mt-auto inline-block pt-4 text-sm font-medium text-emerald-400 hover:text-emerald-300">
        Start practising →
      </Link>
    </div>
  );
}

export function HeroLive() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1200);
    return () => clearInterval(id);
  }, []);
  const w = Math.floor(tick / 2) % words.length;

  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 animate-[drift_14s_ease-in-out_infinite] rounded-full bg-sky-500/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 animate-[drift_18s_ease-in-out_infinite_reverse] rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-48 h-72 w-72 animate-[drift_16s_ease-in-out_infinite] rounded-full bg-orange-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 text-center md:pt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Now live · 2 products
        </span>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
          Sharp tools for
          <span className="mt-1 block h-[1.2em]">
            <span key={w} className={`inline-block animate-[wordin_0.6s_ease] bg-gradient-to-r ${grads[w]} bg-clip-text text-transparent`}>
              {words[w]}
            </span>
            <span className="text-white">.</span>
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">{company.mission}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="#products" className="rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition hover:scale-105 hover:bg-slate-200">
            Explore products
          </Link>
          <Link href="#demos" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/5">
            Try a live demo
          </Link>
        </div>

        <div className="mt-16 grid gap-5 text-left md:grid-cols-5">
          <BusScene />
          <div className="animate-[float_7s_ease-in-out_infinite] md:col-span-2"><LearnCard tick={tick} /></div>
        </div>
      </div>
    </section>
  );
}
