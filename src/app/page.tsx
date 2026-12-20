import Link from "next/link";
import { Icon } from "@/components/Icon";
import { company, products } from "@/lib/products";
import { Mock } from "@/components/Mockups";

const values = [
  { title: "Focused", body: "Each product does one job extremely well. No bloat, no 40-tab settings pages.", d: "M12 2v4m0 12v4M2 12h4m12 0h4M12 8a4 4 0 100 8 4 4 0 000-8z" },
  { title: "Fair pricing", body: "Generous free plans and flat monthly prices. No per-seat surprises.", d: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" },
  { title: "Private by default", body: "Your data is encrypted, never sold, and exportable any time.", d: "M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" },
];

export default function Home() {
  return (
    <>
      <section className="glow">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-24 text-center md:pt-32">
          <span className="inline-block rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300">
            Now launching · 3 products
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Sharp tools for <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">small teams</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">{company.mission}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="#products" className="rounded-full bg-white px-6 py-3 font-medium text-slate-900 hover:bg-slate-200">
              Explore products
            </Link>
            <Link href="/about" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white hover:bg-white/5">
              Our story
            </Link>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <h2 className="text-3xl font-semibold text-white">Our products</h2>
        <p className="mt-2 text-slate-400">Three focused apps. Use one, or mix and match.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-white/25 hover:bg-white/[0.05]">
              <div className={`inline-flex rounded-2xl bg-gradient-to-br ${p.accent} p-3 text-slate-900`}>
                <Icon d={p.icon} className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-white">{p.name}</h3>
              <p className="mt-2 text-lg text-slate-200">{p.tagline}</p>
              <p className="mt-3 text-slate-400">{p.description}</p>
              <div className="mt-6 max-h-64 overflow-hidden rounded-2xl [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"><Mock slug={p.slug} /></div>
              <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-slate-300">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f.title}>• {f.title}</li>
                ))}
              </ul>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-sm text-slate-400">From {p.plans[1].price}{p.plans[1].period} · free plan available</span>
                <span className="font-medium text-white transition group-hover:translate-x-1">Learn more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title}>
              <Icon d={v.d} className="h-6 w-6 text-sky-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">{v.title}</h3>
              <p className="mt-2 text-slate-400">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="text-3xl font-semibold text-white">Better together</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-400">
          Keep your client sites online with Pulse, get your riders moving with Bus Route, and help students level up with Learn. Bundle any two for 20% off.
        </p>
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 px-6 py-3 font-medium text-slate-900">
          Talk to us
        </Link>
      </section>
    </>
  );
}
