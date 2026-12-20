import type { Metadata } from "next";
import { Suspense } from "react";
import { company, getProduct } from "@/lib/products";

export const metadata: Metadata = { title: "Contact" };

type SP = Promise<{ product?: string; plan?: string }>;

export default function Contact({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<section className="glow min-h-[60vh]" />}>
      <ContactBody searchParams={searchParams} />
    </Suspense>
  );
}

async function ContactBody({ searchParams }: { searchParams: SP }) {
  const { product, plan } = await searchParams;
  const p = product ? getProduct(product) : undefined;
  const subject = p ? `${p.name}${plan ? ` – ${plan} plan` : ""}` : "Hello Kestrel Works";
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <section className="glow">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Get in touch</h1>
        {p ? (
          <p className="mt-6 text-lg text-slate-300">
            Great choice — you&apos;re interested in <span className="text-white">{p.name}</span>
            {plan && <> on the <span className="capitalize text-white">{plan}</span> plan</>}. Send us a note and we&apos;ll
            set up your account within one business day.
          </p>
        ) : (
          <p className="mt-6 text-lg text-slate-300">Questions, demos, partnerships — we read every message.</p>
        )}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <a href={mailto} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-white/25">
            <p className="text-sm text-slate-400">Email</p>
            <p className="mt-1 font-medium text-white">{company.email}</p>
          </a>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm text-slate-400">Response time</p>
            <p className="mt-1 font-medium text-white">Within 1 business day</p>
          </div>
        </div>
        <a href={mailto} className="mt-10 inline-block rounded-full bg-white px-6 py-3 font-medium text-slate-900 hover:bg-slate-200">
          Email us about {p ? p.name : "Kestrel Works"}
        </a>
      </div>
    </section>
  );
}
