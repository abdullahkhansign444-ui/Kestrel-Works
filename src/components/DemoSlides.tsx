import { Window, BusMock, LearnMock } from "./Mockups";

export type Slide = { tab: string; title: string; body: string; render: () => React.ReactNode };

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-xl border border-white/10 bg-white/[0.03] p-4 ${className}`}>{children}</div>
);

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

/* ---------------- LEARN ---------------- */
function LearnLangs() {
  const L = [
    ["C", "Fast and close to the hardware.", "10 topics · 50 questions"],
    ["Python", "Easy to read, quick to start.", "5 topics · 10 questions"],
    ["Java", "Object-oriented, built for big systems.", "5 topics · 10 questions"],
    ["Node.js", "JavaScript on the server.", "5 topics · 10 questions"],
  ];
  return (
    <Window title="learn.kestrelworks.app">
      <div className="p-4">
        <p className="text-center text-sm text-white">Sharp practice for student coders.</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {L.map(([n, d, c]) => (
            <Card key={n}>
              <p className="text-[11px] text-emerald-400">{c}</p>
              <p className="mt-1 text-lg font-semibold text-white">{n}</p>
              <p className="mt-1 text-xs text-slate-400">{d}</p>
              <div className="mt-3 rounded-lg bg-emerald-500 py-1.5 text-center text-xs font-semibold text-slate-900">Start learning {n}</div>
            </Card>
          ))}
        </div>
      </div>
    </Window>
  );
}

function LearnLesson() {
  const notes = [
    ["What it is", "A pointer is a variable that stores the address of another variable."],
    ["How it works", "&x means address of x. *p means go to that address and use the value there."],
    ["Where it is used", "Functions that must change the caller's variables, arrays, strings and dynamic memory."],
  ];
  return (
    <Window title="learn.kestrelworks.app / pointers">
      <div className="p-4">
        <Card>
          <p className="text-base font-semibold text-white">Pointers</p>
          <p className="mt-1 text-xs text-slate-400">A pointer holds an address. &amp;x gives the address of x and *p reads or writes the value at p.</p>
          <div className="mt-3 w-fit rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-900">Hide notes</div>
        </Card>
        <div className="mt-3 space-y-2 rounded-xl border border-dashed border-emerald-400/50 p-3 text-xs text-slate-300">
          {notes.map(([h, b]) => (
            <div key={h}><p className="font-semibold text-emerald-400">{h}</p><p className="mt-0.5">{b}</p></div>
          ))}
          <pre className="overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[11px] leading-5 text-slate-200">{`void swap(int *a, int *b) {\n  int t = *a; *a = *b; *b = t;\n}`}</pre>
        </div>
      </div>
    </Window>
  );
}

function LearnProgress() {
  const topics: [string, number][] = [["Variables & types", 5], ["Conditionals", 4], ["Loops", 3], ["Arrays", 2], ["Pointers", 1], ["Operators", 0]];
  const got = topics.reduce((a, [, d]) => a + d, 0);
  return (
    <Window title="learn.kestrelworks.app / progress">
      <div className="p-4">
        <div className="flex items-end justify-between">
          <p className="text-sm text-white">C · your score</p>
          <p className="text-lg font-semibold text-emerald-400">{got} / 30 correct</p>
        </div>
        <div className="mt-3 space-y-2">
          {topics.map(([n, d]) => (
            <Card key={n} className="!p-3">
              <div className="flex justify-between text-xs"><span className="text-white">{n}</span><span className="text-slate-400">{d}/5</span></div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" style={{ width: `${(d / 5) * 100}%` }} /></div>
            </Card>
          ))}
        </div>
      </div>
    </Window>
  );
}

export const demoSlides: Record<string, Slide[]> = {
  "bus-route": [
    { tab: "Plan", title: "Pick two stops, get the best route", body: "Choose fewest stops or lowest fare, and watch a bus drive the route on the map.", render: () => <BusMock /> },
    { tab: "Fare", title: "Know the fare before you board", body: "Base fare, zone charges and transfer fees — every rupee explained, leg by leg.", render: () => <BusFare /> },
    { tab: "Search viewer", title: "See exactly how it thinks", body: "A step-by-step view of the search: queue, visited stops and parents, one click at a time.", render: () => <BusBfs /> },
  ],
  learn: [
    { tab: "Languages", title: "Pick a language", body: "C, Python, Java or Node.js. Switch whenever you like and each language keeps its own score.", render: () => <LearnLangs /> },
    { tab: "Lesson", title: "Learn the topic first", body: "A short lesson for every topic, plus a one-click teach-me note: what it is, how it works and where it is used.", render: () => <LearnLesson /> },
    { tab: "Practice", title: "Predict the output", body: "Answer exam-style questions on real code and see straight away why an answer is right or wrong.", render: () => <LearnMock /> },
    { tab: "Progress", title: "Watch your score grow", body: "A live score per topic and overall shows exactly what to revise next.", render: () => <LearnProgress /> },
  ],
};
