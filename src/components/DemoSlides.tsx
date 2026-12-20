import { Window, PulseMock, LedgerMock, BusMock } from "./Mockups";

export type Slide = { tab: string; title: string; body: string; render: () => React.ReactNode };

function Line({ color, pts, fill }: { color: string; pts: number[]; fill?: boolean }) {
  const w = 400, h = 120;
  const max = Math.max(...pts), min = Math.min(...pts);
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * w, h - 8 - ((v - min) / (max - min || 1)) * (h - 20)]);
  const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-32 w-full" preserveAspectRatio="none">
      {fill && <path d={`${d} L${w} ${h} L0 ${h} Z`} fill={color} opacity={0.15} />}
      <path d={d} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-xl border border-white/10 bg-white/[0.03] p-4 ${className}`}>{children}</div>
);

/* ---------------- PULSE ---------------- */
function PulseAlerts() {
  const items = [
    ["Slack", "#ops", "checkout.acme-store.com returned 503 from 2 regions", "2:04 AM", "bg-rose-400"],
    ["SMS", "+1 ••• 0142", "DOWN: checkout.acme-store.com (Frankfurt, Virginia)", "2:04 AM", "bg-rose-400"],
    ["Email", "team@acme.com", "Recovered: checkout.acme-store.com is back (4m 12s)", "2:08 AM", "bg-emerald-400"],
    ["Webhook", "PagerDuty", "Incident #2291 resolved automatically", "2:08 AM", "bg-emerald-400"],
  ];
  return (
    <Window title="pulse.kestrelworks.app / alerts">
      <div className="space-y-2 p-4">
        {items.map(([ch, to, msg, t, c]) => (
          <Card key={msg} className="flex items-start gap-3">
            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${c}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white">{msg}</p>
              <p className="mt-0.5 text-xs text-slate-500">via {ch} → {to}</p>
            </div>
            <span className="text-xs text-slate-500">{t}</span>
          </Card>
        ))}
        <div className="grid grid-cols-4 gap-2 pt-1 text-center text-xs text-slate-300">
          {["Email", "SMS", "Slack", "Discord"].map((c) => (
            <div key={c} className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 py-2">✓ {c}</div>
          ))}
        </div>
      </div>
    </Window>
  );
}

function PulseStatus() {
  const svc = [["Website", "Operational"], ["API", "Operational"], ["Checkout", "Degraded performance"], ["Email delivery", "Operational"]];
  return (
    <Window title="status.acme-store.com">
      <div className="p-5">
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-center text-emerald-300">
          <p className="text-lg font-semibold">● All systems operational</p>
          <p className="text-xs text-emerald-200/70">Updated 30 seconds ago</p>
        </div>
        <div className="mt-4 divide-y divide-white/10 rounded-xl border border-white/10">
          {svc.map(([n, s]) => (
            <div key={n} className="flex items-center justify-between p-3 text-sm">
              <span className="text-white">{n}</span>
              <span className={s === "Operational" ? "text-emerald-400" : "text-amber-400"}>{s}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">90-day uptime: <span className="text-white">99.94%</span> · Your logo, your colors, your domain.</p>
      </div>
    </Window>
  );
}

function PulseReport() {
  const a = [140, 132, 150, 128, 120, 135, 210, 180, 150, 140, 125, 118, 130, 122, 119, 124, 128, 121];
  return (
    <Window title="pulse.kestrelworks.app / reports">
      <div className="p-4">
        <div className="grid grid-cols-3 gap-3">
          {[["P95 response", "212 ms"], ["Uptime", "99.94%"], ["Checks run", "128,640"]].map(([l, v]) => (
            <Card key={l}><p className="text-[11px] text-slate-500">{l}</p><p className="mt-1 text-lg font-semibold text-white">{v}</p></Card>
          ))}
        </div>
        <Card className="mt-3">
          <p className="mb-1 text-xs text-slate-400">Response time · last 24 hours</p>
          <Line color="#38bdf8" pts={a} fill />
          <div className="mt-1 flex justify-between text-[10px] text-slate-500"><span>00:00</span><span>12:00</span><span>now</span></div>
        </Card>
        <div className="mt-3 flex gap-2 text-xs">
          {["Frankfurt 118ms", "Virginia 131ms", "Singapore 176ms", "São Paulo 164ms"].map((r) => (
            <span key={r} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 text-slate-300">{r}</span>
          ))}
        </div>
      </div>
    </Window>
  );
}

/* ---------------- LEDGER ---------------- */
function LedgerCreate() {
  return (
    <Window title="ledger.kestrelworks.app / new invoice">
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        <div className="space-y-3">
          <Card><p className="text-[11px] text-slate-500">Client</p><p className="text-sm text-white">Northwind Co. ▾</p></Card>
          <Card><p className="text-[11px] text-slate-500">Currency · Tax</p><p className="text-sm text-white">USD · Sales tax 8%</p></Card>
          <Card>
            <p className="text-[11px] text-slate-500">Line items</p>
            {[["Brand identity", "$2,400"], ["Website design", "$3,200"]].map(([n, a]) => (
              <div key={n} className="mt-2 flex justify-between border-b border-white/10 pb-2 text-sm text-white"><span>{n}</span><span>{a}</span></div>
            ))}
            <p className="mt-2 text-xs text-emerald-400">+ Add item · Import tracked time (12.5h)</p>
          </Card>
        </div>
        <div className="flex flex-col justify-between rounded-xl bg-white p-4 text-slate-800">
          <div>
            <p className="text-xs text-slate-500">Live preview</p>
            <p className="mt-1 text-lg font-bold text-slate-900">INVOICE #0043</p>
            <p className="mt-2 text-xs">Subtotal <span className="float-right">$5,600.00</span></p>
            <p className="text-xs">Tax (8%) <span className="float-right">$448.00</span></p>
            <p className="mt-2 border-t pt-2 text-base font-bold">Total <span className="float-right">$6,048.00</span></p>
          </div>
          <div className="mt-4 rounded-lg bg-emerald-500 py-2 text-center text-sm font-semibold text-white">Send invoice →</div>
        </div>
      </div>
    </Window>
  );
}

function LedgerExpenses() {
  const rows = [["Adobe Creative Cloud", "Software", "$59.99"], ["WeWork day pass", "Office", "$32.00"], ["Delta Airlines", "Travel", "$412.40"], ["Figma", "Software", "$15.00"]];
  return (
    <Window title="ledger.kestrelworks.app / expenses">
      <div className="grid gap-3 p-4 sm:grid-cols-5">
        <Card className="flex flex-col items-center justify-center text-center sm:col-span-2">
          <div className="flex h-28 w-20 flex-col justify-center rounded bg-white/90 p-2 text-[8px] leading-tight text-slate-700 shadow-lg">
            <b>DELTA</b>Flight SFO→JFK<br />Mar 12<br /><b>$412.40</b>
          </div>
          <p className="mt-3 text-xs text-emerald-400">✓ Receipt scanned</p>
          <p className="text-[11px] text-slate-500">Vendor, date &amp; amount detected</p>
        </Card>
        <div className="space-y-2 sm:col-span-3">
          {rows.map(([n, c, a]) => (
            <Card key={n} className="flex items-center justify-between !p-3 text-sm">
              <div><p className="text-white">{n}</p><p className="text-[11px] text-slate-500">{c}</p></div>
              <span className="text-slate-200">{a}</span>
            </Card>
          ))}
        </div>
      </div>
    </Window>
  );
}

function LedgerReports() {
  const inc = [20, 28, 24, 36, 40, 38, 52, 60, 58, 72, 80, 95];
  return (
    <Window title="ledger.kestrelworks.app / reports">
      <div className="p-4">
        <div className="grid grid-cols-3 gap-3">
          {[["Income", "$48,210", "text-emerald-400"], ["Expenses", "$11,930", "text-rose-400"], ["Profit", "$36,280", "text-sky-400"]].map(([l, v, c]) => (
            <Card key={l}><p className="text-[11px] text-slate-500">{l}</p><p className={`mt-1 text-lg font-semibold ${c}`}>{v}</p></Card>
          ))}
        </div>
        <Card className="mt-3">
          <p className="mb-1 text-xs text-slate-400">Income · last 12 months</p>
          <Line color="#34d399" pts={inc} fill />
        </Card>
        <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-xs text-emerald-200">
          <span>📄 Tax summary 2026 is ready</span><b>Download PDF</b>
        </div>
      </div>
    </Window>
  );
}

/* ---------------- BUS ROUTE ---------------- */
function BusFare() {
  return (
    <Window title="busroute.kestrelworks.app / fare">
      <div className="p-4">
        <p className="text-sm text-white">Surjani Town → Nagan → Safoora → Johar Mor → NIPA</p>
        <div className="mt-4 flex h-9 overflow-hidden rounded-lg text-xs font-bold text-slate-900">
          <div className="flex items-center justify-center bg-slate-300" style={{ width: "33%" }}>Base 30</div>
          <div className="flex items-center justify-center bg-purple-300" style={{ width: "44%" }}>Zones 40</div>
          <div className="flex items-center justify-center bg-amber-300" style={{ width: "23%" }}>Transfers 20</div>
        </div>
        <p className="mt-2 text-xs text-slate-400">Rs 30 base + Rs 40 (2 zones crossed) + Rs 20 (2 transfers) = <b className="text-orange-400">Rs 90</b></p>
        <div className="mt-4 space-y-2">
          {[["Green line", "#2FD07A", "Surjani Town → Nagan"], ["Transfer at Nagan · +Rs 10", "#FFB020", "Dashed link → Safoora"], ["Transfer at Safoora · +Rs 10", "#FF5C66", "Red line → Johar Mor → NIPA"]].map(([a, c, b]) => (
            <Card key={a} className="flex items-center gap-3 !p-3 text-sm">
              <span className="h-6 w-1.5 rounded" style={{ background: c }} />
              <div><p className="text-white">{a}</p><p className="text-xs text-slate-500">{b}</p></div>
            </Card>
          ))}
        </div>
      </div>
    </Window>
  );
}

function BusBfs() {
  const q = [0, 1, 2, 6, 3, 7];
  return (
    <Window title="busroute.kestrelworks.app / search viewer">
      <div className="p-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-200">Take <b className="text-amber-400">Nagan</b> from the queue. Add its unvisited neighbours: N. Nazimabad, Safoora.</div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-xs">
          <span className="text-slate-500">queue[]</span>
          {q.map((v, i) => <span key={i} className={`rounded-md border px-2.5 py-1 ${i === 1 ? "border-amber-400 bg-amber-400 text-slate-900" : i === 0 ? "border-white/10 opacity-40" : "border-white/10 bg-white/[0.04] text-white"}`}>{v}</span>)}
        </div>
        <table className="mt-3 w-full text-center text-[11px] text-slate-300">
          <tbody>
            {[["index", [0, 1, 2, 3, 4, 5, 6, 7]], ["parent[]", [-1, 0, 1, 2, -1, -1, 1, 6]], ["visited[]", [1, 1, 1, 1, 0, 0, 1, 1]]].map(([n, row]) => (
              <tr key={n as string} className="border-b border-white/10"><td className="py-1.5 text-left font-mono text-slate-500">{n as string}</td>{(row as number[]).map((v, i) => <td key={i}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-slate-500">Step through it yourself in the live demo below.</p>
      </div>
    </Window>
  );
}

export const demoSlides: Record<string, Slide[]> = {
  pulse: [
    { tab: "Dashboard", title: "Everything at a glance", body: "See every monitor, its response time and 30-day uptime on one live screen.", render: () => <PulseMock /> },
    { tab: "Alerts", title: "Alerts that reach you instantly", body: "Slack, SMS, email and webhooks — confirmed from a second region so you never get false alarms.", render: () => <PulseAlerts /> },
    { tab: "Status page", title: "A status page your customers trust", body: "Publish a branded page on your own domain. It updates itself the moment something changes.", render: () => <PulseStatus /> },
    { tab: "Reports", title: "Performance you can prove", body: "Response-time charts per region and uptime reports you can share with clients.", render: () => <PulseReport /> },
  ],
  "bus-route": [
    { tab: "Plan", title: "Pick two stops, get the best route", body: "Choose fewest stops or lowest fare, and watch a bus drive the route on the map.", render: () => <BusMock /> },
    { tab: "Fare", title: "Know the fare before you board", body: "Base fare, zone charges and transfer fees — every rupee explained, leg by leg.", render: () => <BusFare /> },
    { tab: "Search viewer", title: "See exactly how it thinks", body: "A step-by-step view of the search: queue, visited stops and parents, one click at a time.", render: () => <BusBfs /> },
  ],
  ledger: [
    { tab: "Create", title: "An invoice in 60 seconds", body: "Pick a client, add items or tracked time, and watch the invoice build itself live.", render: () => <LedgerCreate /> },
    { tab: "Get paid", title: "Paid faster, automatically", body: "Clients pay online from the invoice link, and polite reminders go out for you.", render: () => <LedgerMock /> },
    { tab: "Expenses", title: "Receipts without the shoebox", body: "Snap a photo — Ledger reads the vendor, date and amount and files it for you.", render: () => <LedgerExpenses /> },
    { tab: "Reports", title: "Tax time, sorted", body: "Profit & loss and a tax-ready summary your accountant will love.", render: () => <LedgerReports /> },
  ],
};
