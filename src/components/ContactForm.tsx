"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  budgetOptions,
  contactEnquirySchema,
  serviceOptions,
  timelineOptions,
  type ContactEnquiryInput,
} from "@/lib/validation";
import { trackConversionEvent } from "@/components/ConsentAnalytics";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof ContactEnquiryInput, string>>;

const initialState: ContactEnquiryInput = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  serviceRequired: "",
  estimatedBudget: "",
  projectTimeline: "",
  projectDescription: "",
  websiteUrl: "",
  startedAt: undefined,
};

export function ContactForm() {
  const [values, setValues] = useState<ContactEnquiryInput>(initialState);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const validateSingleField = (
    field: keyof ContactEnquiryInput,
    nextValues: ContactEnquiryInput
  ): string | undefined => {
    const result = contactEnquirySchema.safeParse(nextValues);
    if (result.success) return undefined;
    const errors = result.error.flatten().fieldErrors;
    return errors[field]?.[0];
  };

  const handleChange = (
    field: keyof ContactEnquiryInput,
    nextValue: string
  ) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);

    if (fieldErrors[field]) {
      const err = validateSingleField(field, nextValues);
      setFieldErrors((prev) => ({
        ...prev,
        [field]: err,
      }));
    }
  };

  const handleBlur = (field: keyof ContactEnquiryInput) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateSingleField(field, values);
    setFieldErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    const payload: ContactEnquiryInput = {
      ...values,
      startedAt: startedAtRef.current || Date.now(),
    };

    const parsed = contactEnquirySchema.safeParse(payload);
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const nextErrors: FieldErrors = {};
      (Object.keys(flat) as (keyof ContactEnquiryInput)[]).forEach((key) => {
        if (flat[key]?.[0]) nextErrors[key] = flat[key]?.[0];
      });
      setFieldErrors(nextErrors);

      const firstInvalid = Object.keys(nextErrors)[0];
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      }
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await response.json()) as {
        ok: boolean;
        id?: string;
        message?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !json.ok) {
        if (json.fieldErrors) {
          const mapped: FieldErrors = {};
          Object.entries(json.fieldErrors).forEach(([k, v]) => {
            if (v?.[0]) mapped[k as keyof ContactEnquiryInput] = v[0];
          });
          setFieldErrors(mapped);
        }
        setStatus("error");
        setServerMessage(
          json.message || "Something went wrong. Please check your entries."
        );
        return;
      }

      setStatus("success");
      setReferenceId(json.id || "");
      setServerMessage(
        json.message || "Thank you! Your enquiry has been received."
      );
      trackConversionEvent("contact_form_submit", {
        service: values.serviceRequired,
      });
      setValues(initialState);
      setTouched({});
      setFieldErrors({});
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while submitting your enquiry. Please try again."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="border border-ink/12 bg-white p-6 sm:p-8"
    >
      <div className="border-b border-ink/10 pb-5">
        <h2
          id="contact-form-heading"
          className="font-display text-2xl font-bold text-ink-text"
        >
          Send a Project Enquiry
        </h2>
        <p className="mt-1 text-sm text-muted-dark">
          Fields marked with <span aria-hidden="true">*</span> are required.
        </p>
      </div>

      {/* Honeypot Spam Trap */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="contact-websiteUrl">Leave this field empty</label>
        <input
          id="contact-websiteUrl"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.websiteUrl ?? ""}
          onChange={(e) => handleChange("websiteUrl", e.target.value)}
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 border border-blue/30 bg-blue/5 p-4 text-sm text-ink-text"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-blue"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Enquiry Submitted Successfully</p>
            <p className="mt-1 text-muted-dark">{serverMessage}</p>
            {referenceId && (
              <p className="mt-1 font-mono text-xs text-blue">
                Reference ID: {referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-red-600/30 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-fullName"
            className="text-sm font-semibold text-ink-text"
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "contact-fullName-err" : undefined
            }
            className={cn(
              "field-control border px-3.5 text-ink-text",
              fieldErrors.fullName
                ? "border-red-600 bg-red-50/40"
                : "border-ink/25 bg-paper/40"
            )}
          />
          {fieldErrors.fullName && (
            <span
              id="contact-fullName-err"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.fullName}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-sm font-semibold text-ink-text"
          >
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "contact-email-err" : undefined
            }
            className={cn(
              "field-control border px-3.5 text-ink-text",
              fieldErrors.email
                ? "border-red-600 bg-red-50/40"
                : "border-ink/25 bg-paper/40"
            )}
          />
          {fieldErrors.email && (
            <span
              id="contact-email-err"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.email}
            </span>
          )}
        </div>

        {/* Phone (Optional) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-phone"
            className="text-sm font-semibold text-ink-text"
          >
            Phone Number <span className="font-normal text-muted-dark">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            value={values.phone ?? ""}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
          />
        </div>

        {/* Company (Optional) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-company"
            className="text-sm font-semibold text-ink-text"
          >
            Company Name <span className="font-normal text-muted-dark">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            enterKeyHint="next"
            value={values.company ?? ""}
            onChange={(e) => handleChange("company", e.target.value)}
            onBlur={() => handleBlur("company")}
            className="field-control border border-ink/25 bg-paper/40 px-3.5 text-ink-text"
          />
        </div>

        {/* Service Required */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="contact-serviceRequired"
            className="text-sm font-semibold text-ink-text"
          >
            Service Required <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-serviceRequired"
            name="serviceRequired"
            required
            value={values.serviceRequired}
            onChange={(e) => handleChange("serviceRequired", e.target.value)}
            onBlur={() => handleBlur("serviceRequired")}
            aria-invalid={Boolean(fieldErrors.serviceRequired)}
            aria-describedby={
              fieldErrors.serviceRequired
                ? "contact-serviceRequired-err"
                : undefined
            }
            className={cn(
              "field-control border px-3.5 text-ink-text",
              fieldErrors.serviceRequired
                ? "border-red-600 bg-red-50/40"
                : "border-ink/25 bg-paper/40"
            )}
          >
            <option value="">Select a service...</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.serviceRequired && (
            <span
              id="contact-serviceRequired-err"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.serviceRequired}
            </span>
          )}
        </div>

        {/* Estimated Budget */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-estimatedBudget"
            className="text-sm font-semibold text-ink-text"
          >
            Estimated Budget <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-estimatedBudget"
            name="estimatedBudget"
            required
            value={values.estimatedBudget}
            onChange={(e) => handleChange("estimatedBudget", e.target.value)}
            onBlur={() => handleBlur("estimatedBudget")}
            aria-invalid={Boolean(fieldErrors.estimatedBudget)}
            aria-describedby={
              fieldErrors.estimatedBudget
                ? "contact-estimatedBudget-err"
                : undefined
            }
            className={cn(
              "field-control border px-3.5 text-ink-text",
              fieldErrors.estimatedBudget
                ? "border-red-600 bg-red-50/40"
                : "border-ink/25 bg-paper/40"
            )}
          >
            <option value="">Select budget range...</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.estimatedBudget && (
            <span
              id="contact-estimatedBudget-err"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.estimatedBudget}
            </span>
          )}
        </div>

        {/* Project Timeline */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-projectTimeline"
            className="text-sm font-semibold text-ink-text"
          >
            Project Timeline <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-projectTimeline"
            name="projectTimeline"
            required
            value={values.projectTimeline}
            onChange={(e) => handleChange("projectTimeline", e.target.value)}
            onBlur={() => handleBlur("projectTimeline")}
            aria-invalid={Boolean(fieldErrors.projectTimeline)}
            aria-describedby={
              fieldErrors.projectTimeline
                ? "contact-projectTimeline-err"
                : undefined
            }
            className={cn(
              "field-control border px-3.5 text-ink-text",
              fieldErrors.projectTimeline
                ? "border-red-600 bg-red-50/40"
                : "border-ink/25 bg-paper/40"
            )}
          >
            <option value="">Select target timeline...</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.projectTimeline && (
            <span
              id="contact-projectTimeline-err"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.projectTimeline}
            </span>
          )}
        </div>

        {/* Project Description */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="contact-projectDescription"
            className="text-sm font-semibold text-ink-text"
          >
            Project Description <span aria-hidden="true">*</span>
          </label>
          <span
            id="contact-desc-hint"
            className="text-xs text-muted-dark"
          >
            Share your core objectives, target users, and any key integrations
            (minimum 20 characters).
          </span>
          <textarea
            id="contact-projectDescription"
            name="projectDescription"
            rows={5}
            required
            value={values.projectDescription}
            onChange={(e) => handleChange("projectDescription", e.target.value)}
            onBlur={() => handleBlur("projectDescription")}
            aria-invalid={Boolean(fieldErrors.projectDescription)}
            aria-describedby={
              fieldErrors.projectDescription
                ? "contact-desc-hint contact-projectDescription-err"
                : "contact-desc-hint"
            }
            className={cn(
              "field-control min-h-[140px] border p-3.5 text-ink-text",
              fieldErrors.projectDescription && touched.projectDescription
                ? "border-red-600 bg-red-50/40"
                : "border-ink/25 bg-paper/40"
            )}
          />
          {fieldErrors.projectDescription && (
            <span
              id="contact-projectDescription-err"
              className="text-xs font-medium text-red-700"
            >
              {fieldErrors.projectDescription}
            </span>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted-dark">
          Protected with server validation &amp; rate limiting.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center justify-center gap-2 bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Project Enquiry</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
