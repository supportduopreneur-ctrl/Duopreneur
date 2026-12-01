import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Details on cookies, local storage preferences, and consent-gated analytics on ${brandConfig.name}.`,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <section className="bg-surface py-16 text-slate-ink sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
          Legal Documentation
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-ink">
          Cookie Policy
        </h1>
        <p className="mt-2 font-mono text-xs text-muted">
          Applicable to {brandConfig.legalName}
        </p>

        <div className="mt-8 space-y-8 rounded-2xl border border-line bg-white p-7 text-sm leading-relaxed text-muted shadow-xs sm:p-10">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              1. Essential Storage
            </h2>
            <p className="mt-2">
              We store your analytics consent choice locally in your browser (
              <code className="text-slate-ink">localStorage</code>) so we
              remember whether you accepted or declined optional measurement
              scripts.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              2. Optional Analytics Cookies
            </h2>
            <p className="mt-2">
              When Google Analytics 4 is configured via{" "}
              <code className="text-slate-ink">NEXT_PUBLIC_GA_ID</code>,
              analytics cookies are activated only after you explicitly select
              &ldquo;Accept&rdquo; in the consent prompt. Declining keeps
              analytics disabled across page views.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              3. Managing Preferences
            </h2>
            <p className="mt-2">
              You can clear site data or disable cookies at any time through
              your browser settings, which will reset your consent choice on
              your next visit.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
