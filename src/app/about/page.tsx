import type { Metadata } from "next";
import Link from "next/link";
import { company, products } from "@/lib/products";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <section className="glow">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">About {company.name}</h1>
        <p className="mt-6 text-lg text-slate-300">{company.mission}</p>
        <div className="mt-12 space-y-6 text-slate-300">
          <p>
            {company.name} was founded in {company.founded} with a simple idea: the tools that keep a small business
            running shouldn&apos;t require a full-time administrator. Like the kestrel — a small falcon known for
            hovering perfectly still before it strikes — our software stays quietly in the background until the exact
            moment you need it.
          </p>
          <p>We&apos;re launching with two products:</p>
          <ul className="space-y-3">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{p.name}</Link>
                {" — "}{p.tagline}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[["2", "Products at launch"], ["100%", "Remote team"], ["Free", "Plan on every product"]].map(([n, l]) => (
            <div key={l} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-3xl font-semibold text-white">{n}</p>
              <p className="mt-1 text-sm text-slate-400">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
