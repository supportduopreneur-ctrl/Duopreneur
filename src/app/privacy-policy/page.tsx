import type { Metadata } from "next";
import Link from "next/link";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${brandConfig.legalName} handles project enquiry submissions, analytics consent, and personal data.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-surface py-16 text-slate-ink sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-brand">
          Legal Documentation
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-ink">
          Privacy Policy
        </h1>
        <p className="mt-2 font-mono text-xs text-muted">
          Effective for {brandConfig.legalName}
        </p>

        <div className="mt-8 space-y-8 rounded-2xl border border-line bg-white p-7 text-sm leading-relaxed text-muted shadow-xs sm:p-10">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a contact request, schedule a discovery call,
              submit project feedback, or complete our project scoping brief on{" "}
              {brandConfig.name}, we collect the information you voluntarily
              provide—such as your full name, email address, optional phone
              number, company name, service preferences, and project context.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              2. How We Use Submitted Data
            </h2>
            <p className="mt-2">
              We use your enquiry details solely to evaluate your project
              requirements, schedule requested consultations, verify client
              feedback before publication, and maintain security rate-limiting
              against automated abuse. We do not sell, rent, or broker your
              personal information.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              3. Optional Analytics &amp; Consent
            </h2>
            <p className="mt-2">
              If Google Analytics 4 is enabled for this deployment, tracking
              scripts load only after you explicitly accept analytics cookies via
              our consent prompt. See our{" "}
              <Link
                href="/cookie-policy"
                className="text-emerald-brand underline"
              >
                Cookie Policy
              </Link>{" "}
              for details.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-ink">
              4. Data Retention &amp; Requests
            </h2>
            <p className="mt-2">
              Project enquiry records are retained only as long as reasonably
              necessary to respond to your request or manage an active client
              relationship. You may request access, correction, or deletion of
              your enquiry data at any time through our{" "}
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
