export function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0c1223] shadow-2xl shadow-sky-500/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 text-xs text-slate-500">{title}</span>
      </div>
      {children}
    </div>
  );
}

export function Mock({ slug }: { slug: string }) {
  return slug === "bus-route" ? <BusMock /> : <LearnMock />;
}

export function BusMock() {
  const pts: [number, number][] = [[30, 40], [100, 40], [170, 40], [240, 40], [290, 90], [30, 140], [100, 140], [170, 140], [240, 140], [340, 90]];
  const route = [0, 1, 6, 7, 8, 4, 9];
  const links: [number, number, string][] = [[0, 1, "#2FD07A"], [1, 2, "#2FD07A"], [2, 3, "#2FD07A"], [3, 4, "#2FD07A"], [5, 6, "#FF5C66"], [6, 7, "#FF5C66"], [7, 8, "#FF5C66"], [8, 4, "#FF5C66"], [4, 9, "#5B8CFF"], [1, 6, "#FFB020"]];
  return (
    <Window title="busroute.kestrelworks.app / planner">
      <div className="grid grid-cols-3 gap-2 p-4">
        {[["From", "Surjani Town"], ["To", "Saddar"], ["Mode", "Lowest fare"]].map(([l, v]) => (
          <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] p-2">
            <p className="text-[10px] text-slate-500">{l}</p><p className="truncate text-xs text-white">{v}</p>
          </div>
        ))}
      </div>
      <div className="mx-4 rounded-xl border border-white/10 bg-[#0a1322] p-2">
        <svg viewBox="0 0 370 180" className="w-full">
          {links.map(([a, b, c]) => <line key={`${a}${b}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={c} strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" />)}
          <polyline points={route.map((i) => pts[i].join(",")).join(" ")} fill="none" stroke="#FF7A45" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#0A101C" stroke={route.includes(i) ? "#FF7A45" : "#5B8CFF"} strokeWidth={3} />)}
          <rect x={150} y={128} width={26} height={16} rx={5} fill="#FFB020"><animate attributeName="x" values="20;232;20" dur="6s" repeatCount="indefinite" /></rect>
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-2 p-4">
        {[["Stops", "7", "text-white"], ["Transfers", "3", "text-white"], ["Fare", "Rs 120", "text-orange-400"]].map(([l, v, c]) => (
          <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-center">
            <p className="text-[10px] text-slate-500">{l}</p><p className={`text-base font-semibold ${c}`}>{v}</p>
          </div>
        ))}
      </div>
    </Window>
  );
}

export function LearnMock() {
  const langs = ["C", "Python", "Java", "Node.js"];
  const opts = [["10", "no"], ["20", "ok"], ["An address", ""], ["Error", ""]];
  return (
    <Window title="learn.kestrelworks.app / pointers">
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          {langs.map((l) => (
            <span key={l} className={`rounded-full border px-3 py-1 text-xs ${l === "C" ? "border-emerald-400 bg-emerald-400 font-semibold text-slate-900" : "border-white/10 text-slate-400"}`}>{l}</span>
          ))}
          <span className="ml-auto text-xs text-slate-500">7 / 20 correct</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[35%] rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" />
        </div>
        <p className="mt-4 text-xs text-slate-400">Question 1: what does this print?</p>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[12px] leading-5 text-slate-200">{`int x = 10;\nint *p = &x;\n*p = 20;\nprintf("%d", x);`}</pre>
        <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs">
          {opts.map(([o, s]) => (
            <span key={o} className={`rounded-lg border px-3 py-2 ${s === "ok" ? "border-emerald-400 bg-emerald-400/15 text-white" : s === "no" ? "border-rose-400 bg-rose-400/15 text-white" : "border-white/10 text-slate-300"}`}>{o}</span>
          ))}
        </div>
        <p className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-xs leading-5 text-slate-300">
          ❌ <b>Not quite.</b> p points to x, so <code>*p = 20</code> changes x itself, not a copy. <b className="text-emerald-400">Right answer: 20.</b>
        </p>
      </div>
    </Window>
  );
}
