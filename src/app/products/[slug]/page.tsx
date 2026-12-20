import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, check } from "@/components/Icon";
import { getProduct, products } from "@/lib/products";
import { Mock } from "@/components/Mockups";
import { ProductDemo } from "@/components/ProductDemo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const other = products.find((x) => x.slug !== p.slug)!;

  return (
    <>
      <section className="glow">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-20 lg:grid-cols-2">
          <div>
          <div className={`inline-flex rounded-2xl bg-gradient-to-br ${p.accent} p-3 text-slate-900`}>
            <Icon d={p.icon} className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">{p.name}</h1>
          <p className={`mt-4 bg-gradient-to-r ${p.accent} bg-clip-text text-2xl font-medium text-transparent`}>{p.tagline}</p>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{p.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.demo && <Link href="#live-demo" className="rounded-full bg-gradient-to-r from-orange-400 to-rose-500 px-6 py-3 font-medium text-slate-900">Try live demo</Link>}
            <Link href="#pricing" className="rounded-full bg-white px-6 py-3 font-medium text-slate-900 hover:bg-slate-200">See pricing</Link>
            <Link href="/contact" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white hover:bg-white/5">Book a demo</Link>
          </div>
          </div>
          <div className="[perspective:1400px]"><div className="transition lg:[transform:rotateY(-6deg)_rotateX(3deg)] lg:hover:[transform:none]"><Mock slug={p.slug} /></div></div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {p.stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className={`bg-gradient-to-r ${p.accent} bg-clip-text text-4xl font-semibold text-transparent`}>{s.value}</p>
              <p className="mt-1 text-sm text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <ProductDemo slug={p.slug} accent={p.accent} />

      {p.demo && (
        <section id="live-demo" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl font-semibold text-white">Try the live demo</h2>
              <p className="mt-2 text-slate-400">The real planner, running right here. Pick stops, change modes, close a stop.</p>
            </div>
            <a href={p.demo} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10">Open full screen ↗</a>
          </div>
          <iframe src={p.demo} title={`${p.name} live demo`} loading="lazy" className="mt-6 h-[820px] w-full rounded-3xl border border-white/10 bg-[#0A101C]" />
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold text-white">Everything you need</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]">
              <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent} text-slate-900`}><Icon d={check} className="h-5 w-5" /></div>
              <h3 className="font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-slate-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-semibold text-white">How it works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {p.steps.map((s, i) => (
            <li key={s} className="flex items-center gap-4 rounded-2xl border border-white/10 p-6">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${p.accent} font-semibold text-slate-900`}>{i + 1}</span>
              <span className="text-lg text-white">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <figure className={`rounded-3xl bg-gradient-to-br ${p.accent} p-[1px]`}>
          <div className="rounded-3xl bg-[#0b1020] p-10 text-center">
            <p className="text-2xl font-medium leading-snug text-white">&ldquo;{p.quote.text}&rdquo;</p>
            <figcaption className="mt-6 text-slate-400"><span className="text-white">{p.quote.name}</span> · {p.quote.role}</figcaption>
            <p className="mt-3 text-amber-400">★★★★★</p>
          </div>
        </figure>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <h2 className="text-3xl font-semibold text-white">Simple pricing</h2>
        <p className="mt-2 text-slate-400">Start free. Upgrade when you grow. Cancel anytime.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {p.plans.map((plan) => (
            <div key={plan.name} className={`flex flex-col rounded-3xl border p-8 ${plan.highlight ? "border-white/40 bg-white/[0.06]" : "border-white/10 bg-white/[0.02]"}`}>
              {plan.highlight && <span className={`mb-4 w-fit rounded-full bg-gradient-to-r ${p.accent} px-3 py-1 text-xs font-semibold text-slate-900`}>Most popular</span>}
              <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{plan.blurb}</p>
              <p className="mt-6"><span className="text-4xl font-semibold text-white">{plan.price}</span> <span className="text-slate-400">{plan.period}</span></p>
              <ul className="mt-6 flex-1 space-y-3 text-slate-300">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2"><Icon d={check} className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />{f}</li>
                ))}
              </ul>
              <Link href={`/contact?product=${p.slug}&plan=${plan.name.toLowerCase()}`} className={`mt-8 rounded-full px-5 py-3 text-center font-medium ${plan.highlight ? "bg-white text-slate-900 hover:bg-slate-200" : "border border-white/20 text-white hover:bg-white/5"}`}>
                {plan.price === "$0" ? "Start free" : `Choose ${plan.name}`}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-3xl font-semibold text-white">Questions</h2>
        <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10">
          {p.faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="cursor-pointer list-none font-medium text-white">{f.q}<span className="float-right text-slate-500 group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Link href={`/products/${other.slug}`} className="block rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:border-white/25">
          <p className="text-sm text-slate-400">Also from Kestrel Works</p>
          <p className="mt-2 text-2xl font-semibold text-white">{other.name} →</p>
          <p className="mt-1 text-slate-300">{other.tagline}</p>
        </Link>
      </section>
    </>
  );
}
