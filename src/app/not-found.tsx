import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center bg-ink py-20 text-white">
      <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">
          Error 404 / Route Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
          The URL you requested may have moved or been mistyped. Explore our
          services, sample work, or start a conversation directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-lime px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-white/20 px-6 py-3.5 text-sm font-medium text-white hover:border-lime hover:text-lime"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
