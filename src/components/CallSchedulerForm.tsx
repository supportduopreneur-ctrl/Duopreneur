"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Video,
} from "lucide-react";
import {
  callFormats,
  callTimeSlots,
  callTopics,
  scheduleCallSchema,
  type ScheduleCallInput,
} from "@/lib/validation";
import { trackConversionEvent } from "@/components/ConsentAnalytics";
import { cn } from "@/lib/utils";

interface DateOption {
  iso: string;
  weekday: string;
  dayLabel: string;
}

const noopSubscribe = () => () => {};
const EMPTY_DATES: DateOption[] = [];
let cachedClientDates: DateOption[] | null = null;

function getClientDates(): DateOption[] {
  if (cachedClientDates) return cachedClientDates;
  const results: DateOption[] = [];
  const cursor = new Date();
  // Start from tomorrow so same-day scheduling conflicts are avoided
  cursor.setDate(cursor.getDate() + 1);

  while (results.length < 10) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      const iso = cursor.toISOString().slice(0, 10);
      const weekday = cursor.toLocaleDateString("en-US", { weekday: "short" });
      const dayLabel = cursor.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      results.push({ iso, weekday, dayLabel });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  cachedClientDates = results;
  return results;
}

function getServerDates(): DateOption[] {
  return EMPTY_DATES;
}

function getClientTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

function getServerTimezone(): string {
  return "UTC";
}

export function CallSchedulerForm() {
  const availableDates = useSyncExternalStore(
    noopSubscribe,
    getClientDates,
    getServerDates
  );
  const detectedTimezone = useSyncExternalStore(
    noopSubscribe,
    getClientTimezone,
    getServerTimezone
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [callTopic, setCallTopic] = useState<string>(callTopics[1]);
  const [callFormat, setCallFormat] = useState<string>(callFormats[0]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>(callTimeSlots[1]);
  const [agendaNotes, setAgendaNotes] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [confirmationMsg, setConfirmationMsg] = useState("");
  const [bookingId, setBookingId] = useState("");

  const mountTimeRef = useRef<number | null>(null);
  const effectiveDate = selectedDate || availableDates[0]?.iso || "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    const payload: ScheduleCallInput = {
      fullName,
      email,
      phone,
      company,
      callTopic,
      callFormat,
      preferredDate: effectiveDate,
      preferredTimeSlot: selectedSlot,
      timezone: detectedTimezone,
      agendaNotes,
      websiteUrl,
      startedAt: mountTimeRef.current ?? Date.now() - 5000,
    };

    const parsed = scheduleCallSchema.safeParse(payload);
    if (!parsed.success) {
      const firstErr =
        Object.values(parsed.error.flatten().fieldErrors).flat()[0] ||
        "Please verify all required booking details.";
      setErrorMsg(firstErr);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/schedule-call", {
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
        setErrorMsg(
          json.message || "Could not reserve your call slot. Please try again."
        );
        return;
      }

      setStatus("success");
      setBookingId(json.id || "");
      setConfirmationMsg(
        json.message || "Your discovery call request has been confirmed."
      );
      trackConversionEvent("schedule_call_submit", {
        topic: callTopic,
        format: callFormat,
      });
    } catch {
      setStatus("error");
      setErrorMsg("Network error while booking your slot. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-lime/40 bg-ink-surface p-8 text-white sm:p-12"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-7 w-7 shrink-0 text-lime"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
              Discovery Call Booked
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              We&rsquo;re looking forward to speaking with you, {fullName}.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              {confirmationMsg}
            </p>
            {bookingId && (
              <p className="mt-4 inline-block border border-white/15 bg-ink px-3 py-1.5 font-mono text-xs text-lime">
                Booking Reference: {bookingId}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/work"
                className="bg-lime px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
              >
                Explore Sample Case Studies
              </Link>
              <Link
                href="/"
                className="border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-lime"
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
      className="border border-white/10 bg-ink-surface p-6 text-white sm:p-10"
    >
      {/* Honeypot */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="call-websiteUrl">Leave empty</label>
        <input
          id="call-websiteUrl"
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
          className="mb-6 flex items-start gap-2.5 border border-red-400/40 bg-red-950/50 p-4 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Session Type, Date & Time Slot */}
        <div className="space-y-7 lg:col-span-7">
          <fieldset>
            <legend className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-lime">
              <Video className="h-4 w-4" aria-hidden="true" />
              1. Select Session Type &amp; Format
            </legend>

            <div className="mt-3 grid gap-2.5">
              {callTopics.map((topic) => (
                <label
                  key={topic}
                  className={cn(
                    "flex min-h-12 cursor-pointer items-center gap-3 border px-4 py-2.5 text-sm font-medium transition-colors",
                    callTopic === topic
                      ? "border-lime bg-lime/10 text-white"
                      : "border-white/15 bg-ink text-white/85 hover:border-white/35"
                  )}
                >
                  <input
                    type="radio"
                    name="callTopic"
                    value={topic}
                    checked={callTopic === topic}
                    onChange={() => setCallTopic(topic)}
                    className="h-4 w-4 accent-lime"
                  />
                  <span>{topic}</span>
                </label>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {callFormats.map((format) => {
                const active = callFormat === format;
                return (
                  <button
                    key={format}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCallFormat(format)}
                    className={cn(
                      "min-h-10 border px-3.5 py-2 text-xs font-semibold transition-colors",
                      active
                        ? "border-blue bg-blue text-white"
                        : "border-white/15 bg-ink text-muted hover:text-white"
                    )}
                  >
                    {format}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Date Picker */}
          <div>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-lime">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              2. Pick a Business Day
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {availableDates.map((d) => {
                const active = effectiveDate === d.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedDate(d.iso)}
                    className={cn(
                      "border p-3 text-left transition-colors",
                      active
                        ? "border-lime bg-lime text-ink"
                        : "border-white/15 bg-ink text-white hover:border-lime/50"
                    )}
                  >
                    <span
                      className={cn(
                        "block font-mono text-[10px] uppercase",
                        active ? "text-ink/80" : "text-muted"
                      )}
                    >
                      {d.weekday}
                    </span>
                    <span className="mt-0.5 block text-xs font-bold">
                      {d.dayLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slots */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-lime">
                <Clock className="h-4 w-4" aria-hidden="true" />
                3. Select Preferred Time
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <Globe className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                {detectedTimezone}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {callTimeSlots.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSlot(slot)}
                    className={cn(
                      "min-h-11 border px-3 py-2 font-mono text-xs font-semibold transition-colors",
                      active
                        ? "border-lime bg-lime/15 text-lime"
                        : "border-white/15 bg-ink text-white/85 hover:border-white/35"
                    )}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Contact Details & Agenda */}
        <div className="space-y-4 border-t border-white/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
            4. Your Details
          </p>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="call-name" className="text-sm font-semibold">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="call-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="field-control border border-white/20 bg-ink px-3.5 text-white"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="call-email" className="text-sm font-semibold">
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="call-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-control border border-white/20 bg-ink px-3.5 text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="call-phone" className="text-sm font-semibold">
                WhatsApp / Phone{" "}
                <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="call-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="field-control border border-white/20 bg-ink px-3.5 text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="call-company" className="text-sm font-semibold">
                Company{" "}
                <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="call-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="field-control border border-white/20 bg-ink px-3.5 text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="call-notes" className="text-sm font-semibold">
              What would you like to cover?{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="call-notes"
              name="agendaNotes"
              rows={3}
              value={agendaNotes}
              onChange={(e) => setAgendaNotes(e.target.value)}
              placeholder="Brief summary of your product idea, timeline, or technical questions..."
              className="field-control min-h-[100px] border border-white/20 bg-ink p-3.5 text-sm text-white placeholder:text-muted"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting" || !effectiveDate}
            className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-lime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Reserving Slot...</span>
              </>
            ) : (
              <>
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Confirm Discovery Call</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
