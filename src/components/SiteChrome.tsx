import Link from "next/link";
import { Logo } from "./Icon";
import { company, products } from "@/lib/products";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b16]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Logo />
          <span>{company.name}</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="hover:text-white">
              {p.name.replace("Kestrel ", "")}
            </Link>
          ))}
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </div>
        <Link href="/#products" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200">
          Get started
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 text-sm text-slate-400 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Logo className="h-6 w-6" /> {company.name}
          </div>
          <p className="mt-3 max-w-sm">{company.tagline} {company.mission}</p>
        </div>
        <div>
          <p className="font-medium text-white">Products</p>
          <ul className="mt-3 space-y-2">
            {products.map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`} className="hover:text-white">{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-medium text-white">Company</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        © {company.founded} {company.name}. All rights reserved.
      </p>
    </footer>
  );
}
