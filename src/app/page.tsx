import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Counter } from "@/components/Counter";
import { HeroLive } from "@/components/HeroLive";
import { Reveal } from "@/components/Reveal";
import { Mock } from "@/components/Mockups";
import { products } from "@/lib/products";

const ticker = [
  ["bg-orange-400", "Bus Route", "Surjani Town → NIPA · fewest stops · Rs 90"],
  ["bg-emerald-400", "Learn", "80 practice questions across C, Python, Java and Node.js"],
  ["bg-orange-400", "Bus Route", "Stop closed? Every route is recalculated instantly"],
  ["bg-emerald-400", "Learn", "Instant explanation for every answer, right or wrong"],
];

const stats = [
  { to: 2, label: "Products live" },
  { to: 4, label: "Languages to practise" },
  { to: 10, label: "Stops in the demo network" },
  { to: 80, label: "Practice questions" },
];

const audiences = [
  { slug: "bus-route", who: "Commuters & transit operators", line: "Find the cheapest or shortest bus journey, with every transfer and zone fare explained.", cta: "Try the planner", tag: "Live demo", accent: "from-orange-400 to-rose-500", d: "M5 17h14M6 4h12a2 2 0 012 2v11H4V6a2 2 0 012-2zM4 11h16M8 19v2m8-2v2" },
  { slug: "learn", who: "Students & teachers", line: "Practise C, Python, Java and Node.js with short lessons and instantly explained questions.", cta: "Start practising", tag: "Live demo", accent: "from-emerald-400 to-teal-500", d: "M12 3L2 8l10 5 10-5-10-5zM6 10.5V16c0 1 2.7 3 6 3s6-2 6-3v-5.5" },
];

const steps = [
  { n: "1", title: "Pick a product", body: "Each Kestrel app solves one problem. Choose the one that fits what you need today." },
  { n: "2", title: "Try it first", body: "Open a live demo or product tour in your browser. No signup, no card, no install." },
  { n: "3", title: "Start free", body: "Every product has a free plan. Upgrade only when you outgrow it, and cancel any time." },
];

const values = [
  { title: "Focused", body: "Each product does one job extremely well. No bloat, no 40-tab settings pages.", d: "M12 2v4m0 12v4M2 12h4m12 0h4M12 8a4 4 0 100 8 4 4 0 000-8z" },
  { title: "Fair pricing", body: "Generous free plans and flat monthly prices. No per-seat surprises.", d: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" },
  { title: "Private by default", body: "Your data is encrypted, never sold, and exportable any time.", d: "M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" },
];

const voices = [
  { text: "Riders used to ask the cheapest way across town all day. Now they plan it themselves.", name: "Sana Malik", role: "Operations lead, City Transit", accent: "text-orange-400" },
  { text: "I finally understood pointers after the teach-me note and a few wrong answers explained properly.", name: "Hira Ahmed", role: "CS student", accent: "text-emerald-400" },
];

const faqs = [
  { q: "Do I need to pay to try anything?", a: "No. Every product has a free plan, and the live demos on the product pages need no account at all." },
  { q: "Can I use more than one product?", a: "Yes. They work on their own or side by side, and bundling both saves 20%." },
  { q: "Is my data safe?", a: "Data is encrypted in transit and at rest, never sold, and you can export it whenever you like." },
  { q: "Who builds Kestrel Works?", a: "A small remote team that prefers a few sharp tools over one giant platform." },
];

export default function Home() {
  const loop = [...ticker, ...ticker];
  return (
    <>
      <noscript>
        <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <HeroLive />

      <div className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-3">
        <div className="flex w-max animate-[marquee_45s_linear_infinite] gap-10 whitespace-nowrap text-sm text-slate-400">
          {loop.map(([c, p, t], i) => (
            <span key={i} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${c}`} />
              <b className="font-medium text-slate-200">{p}</b> {t}
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="text-center">
              <p className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-5xl font-semibold tabular-nums text-transparent">
                <Counter to={s.to} />
              </p>
              <p className="mt-2 text-sm text-slate-400">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <Reveal>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Our products</h2>
          <p className="mt-2 text-slate-400">Two focused apps. Use one, or use both.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 120}>
              <Link href={`/products/${p.slug}`} className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.05]">
                <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${p.accent} opacity-0 blur-3xl transition duration-500 group-hover:opacity-25`} />
                <div className={`relative inline-flex rounded-2xl bg-gradient-to-br ${p.accent} p-3 text-slate-900`}>
                  <Icon d={p.icon} className="h-7 w-7" />
                </div>
                <h3 className="relative mt-6 text-2xl font-semibold text-white">{p.name}</h3>
                <p className="relative mt-2 text-lg text-slate-200">{p.tagline}</p>
                <p className="relative mt-3 text-slate-400">{p.description}</p>
                <div className="relative mt-6 max-h-64 overflow-hidden rounded-2xl [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"><Mock slug={p.slug} /></div>
                <ul className="relative mt-6 grid grid-cols-2 gap-2 text-sm text-slate-300">
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f.title}>• {f.title}</li>
                  ))}
                </ul>
                <div className="relative mt-8 flex items-center justify-between">
                  <span className="text-sm text-slate-400">From {p.plans[1].price}{p.plans[1].period} · free plan available</span>
                  <span className="font-medium text-white transition group-hover:translate-x-1">Learn more →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="demos" className="scroll-mt-20 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Who is it for?</h2>
            <p className="mt-2 text-slate-400">Find your product and try it right now, no account needed.</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {audiences.map((a, i) => (
              <Reveal key={a.slug} delay={i * 120}>
                <Link href={`/products/${a.slug}${a.tag === "Live demo" ? "#live-demo" : ""}`} className="group flex h-full flex-col rounded-3xl border border-white/10 bg-[#0b1020] p-7 transition hover:border-white/30">
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex rounded-xl bg-gradient-to-br ${a.accent} p-2.5 text-slate-900`}><Icon d={a.d} className="h-6 w-6" /></span>
                    <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-slate-300">{a.tag}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{a.who}</h3>
                  <p className="mt-2 flex-1 text-slate-400">{a.line}</p>
                  <span className={`mt-6 bg-gradient-to-r ${a.accent} bg-clip-text font-medium text-transparent transition group-hover:translate-x-1`}>{a.cta} →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">How it works</h2>
          <p className="mt-2 text-slate-400">From curious to up and running in three steps.</p>
        </Reveal>
        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden border-t border-dashed border-white/20 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 130}>
              <div className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 text-xl font-semibold text-slate-900">{s.n}</span>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-slate-400">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <Icon d={v.d} className="h-7 w-7 text-sky-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">{v.title}</h3>
              <p className="mt-2 text-slate-400">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">What people say</h2>
          <p className="mt-2 text-slate-400">Sample feedback for illustration.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {voices.map((v, i) => (
            <Reveal key={v.name} delay={i * 120}>
              <figure className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <p className="text-amber-400">★★★★★</p>
                <blockquote className="mt-3 text-slate-200">&ldquo;{v.text}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm text-slate-400"><span className={`font-medium ${v.accent}`}>{v.name}</span> · {v.role}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <Reveal>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Questions</h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="cursor-pointer list-none font-medium text-white">{f.q}<span className="float-right text-slate-500 transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-slate-400">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-500 via-emerald-400 to-orange-400 bg-[length:200%_200%] p-[1px] animate-[bgshift_9s_ease_infinite]">
            <div className="rounded-3xl bg-[#0b1020] px-8 py-16 text-center">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">Better together</h2>
              <p className="mx-auto mt-3 max-w-2xl text-slate-400">
                Get your riders moving with Bus Route and help students level up with Learn. Bundle both for 20% off.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 px-6 py-3 font-medium text-slate-900 transition hover:scale-105">
                  Talk to us
                </Link>
                <Link href="#products" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white hover:bg-white/5">
                  Browse products
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
