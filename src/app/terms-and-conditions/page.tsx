import type { Metadata } from "next";
import Link from "next/link";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms governing the use of ${brandConfig.legalName}'s website and project enquiry services.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <section className="bg-surface py-16 text-slate-ink sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
          Legal Documentation
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-ink">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 font-mono text-xs text-muted">
          Applicable to {brandConfig.legalName}
        </p>

        <div className="mt-8 space-y-8 rounded-2xl border border-line bg-white p-7 text-sm leading-relaxed text-muted shadow-xs sm:p-10">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              1. Informational Website Scope
            </h2>
            <p className="mt-2">
              Content published on this website—including service descriptions,
              technical insights, timeline estimators, and clearly labeled
              sample case studies—is provided for informational purposes and does
              not constitute a binding offer or statement of work.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              2. Project Engagements &amp; Agreements
            </h2>
            <p className="mt-2">
              All custom software, design, and engineering engagements are
              governed by a separate written Master Services Agreement or
              Statement of Work specifying deliverables, milestones, payment
              terms, intellectual property ownership, and support scope.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              3. Acceptable Use
            </h2>
            <p className="mt-2">
              You agree not to submit automated spam, malicious payloads, or
              attempt unauthorized probing of our API endpoints and
              infrastructure.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              4. Contact
            </h2>
            <p className="mt-2">
              Questions regarding these terms may be submitted via our{" "}
              <Link href="/contact" className="text-emerald-brand underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
