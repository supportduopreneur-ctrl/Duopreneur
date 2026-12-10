import { NextResponse } from "next/server";
import { saveCallBooking } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  isBotSubmission,
  sanitizePlainText,
  scheduleCallSchema,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`schedule-call:${ip}`, 5, 10 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many booking attempts. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = scheduleCallSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review your booking details and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (isBotSubmission(parsed.data.websiteUrl, parsed.data.startedAt)) {
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 202 });
    }

    const sanitized = {
      fullName: sanitizePlainText(parsed.data.fullName),
      email: sanitizePlainText(parsed.data.email).toLowerCase(),
      phone: sanitizePlainText(parsed.data.phone ?? ""),
      company: sanitizePlainText(parsed.data.company ?? ""),
      callTopic: sanitizePlainText(parsed.data.callTopic),
      callFormat: sanitizePlainText(parsed.data.callFormat),
      preferredDate: sanitizePlainText(parsed.data.preferredDate),
      preferredTimeSlot: sanitizePlainText(parsed.data.preferredTimeSlot),
      timezone: sanitizePlainText(parsed.data.timezone),
      agendaNotes: sanitizePlainText(parsed.data.agendaNotes ?? ""),
    };

    const saved = await saveCallBooking(sanitized, ip);

    try {
      await sendEnquiryNotification({
        subject: `[IMPORTANT • CALL REQUEST] ${sanitized.fullName} — ${sanitized.preferredDate} at ${sanitized.preferredTimeSlot}`,
        badge: "IMPORTANT • DISCOVERY CALL REQUEST",
        priority: "high",
        replyTo: sanitized.email,
        rows: [
          { label: "Booking ID", value: saved.id },
          { label: "Full Name", value: sanitized.fullName },
          { label: "Email", value: sanitized.email },
          { label: "Phone", value: sanitized.phone || "Not provided" },
          { label: "Company", value: sanitized.company || "Not provided" },
          { label: "Topic", value: sanitized.callTopic },
          { label: "Format", value: sanitized.callFormat },
          { label: "Preferred Date", value: sanitized.preferredDate },
          { label: "Time Slot", value: sanitized.preferredTimeSlot },
          { label: "Timezone", value: sanitized.timezone },
          { label: "Agenda Notes", value: sanitized.agendaNotes || "None" },
        ],
      });
    } catch (mailError) {
      console.error("[schedule-call-api] Notification failed:", mailError);
    }

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        message: `Call request confirmed for ${sanitized.preferredDate} at ${sanitized.preferredTimeSlot} (${sanitized.timezone}). We will send your calendar invite shortly.`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[schedule-call-api] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to schedule your call right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
