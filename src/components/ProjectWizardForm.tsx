"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import {
  budgetOptions,
  projectWizardSchema,
  serviceOptions,
  timelineOptions,
  type ProjectWizardInput,
} from "@/lib/validation";
import { trackConversionEvent } from "@/components/ConsentAnalytics";
import { cn } from "@/lib/utils";

const STEPS = [
  { number: 1, title: "Contact Info" },
  { number: 2, title: "Services" },
  { number: 3, title: "Project Details" },
  { number: 4, title: "Budget & Timeline" },
  { number: 5, title: "Review & Submit" },
] as const;

export function ProjectWizardForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [step, setStep] = useState<number>(1);
  const [values, setValues] = useState<ProjectWizardInput>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    services:
      preselectedService &&
      serviceOptions.includes(
        preselectedService as (typeof serviceOptions)[number]
      )
        ? [preselectedService]
        : [],
    projectTitle: "",
    projectSummary: "",
    existingState: "greenfield",
    referenceLinks: "",
    estimatedBudget: "",
    projectTimeline: "",
    preferredChannel: "Email",
    websiteUrl: "",
    startedAt: undefined,
  });

  const [stepError, setStepError] = useState<string>("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const moveFocusToStepHeading = () => {
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus();
    });
  };

  const toggleService = (service: string) => {
    setStepError("");
    setValues((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
  };

  const validateCurrentStep = (): boolean => {
    setStepError("");
    if (step === 1) {
      const res = projectWizardSchema
        .pick({ fullName: true, email: true, phone: true, company: true })
        .safeParse(values);
      if (!res.success) {
        const firstErr =
          Object.values(res.error.flatten().fieldErrors).flat()[0] ||
          "Please fill in your name and a valid email address.";
        setStepError(firstErr);
        return false;
      }
    } else if (step === 2) {
      if (values.services.length === 0) {
        setStepError("Please select at least one service you require.");
        return false;
      }
    } else if (step === 3) {
      const res = projectWizardSchema
        .pick({
          projectTitle: true,
          projectSummary: true,
          existingState: true,
          referenceLinks: true,
        })
        .safeParse(values);
      if (!res.success) {
        const firstErr =
          Object.values(res.error.flatten().fieldErrors).flat()[0] ||
          "Please add a project title and at least 20 characters describing your goals.";
        setStepError(firstErr);
        return false;
      }
    } else if (step === 4) {
      const res = projectWizardSchema
        .pick({
          estimatedBudget: true,
          projectTimeline: true,
          preferredChannel: true,
        })
        .safeParse(values);
      if (!res.success) {
        const firstErr =
          Object.values(res.error.flatten().fieldErrors).flat()[0] ||
          "Please select your budget range and target timeline.";
        setStepError(firstErr);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(5, s + 1));
    moveFocusToStepHeading();
  };

  const handleBack = () => {
    setStepError("");
    setStep((s) => Math.max(1, s - 1));
    moveFocusToStepHeading();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStepError("");
    setServerMessage("");

    const payload: ProjectWizardInput = {
      ...values,
      startedAt: startedAtRef.current || Date.now(),
    };

    const parsed = projectWizardSchema.safeParse(payload);
    if (!parsed.success) {
      setStepError(
        Object.values(parsed.error.flatten().fieldErrors).flat()[0] ||
          "Please review your entries before submitting."
      );
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/project-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await response.json()) as {
        ok: boolean;
        id?: string;
        message?: string;
      };

      if (!response.ok || !json.ok) {
        setStatus("error");
        setServerMessage(
          json.message || "Unable to submit your project brief right now."
        );
        return;
      }

      setStatus("success");
      setReferenceId(json.id || "");
      setServerMessage(
        json.message ||
          "Your project brief has been received. We will follow up within 1 business day."
      );
      trackConversionEvent("project_enquiry_submit", {
        services_count: values.services.length,
        budget: values.estimatedBudget,
      });
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-ink/12 bg-white p-8 sm:p-12"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-7 w-7 shrink-0 text-blue"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue">
              Brief Logged Successfully
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink-text">
              Thank you, {values.fullName}.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-dark">
              {serverMessage}
            </p>
            {referenceId && (
              <p className="mt-4 inline-block border border-ink/15 bg-paper px-3 py-1.5 font-mono text-xs text-ink-text">
                Reference ID: {referenceId}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-blue"
              >
                Return Home
              </Link>
              <Link
                href="/work"
                className="border border-ink/20 px-5 py-3 text-sm font-semibold text-ink-text hover:border-ink"
              >
                Explore Sample Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-ink/12 bg-white p-6 sm:p-10">
      {/* Progress Tracker */}
      <nav aria-label="Project enquiry progress" className="border-b border-ink/10 pb-6">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STEPS.map((item) => {
            const isCurrent = item.number === step;
            const isDone = item.number < step;
            return (
              <li
                key={item.number}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "border px-3 py-2.5 text-left transition-colors",
                  isCurrent
                    ? "border-ink bg-ink text-white"
                    : isDone
                      ? "border-blue/30 bg-blue/5 text-ink-text"
                      : "border-ink/10 bg-paper/50 text-muted-dark"
                )}
              >
                <span
                  className={cn(
                    "block font-mono text-[10px] uppercase tracking-wider",
                    isCurrent
                      ? "text-lime"
                      : isDone
                        ? "text-blue"
                        : "text-muted-dark"
                  )}
                >
                  Step 0{item.number} {isDone ? "(Done)" : ""}
                </span>
                <span className="mt-0.5 block text-xs font-semibold">
                  {item.title}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        {/* Honeypot */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="wizard-websiteUrl">Leave empty</label>
          <input
            id="wizard-websiteUrl"
            name="websiteUrl"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.websiteUrl ?? ""}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, websiteUrl: e.target.value }))
            }
          />
        </div>

        {stepError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 border border-red-600/30 bg-red-50 p-4 text-sm text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{stepError}</span>
          </div>
        )}

        {status === "error" && serverMessage && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 border border-red-600/30 bg-red-50 p-4 text-sm text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{serverMessage}</span>
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <section aria-labelledby="step-1-heading">
            <h2
              id="step-1-heading"
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-ink-text focus:outline-none"
            >
              Step 1: Contact Information
            </h2>
            <p className="mt-1 text-sm text-muted-dark">
              Tell us who we should address our engineering proposal to.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-name" className="text-sm font-semibold">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="wiz-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={values.fullName}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, fullName: e.target.value }))
                  }
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-email" className="text-sm font-semibold">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="wiz-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={values.email}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, email: e.target.value }))
                  }
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-phone" className="text-sm font-semibold">
                  Phone / WhatsApp{" "}
                  <span className="font-normal text-muted-dark">(optional)</span>
                </label>
                <input
                  id="wiz-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="next"
                  value={values.phone ?? ""}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-company" className="text-sm font-semibold">
                  Company / Organization{" "}
                  <span className="font-normal text-muted-dark">(optional)</span>
                </label>
                <input
                  id="wiz-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  enterKeyHint="next"
                  value={values.company ?? ""}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, company: e.target.value }))
                  }
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                />
              </div>
            </div>
          </section>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <section aria-labelledby="step-2-heading">
            <h2
              id="step-2-heading"
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-ink-text focus:outline-none"
            >
              Step 2: Select Required Services
            </h2>
            <p className="mt-1 text-sm text-muted-dark">
              Choose one or more capabilities relevant to your build.
            </p>

            <fieldset className="mt-6">
              <legend className="visually-hidden">
                Select required software services
              </legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {serviceOptions.map((service) => {
                  const checked = values.services.includes(service);
                  return (
                    <label
                      key={service}
                      className={cn(
                        "flex min-h-14 cursor-pointer items-center gap-3 border p-3.5 text-sm font-medium transition-colors",
                        checked
                          ? "border-blue bg-blue/5 text-ink-text"
                          : "border-ink/15 bg-paper/30 text-ink-text hover:border-ink/40"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(service)}
                        className="h-4 w-4 shrink-0 accent-blue"
                      />
                      <span>{service}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </section>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <section aria-labelledby="step-3-heading">
            <h2
              id="step-3-heading"
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-ink-text focus:outline-none"
            >
              Step 3: Project Details
            </h2>
            <p className="mt-1 text-sm text-muted-dark">
              Help us understand what you&rsquo;re building and your current starting
              point.
            </p>

            <div className="mt-6 space-y-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-title" className="text-sm font-semibold">
                  Project Title / Working Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="wiz-title"
                  name="projectTitle"
                  type="text"
                  required
                  value={values.projectTitle}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, projectTitle: e.target.value }))
                  }
                  placeholder="e.g., B2B Client Portal or D2C Commerce Launch"
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                />
              </div>

              <fieldset>
                <legend className="text-sm font-semibold text-ink-text">
                  Starting Point <span aria-hidden="true">*</span>
                </legend>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      value: "greenfield",
                      label: "New Product (0 to 1)",
                    },
                    {
                      value: "existing-codebase",
                      label: "Existing Codebase",
                    },
                    {
                      value: "redesign",
                      label: "Redesign / Rebuild",
                    },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex min-h-12 cursor-pointer items-center gap-2.5 border px-3.5 text-sm font-medium",
                        values.existingState === option.value
                          ? "border-blue bg-blue/5 text-ink-text"
                          : "border-ink/15 bg-paper/30"
                      )}
                    >
                      <input
                        type="radio"
                        name="existingState"
                        value={option.value}
                        checked={values.existingState === option.value}
                        onChange={() =>
                          setValues((p) => ({
                            ...p,
                            existingState:
                              option.value as ProjectWizardInput["existingState"],
                          }))
                        }
                        className="h-4 w-4 accent-blue"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-summary" className="text-sm font-semibold">
                  Project Goals &amp; Key Requirements{" "}
                  <span aria-hidden="true">*</span>
                </label>
                <span id="wiz-summary-hint" className="text-xs text-muted-dark">
                  Outline core features, user roles, or problems to solve
                  (minimum 20 characters).
                </span>
                <textarea
                  id="wiz-summary"
                  name="projectSummary"
                  rows={5}
                  required
                  aria-describedby="wiz-summary-hint"
                  value={values.projectSummary}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, projectSummary: e.target.value }))
                  }
                  className="field-control min-h-[140px] border border-ink/25 bg-paper/40 p-3.5 text-ink-text"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-refs" className="text-sm font-semibold">
                  Reference Links or Existing Site{" "}
                  <span className="font-normal text-muted-dark">(optional)</span>
                </label>
                <input
                  id="wiz-refs"
                  name="referenceLinks"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  value={values.referenceLinks ?? ""}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, referenceLinks: e.target.value }))
                  }
                  placeholder="https://..."
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                />
              </div>
            </div>
          </section>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <section aria-labelledby="step-4-heading">
            <h2
              id="step-4-heading"
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-ink-text focus:outline-none"
            >
              Step 4: Budget &amp; Timeline
            </h2>
            <p className="mt-1 text-sm text-muted-dark">
              Helps us tailor architecture recommendations and milestone sizing.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-budget" className="text-sm font-semibold">
                  Estimated Budget <span aria-hidden="true">*</span>
                </label>
                <select
                  id="wiz-budget"
                  name="estimatedBudget"
                  required
                  value={values.estimatedBudget}
                  onChange={(e) =>
                    setValues((p) => ({
                      ...p,
                      estimatedBudget: e.target.value,
                    }))
                  }
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                >
                  <option value="">Select budget range...</option>
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="wiz-timeline" className="text-sm font-semibold">
                  Target Timeline <span aria-hidden="true">*</span>
                </label>
                <select
                  id="wiz-timeline"
                  name="projectTimeline"
                  required
                  value={values.projectTimeline}
                  onChange={(e) =>
                    setValues((p) => ({
                      ...p,
                      projectTimeline: e.target.value,
                    }))
                  }
                  className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
                >
                  <option value="">Select timeline...</option>
                  {timelineOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-semibold text-ink-text">
                  Preferred Follow-Up Channel <span aria-hidden="true">*</span>
                </legend>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {(["Email", "WhatsApp", "Discovery Call"] as const).map(
                    (channel) => (
                      <label
                        key={channel}
                        className={cn(
                          "flex min-h-12 cursor-pointer items-center gap-2.5 border px-3.5 text-sm font-medium",
                          values.preferredChannel === channel
                            ? "border-blue bg-blue/5 text-ink-text"
                            : "border-ink/15 bg-paper/30"
                        )}
                      >
                        <input
                          type="radio"
                          name="preferredChannel"
                          value={channel}
                          checked={values.preferredChannel === channel}
                          onChange={() =>
                            setValues((p) => ({
                              ...p,
                              preferredChannel: channel,
                            }))
                          }
                          className="h-4 w-4 accent-blue"
                        />
                        <span>{channel}</span>
                      </label>
                    )
                  )}
                </div>
              </fieldset>
            </div>
          </section>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <section aria-labelledby="step-5-heading">
            <h2
              id="step-5-heading"
              ref={stepHeadingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-ink-text focus:outline-none"
            >
              Step 5: Review &amp; Submit
            </h2>
            <p className="mt-1 text-sm text-muted-dark">
              Confirm your details before sending your project brief.
            </p>

            <dl className="mt-6 divide-y divide-ink/10 border border-ink/12 bg-paper/40">
              <div className="grid gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="font-mono text-xs uppercase text-muted-dark">
                  Contact
                </dt>
                <dd className="text-sm font-medium text-ink-text sm:col-span-2">
                  {values.fullName} ({values.email})
                  {values.company ? ` — ${values.company}` : ""}
                  {values.phone ? ` • ${values.phone}` : ""}
                </dd>
              </div>
              <div className="grid gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="font-mono text-xs uppercase text-muted-dark">
                  Services
                </dt>
                <dd className="text-sm font-medium text-ink-text sm:col-span-2">
                  {values.services.join(", ")}
                </dd>
              </div>
              <div className="grid gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="font-mono text-xs uppercase text-muted-dark">
                  Project
                </dt>
                <dd className="text-sm text-ink-text sm:col-span-2">
                  <p className="font-semibold">{values.projectTitle}</p>
                  <p className="mt-1 whitespace-pre-line text-muted-dark">
                    {values.projectSummary}
                  </p>
                </dd>
              </div>
              <div className="grid gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="font-mono text-xs uppercase text-muted-dark">
                  Budget &amp; Timeline
                </dt>
                <dd className="text-sm font-medium text-ink-text sm:col-span-2">
                  {values.estimatedBudget} &bull; {values.projectTimeline} &bull;
                  Follow-up via {values.preferredChannel}
                </dd>
              </div>
            </dl>
          </section>
        )}

        {/* Navigation Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
          <div>
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex min-h-12 items-center gap-2 border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink-text hover:border-ink"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
            )}
          </div>

          <div>
            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-12 items-center gap-2 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-blue"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-h-12 items-center gap-2 bg-lime px-7 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Submitting Brief...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Project Brief</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
