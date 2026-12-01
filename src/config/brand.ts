/**
 * Centralized Brand & Agency Configuration
 * ----------------------------------------
 * Update this single file (and optional NEXT_PUBLIC_* environment variables)
 * to finalize the agency name, domain, contact channels, social links,
 * analytics IDs, and palette tokens across the entire website.
 */

export interface SocialLink {
  id: "github" | "linkedin" | "x" | "instagram";
  label: string;
  href: string;
}

export const brandConfig = {
  // Temporary professional placeholder until the final agency name is chosen
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "VektorCraft",
  legalName: process.env.NEXT_PUBLIC_BRAND_LEGAL_NAME || "VektorCraft Digital Studio",
  isPlaceholderBrand: !process.env.NEXT_PUBLIC_BRAND_NAME,
  shortMark: "VC",
  tagline: "Precision software engineering for ambitious digital products.",
  description:
    "An independent software development studio helping businesses, startups, and founders design, engineer, and scale custom web, mobile, SaaS, and AI products.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  colors: {
    midnightInk: "#101820",
    midnightSurface: "#16202B",
    midnightElevated: "#1C2836",
    electricLime: "#C7F36B",
    warmOffWhite: "#F5F4EF",
    warmSurface: "#ECEAE2",
    digitalBlue: "#5B6CFF",
    textLight: "#FFFFFF",
    textDark: "#1B242B",
    mutedText: "#9BA5AC",
    mutedDark: "#53606B",
  },

  contact: {
    // Configure via environment variables; empty strings avoid displaying fabricated info.
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    whatsappPrefill:
      "Hello! I would like to discuss a software development project.",
    // Keep null until an office address / city is finalized
    location: process.env.NEXT_PUBLIC_COMPANY_LOCATION || null,
    responseWindow: "Within 1 business day",
  },

  // Populate finalized social URLs via env or directly here
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    },
    {
      id: "x",
      label: "X (Twitter)",
      href: process.env.NEXT_PUBLIC_SOCIAL_X || "",
    },
  ] satisfies SocialLink[],

  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID || "",
    googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
} as const;

export function getActiveSocials(): SocialLink[] {
  return brandConfig.socials.filter((item) => item.href.trim().length > 0);
}

export function getContactEmailHref(): string {
  return brandConfig.contact.email
    ? `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent("Project Enquiry")}`
    : "/contact";
}

export function getWhatsAppHref(): string {
  const digits = brandConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  if (!digits) {
    return "/contact?channel=whatsapp";
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    brandConfig.contact.whatsappPrefill
  )}`;
}
