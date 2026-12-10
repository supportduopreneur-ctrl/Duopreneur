import { NextResponse } from "next/server";
import { saveProjectEnquiry } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  isBotSubmission,
  projectWizardSchema,
  sanitizePlainText,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`project-enquiry:${ip}`, 5, 10 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many submissions from your connection. Please wait a few minutes before trying again.",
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

    const parsed = projectWizardSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please verify all required project details.",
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
      services: parsed.data.services.map(sanitizePlainText),
      projectTitle: sanitizePlainText(parsed.data.projectTitle),
      projectSummary: sanitizePlainText(parsed.data.projectSummary),
      existingState: parsed.data.existingState,
      referenceLinks: sanitizePlainText(parsed.data.referenceLinks ?? ""),
      estimatedBudget: sanitizePlainText(parsed.data.estimatedBudget),
      projectTimeline: sanitizePlainText(parsed.data.projectTimeline),
      preferredChannel: parsed.data.preferredChannel,
    };

    const saved = await saveProjectEnquiry(sanitized, ip);

    try {
      await sendEnquiryNotification({
        subject: `[IMPORTANT • PROJECT BRIEF] ${sanitized.fullName} — ${sanitized.projectTitle}`,
        badge: "IMPORTANT • CLIENT PROJECT BRIEF",
        priority: "high",
        replyTo: sanitized.email,
        rows: [
          { label: "Reference ID", value: saved.id },
          { label: "Full Name", value: sanitized.fullName },
          { label: "Email", value: sanitized.email },
          { label: "Phone", value: sanitized.phone || "Not provided" },
          { label: "Company", value: sanitized.company || "Not provided" },
          { label: "Project Title", value: sanitized.projectTitle },
          { label: "Services", value: sanitized.services.join(", ") },
          { label: "Starting Point", value: sanitized.existingState },
          {
            label: "Reference Links",
            value: sanitized.referenceLinks || "None",
          },
          { label: "Estimated Budget", value: sanitized.estimatedBudget },
          { label: "Timeline", value: sanitized.projectTimeline },
          { label: "Preferred Channel", value: sanitized.preferredChannel },
          { label: "Project Summary", value: sanitized.projectSummary },
        ],
      });
    } catch (mailError) {
      console.error("[project-enquiry-api] Notification failed:", mailError);
    }

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        message:
          "Your project brief has been submitted. We will review your scope and follow up within 1 business day.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[project-enquiry-api] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to save your project brief right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
