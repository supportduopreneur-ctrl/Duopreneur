import { NextResponse } from "next/server";
import { saveContactEnquiry } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  contactEnquirySchema,
  isBotSubmission,
  sanitizePlainText,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many requests submitted from your connection. Please wait a few minutes and try again.",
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

    const parsed = contactEnquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (isBotSubmission(parsed.data.websiteUrl, parsed.data.startedAt)) {
      // Quietly reject automated spam without leaking detection rules
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 202 });
    }

    const sanitized = {
      fullName: sanitizePlainText(parsed.data.fullName),
      email: sanitizePlainText(parsed.data.email).toLowerCase(),
      phone: sanitizePlainText(parsed.data.phone ?? ""),
      company: sanitizePlainText(parsed.data.company ?? ""),
      serviceRequired: sanitizePlainText(parsed.data.serviceRequired),
      estimatedBudget: sanitizePlainText(parsed.data.estimatedBudget),
      projectTimeline: sanitizePlainText(parsed.data.projectTimeline),
      projectDescription: sanitizePlainText(parsed.data.projectDescription),
    };

    const saved = await saveContactEnquiry(sanitized, ip);

    try {
      await sendEnquiryNotification({
        subject: `[IMPORTANT • CLIENT MESSAGE] ${sanitized.fullName} — ${sanitized.serviceRequired}`,
        badge: "IMPORTANT • CLIENT MESSAGE",
        priority: "high",
        replyTo: sanitized.email,
        rows: [
          { label: "Reference ID", value: saved.id },
          { label: "Full Name", value: sanitized.fullName },
          { label: "Email", value: sanitized.email },
          { label: "Phone", value: sanitized.phone || "Not provided" },
          { label: "Company", value: sanitized.company || "Not provided" },
          { label: "Service Required", value: sanitized.serviceRequired },
          { label: "Estimated Budget", value: sanitized.estimatedBudget },
          { label: "Project Timeline", value: sanitized.projectTimeline },
          { label: "Project Description", value: sanitized.projectDescription },
        ],
      });
    } catch (mailError) {
      console.error("[contact-api] Notification delivery failed:", mailError);
    }

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        message:
          "Thank you. Your enquiry has been received and logged securely.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[contact-api] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to process your enquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
