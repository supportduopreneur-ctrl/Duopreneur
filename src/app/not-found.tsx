import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center bg-canvas bg-hero-glow py-20 text-slate-ink">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-brand">
          Error 404 / Route Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-ink sm:text-6xl">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
          The URL you requested may have moved or been mistyped. Explore our
          services, sample work, or start a conversation directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-brand px-6 py-3.5 text-sm font-semibold text-white hover:bg-emerald-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-6 py-3.5 text-sm font-semibold text-slate-ink hover:border-emerald-brand hover:text-emerald-brand"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
