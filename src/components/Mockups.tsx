const bars = (seed: number, n = 40) =>
  Array.from({ length: n }, (_, i) => {
    const v = Math.sin(i * 1.7 + seed) * 0.5 + Math.cos(i * 0.6 + seed * 2) * 0.3;
    return 30 + Math.round((v + 0.8) * 30);
  });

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

export function PulseMock() {
  const monitors = [
    { n: "kestrelworks.app", ms: 124, up: "100%", s: 1, ok: true },
    { n: "api.acme-store.com", ms: 212, up: "99.98%", s: 2, ok: true },
    { n: "checkout.acme-store.com", ms: 0, up: "98.40%", s: 3, ok: false },
    { n: "nightly-backup (cron)", ms: 41, up: "100%", s: 4, ok: true },
  ];
  return (
    <Window title="pulse.kestrelworks.app / dashboard">
      <div className="grid grid-cols-3 gap-3 p-4">
        {[["Uptime (30d)", "99.94%", "text-emerald-400"], ["Avg response", "158 ms", "text-sky-400"], ["Incidents", "1", "text-amber-400"]].map(([l, v, c]) => (
          <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[11px] text-slate-500">{l}</p>
            <p className={`mt-1 text-xl font-semibold ${c}`}>{v}</p>
          </div>
        ))}
      </div>
      <div className="space-y-2 px-4 pb-4">
        {monitors.map((m) => (
          <div key={m.n} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-white">
                <span className="relative flex h-2.5 w-2.5">
                  <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${m.ok ? "bg-emerald-400" : "bg-rose-400"}`} />
                  <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${m.ok ? "bg-emerald-400" : "bg-rose-400"}`} />
                </span>
                {m.n}
              </span>
              <span className="text-xs text-slate-400">{m.ok ? `${m.ms} ms` : "Down · 4m"} · {m.up}</span>
            </div>
            <div className="mt-2 flex h-8 items-end gap-[2px]">
              {bars(m.s).map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-sm ${!m.ok && i > 34 ? "bg-rose-400" : "bg-emerald-400/70"}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-4 mb-4 rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-xs text-rose-200">
        🔔 Alert sent to Slack #ops &amp; SMS: <b>checkout.acme-store.com</b> returned 503 from 2 regions.
      </div>
    </Window>
  );
}

export function LedgerMock() {
  const rows = [
    ["Brand identity design", "1", "$2,400.00"],
    ["Website design (5 pages)", "1", "$3,200.00"],
    ["Revision rounds", "3", "$450.00"],
  ];
  const recent = [
    ["Northwind Co.", "Paid", "text-emerald-400 bg-emerald-400/10", "$5,200"],
    ["Bluebird Studio", "Sent", "text-sky-400 bg-sky-400/10", "$1,850"],
    ["Orbit Labs", "Overdue", "text-rose-400 bg-rose-400/10", "$920"],
  ];
  return (
    <Window title="ledger.kestrelworks.app / invoices">
      <div className="grid gap-4 p-4 sm:grid-cols-5">
        <div className="rounded-xl bg-white p-4 text-slate-800 sm:col-span-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg font-bold text-slate-900">INVOICE</p>
              <p className="text-[11px] text-slate-500">#INV-0042 · Due Jan 15</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">PAID</span>
          </div>
          <p className="mt-3 text-[11px] text-slate-500">Billed to</p>
          <p className="text-sm font-medium">Northwind Co.</p>
          <div className="mt-3 border-t border-slate-200 text-[12px]">
            {rows.map(([d, q, a]) => (
              <div key={d} className="flex justify-between border-b border-slate-100 py-1.5">
                <span>{d} <span className="text-slate-400">×{q}</span></span><span>{a}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between text-sm font-bold"><span>Total</span><span>$6,050.00</span></div>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[11px] text-slate-500">This month</p>
            <p className="text-xl font-semibold text-emerald-400">$12,480</p>
            <div className="mt-2 flex h-10 items-end gap-1">
              {[35, 50, 42, 65, 58, 80, 95].map((h, i) => <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-sm bg-gradient-to-t from-emerald-500/40 to-emerald-400" />)}
            </div>
          </div>
          {recent.map(([n, s, c, a]) => (
            <div key={n} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs">
              <div><p className="text-white">{n}</p><span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] ${c}`}>{s}</span></div>
              <span className="font-medium text-slate-200">{a}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-4 mb-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-xs text-emerald-200">
        ✉️ Reminder auto-sent to Orbit Labs — &ldquo;Friendly nudge: invoice #INV-0039 is 3 days overdue.&rdquo;
      </div>
    </Window>
  );
}

export function Mock({ slug }: { slug: string }) {
  return slug === "pulse" ? <PulseMock /> : slug === "bus-route" ? <BusMock /> : <LedgerMock />;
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
