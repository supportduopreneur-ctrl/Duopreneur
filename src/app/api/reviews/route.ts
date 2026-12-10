import { NextResponse } from "next/server";
import { saveClientReview } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  clientReviewSchema,
  isBotSubmission,
  sanitizePlainText,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`reviews:${ip}`, 5, 10 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many review submissions from your connection. Please wait a few minutes.",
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

    const parsed = clientReviewSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check your review fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (isBotSubmission(parsed.data.websiteUrl, parsed.data.startedAt)) {
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 202 });
    }

    const sanitized = {
      clientName: sanitizePlainText(parsed.data.clientName),
      roleOrTitle: sanitizePlainText(parsed.data.roleOrTitle ?? ""),
      company: sanitizePlainText(parsed.data.company),
      projectName: sanitizePlainText(parsed.data.projectName),
      projectType: sanitizePlainText(parsed.data.projectType),
      rating: parsed.data.rating,
      feedback: sanitizePlainText(parsed.data.feedback),
      consentToPublish: parsed.data.consentToPublish,
    };

    const saved = await saveClientReview(sanitized, ip);

    try {
      await sendEnquiryNotification({
        subject: `[CLIENT REVIEW] ${sanitized.clientName} (${sanitized.rating}/5) — ${sanitized.projectName}`,
        badge: "CLIENT REVIEW SUBMITTED",
        priority: "normal",
        replyTo: process.env.ENQUIRY_NOTIFY_TO || "noreply@localhost",
        rows: [
          { label: "Review ID", value: saved.id },
          { label: "Client Name", value: sanitized.clientName },
          { label: "Role", value: sanitized.roleOrTitle || "Not provided" },
          { label: "Company", value: sanitized.company },
          { label: "Project Name", value: sanitized.projectName },
          { label: "Project Type", value: sanitized.projectType },
          { label: "Rating", value: `${sanitized.rating} / 5` },
          {
            label: "Consent to Publish",
            value: sanitized.consentToPublish ? "Yes" : "Internal Only",
          },
          { label: "Feedback", value: sanitized.feedback },
        ],
      });
    } catch (mailError) {
      console.error("[reviews-api] Notification failed:", mailError);
    }

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        message:
          "Thank you for sharing your feedback! Our team will verify and publish approved reviews.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[reviews-api] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to save your review right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
