import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { ReviewSubmissionForm } from "@/components/ReviewSubmissionForm";

export const metadata: Metadata = {
  title: "Submit Client Review",
  description: `Share verified feedback about your software, website, or product engagement with ${brandConfig.name}.`,
  alternates: { canonical: "/submit-review" },
};

export default function SubmitReviewPage() {
  return (
    <>
      <section className="relative border-b border-white/10 bg-ink pb-14 pt-16 text-white sm:pb-16 sm:pt-20">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
            Client Feedback Portal
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Share Feedback on Your Project
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            We publish only genuine, verified reviews from real client builds.
            Let us know how the collaboration and final deliverable worked for
            your team.
          </p>
        </div>
      </section>

      <section className="bg-ink py-14 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ReviewSubmissionForm />
        </div>
      </section>
    </>
  );
}
