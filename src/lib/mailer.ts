import nodemailer from "nodemailer";
import { brandConfig } from "@/config/brand";
import { escapeHtml } from "@/lib/validation";

interface NotificationEmailPayload {
  subject: string;
  replyTo: string;
  badge?: string;
  priority?: "high" | "normal";
  rows: { label: string; value: string }[];
}

export async function sendEnquiryNotification(
  payload: NotificationEmailPayload
): Promise<"resend" | "smtp" | "not-configured"> {
  const notifyTo = process.env.ENQUIRY_NOTIFY_TO?.trim();
  if (!notifyTo) {
    return "not-configured";
  }

  const isHighPriority = (payload.priority ?? "high") === "high";
  const badgeText = payload.badge || "IMPORTANT • CLIENT NOTIFICATION";
  const badgeColor = isHighPriority ? "#0D8F76" : "#2B59FF";
  const priorityHeaders: Record<string, string> = isHighPriority
    ? {
        "X-Priority": "1 (Highest)",
        "X-MSMail-Priority": "High",
        Importance: "high",
      }
    : {};

  const textBody = payload.rows
    .map((r) => `${r.label}: ${r.value}`)
    .join("\n");

  const htmlRows = payload.rows
    .map(
      (r) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;vertical-align:top;">${escapeHtml(
          r.label
        )}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">${escapeHtml(
          r.value
        ).replace(/\n/g, "<br/>")}</td></tr>`
    )
    .join("");

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0D281E;max-width:640px;">
      <p style="margin:0 0 10px;">
        <span style="display:inline-block;background:${badgeColor};color:#ffffff;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:4px 10px;border-radius:999px;">
          ${escapeHtml(badgeText)}
        </span>
      </p>
      <h2 style="margin:0 0 12px;">${escapeHtml(brandConfig.name)} — ${escapeHtml(
    payload.subject
  )}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
    </div>
  `;

  // Option 1: Resend API
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom = process.env.RESEND_FROM_EMAIL?.trim();
  if (resendKey && resendFrom) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: resendFrom,
        to: [notifyTo],
        reply_to: payload.replyTo,
        subject: payload.subject,
        headers: priorityHeaders,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend API error (${res.status})`);
    }
    return "resend";
  }

  // Option 2: SMTP via Nodemailer
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser;

  if (smtpHost && smtpUser && smtpPass && smtpFrom) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: smtpFrom,
      to: notifyTo,
      replyTo: payload.replyTo,
      subject: payload.subject,
      headers: priorityHeaders,
      text: textBody,
      html: htmlBody,
    });

    return "smtp";
  }

  return "not-configured";
}
