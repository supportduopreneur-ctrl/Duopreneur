"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  Star,
} from "lucide-react";
import {
  clientReviewSchema,
  serviceOptions,
  type ClientReviewInput,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

export function ReviewSubmissionForm() {
  const [clientName, setClientName] = useState("");
  const [roleOrTitle, setRoleOrTitle] = useState("");
  const [company, setCompany] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectType, setProjectType] = useState<string>(serviceOptions[0]);
  const [rating, setRating] = useState<number>(5);
  const [feedback, setFeedback] = useState("");
  const [consentToPublish, setConsentToPublish] = useState(true);
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reviewId, setReviewId] = useState("");
  const mountTimeRef = useRef<number | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    const payload: ClientReviewInput = {
      clientName,
      roleOrTitle,
      company,
      projectName,
      projectType,
      rating,
      feedback,
      consentToPublish,
      websiteUrl,
      startedAt: mountTimeRef.current ?? Date.now() - 5000,
    };

    const parsed = clientReviewSchema.safeParse(payload);
    if (!parsed.success) {
      const firstErr =
        Object.values(parsed.error.flatten().fieldErrors).flat()[0] ||
        "Please check all required review fields.";
      setErrorMsg(firstErr);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as {
        ok: boolean;
        id?: string;
        message?: string;
      };

      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorMsg(json.message || "Unable to submit your review right now.");
        return;
      }

      setStatus("success");
      setReviewId(json.id || "");
      setServerMessage(
        json.message ||
          "Thank you! Your review has been saved for verification."
      );
    } catch {
      setStatus("error");
      setErrorMsg("Network error while submitting review. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-brand/30 bg-white p-8 text-slate-ink shadow-xs sm:p-12"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-7 w-7 shrink-0 text-emerald-brand"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-brand">
              Feedback Recorded
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-ink">
              Thank you for reviewing your project, {clientName}.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              {serverMessage}
            </p>
            {reviewId && (
              <p className="mt-4 inline-block rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-emerald-deep">
                Review ID: {reviewId}
              </p>
            )}
            <div className="mt-8">
              <Link
                href="/"
                className="inline-block rounded-lg bg-emerald-brand px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-deep"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      onFocus={() => {
        if (mountTimeRef.current === null) mountTimeRef.current = Date.now();
      }}
      className="rounded-2xl border border-line bg-white p-6 text-slate-ink shadow-xs sm:p-10"
    >
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="rev-websiteUrl">Leave empty</label>
        <input
          id="rev-websiteUrl"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-name" className="text-sm font-semibold">
            Your Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="rev-name"
            name="clientName"
            type="text"
            required
            autoComplete="name"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="field-control rounded-lg border border-line bg-surface/60 px-3.5 text-slate-ink"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-role" className="text-sm font-semibold">
            Role / Title <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="rev-role"
            name="roleOrTitle"
            type="text"
            value={roleOrTitle}
            onChange={(e) => setRoleOrTitle(e.target.value)}
            placeholder="e.g., Founder, Product Manager"
            className="field-control rounded-lg border border-line bg-surface/60 px-3.5 text-slate-ink placeholder:text-muted"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-company" className="text-sm font-semibold">
            Company / Organization <span aria-hidden="true">*</span>
          </label>
          <input
            id="rev-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="field-control rounded-lg border border-line bg-surface/60 px-3.5 text-slate-ink"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="rev-project" className="text-sm font-semibold">
            Project Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="rev-project"
            name="projectName"
            type="text"
            required
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="field-control rounded-lg border border-line bg-surface/60 px-3.5 text-slate-ink"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor="rev-type" className="text-sm font-semibold">
            Engagement Type <span aria-hidden="true">*</span>
          </label>
          <select
            id="rev-type"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="field-control rounded-lg border border-line bg-surface/60 px-3.5 text-slate-ink"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="text-sm font-semibold text-slate-ink">
            Overall Rating <span aria-hidden="true">*</span>
          </legend>
          <div className="flex items-center gap-2 pt-1">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= rating;
              return (
                <button
                  key={star}
                  type="button"
                  aria-label={`${star} out of 5 stars`}
                  aria-pressed={rating === star}
                  onClick={() => setRating(star)}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-lg border transition-colors",
                    filled
                      ? "border-emerald-brand bg-elevated text-emerald-brand"
                      : "border-line bg-surface text-muted hover:text-slate-ink"
                  )}
                >
                  <Star
                    className={cn("h-5 w-5", filled && "fill-[#0D8F76]")}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="rev-feedback" className="text-sm font-semibold">
            Your Experience &amp; Feedback <span aria-hidden="true">*</span>
          </label>
          <span id="rev-fb-hint" className="text-xs text-muted">
            Share what we built together, how communication felt, and how the
            final product performed (minimum 25 characters).
          </span>
          <textarea
            id="rev-feedback"
            name="feedback"
            rows={5}
            required
            aria-describedby="rev-fb-hint"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="field-control min-h-[140px] rounded-lg border border-line bg-surface/60 p-3.5 text-slate-ink"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm text-slate-ink">
            <input
              type="checkbox"
              checked={consentToPublish}
              onChange={(e) => setConsentToPublish(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#0D8F76]"
            />
            <span>
              I give permission to display this verified review (with my name,
              company, and project type) on the website after verification.
            </span>
          </label>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted">
          Reviews are verified before publication.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Review...</span>
            </>
          ) : (
            <>
              <span>Submit Verified Review</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
