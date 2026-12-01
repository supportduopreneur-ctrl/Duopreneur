import { z } from "zod";

export const budgetOptions = [
  "Under $3,000 (Focused MVP / Website)",
  "$3,000 – $8,000",
  "$8,000 – $20,000",
  "$20,000 – $50,000",
  "$50,000+ (Enterprise / Multi-Phase)",
  "Need Guidance / Not Sure Yet",
] as const;

export const timelineOptions = [
  "Immediate (Within 2 weeks)",
  "1 – 2 months",
  "2 – 4 months",
  "4+ months / Ongoing Retainer",
  "Flexible",
] as const;

export const serviceOptions = [
  "Custom Website Development",
  "Full-Stack Web Application Development",
  "E-commerce Development",
  "Mobile Application Development",
  "Custom Software Development",
  "UI/UX Design",
  "Backend Development & API Integration",
  "SaaS Product Development",
  "AI-Powered Solutions",
  "Database Design & System Integration",
  "Website Maintenance & Technical Support",
  "SEO & Digital Growth Services",
] as const;

export const callTopics = [
  "15-Min Quick Intro & Feasibility",
  "30-Min Project Scope & Architecture",
  "45-Min Existing Codebase / Product Audit",
] as const;

export const callFormats = [
  "Google Meet",
  "Zoom Video",
  "WhatsApp Call",
  "Phone Call",
] as const;

export const callTimeSlots = [
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
  "07:30 PM",
] as const;

export const contactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .max(100, "Company name must be 100 characters or fewer.")
    .optional()
    .or(z.literal("")),
  serviceRequired: z
    .string()
    .trim()
    .min(1, "Please select the primary service you need."),
  estimatedBudget: z
    .string()
    .trim()
    .min(1, "Please select an estimated budget range."),
  projectTimeline: z
    .string()
    .trim()
    .min(1, "Please select a target timeline."),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters describing your project.")
    .max(3000, "Description must be 3000 characters or fewer."),
  websiteUrl: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().optional(),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;

export const projectWizardSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  services: z
    .array(z.string().trim().min(1))
    .min(1, "Please select at least one required service."),
  projectTitle: z
    .string()
    .trim()
    .min(3, "Please provide a short project title or product name.")
    .max(140),
  projectSummary: z
    .string()
    .trim()
    .min(20, "Please describe your goals and scope in at least 20 characters.")
    .max(4000),
  existingState: z.enum(["greenfield", "existing-codebase", "redesign"]),
  referenceLinks: z.string().trim().max(500).optional().or(z.literal("")),
  estimatedBudget: z
    .string()
    .trim()
    .min(1, "Please select an estimated budget range."),
  projectTimeline: z
    .string()
    .trim()
    .min(1, "Please select your preferred timeline."),
  preferredChannel: z.enum(["Email", "WhatsApp", "Discovery Call"]),
  websiteUrl: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().optional(),
});

export type ProjectWizardInput = z.infer<typeof projectWizardSchema>;

export const scheduleCallSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  callTopic: z.string().trim().min(1, "Please select a call topic."),
  callFormat: z.string().trim().min(1, "Please select a meeting format."),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid date."),
  preferredTimeSlot: z
    .string()
    .trim()
    .min(1, "Please select a preferred time slot."),
  timezone: z.string().trim().min(1, "Timezone is required.").max(80),
  agendaNotes: z.string().trim().max(1500).optional().or(z.literal("")),
  websiteUrl: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().optional(),
});

export type ScheduleCallInput = z.infer<typeof scheduleCallSchema>;

export const clientReviewSchema = z.object({
  clientName: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  roleOrTitle: z.string().trim().max(100).optional().or(z.literal("")),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or project organization.")
    .max(120),
  projectName: z
    .string()
    .trim()
    .min(2, "Please enter the project name.")
    .max(140),
  projectType: z
    .string()
    .trim()
    .min(1, "Please select the type of engagement."),
  rating: z
    .number()
    .int()
    .min(1, "Rating must be between 1 and 5.")
    .max(5, "Rating must be between 1 and 5."),
  feedback: z
    .string()
    .trim()
    .min(25, "Please share at least 25 characters of feedback.")
    .max(2000),
  consentToPublish: z.boolean(),
  websiteUrl: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().optional(),
});

export type ClientReviewInput = z.infer<typeof clientReviewSchema>;

export function sanitizePlainText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isBotSubmission(honeypot?: string, startedAt?: number): boolean {
  if (honeypot && honeypot.trim().length > 0) return true;
  if (typeof startedAt === "number" && startedAt > 0) {
    const elapsedMs = Date.now() - startedAt;
    if (elapsedMs >= 0 && elapsedMs < 1200) return true;
  }
  return false;
}
