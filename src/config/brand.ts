/**
 * Centralized Brand & Agency Configuration — Duopreneur
 * -----------------------------------------------------
 * Single source of truth for company identity, tagline,
 * palette tokens, contact channels, social links, and analytics.
 */

export interface SocialLink {
  id: "github" | "linkedin" | "x" | "instagram";
  label: string;
  href: string;
}

export const brandConfig = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "Duopreneur",
  legalName: process.env.NEXT_PUBLIC_BRAND_LEGAL_NAME || "Duopreneur",
  isPlaceholderBrand: false,
  shortMark: "DP",
  tagline: "Your Vision, Our Technology",
  description:
    "An independent software development studio helping businesses, startups, and founders design, engineer, and scale custom web, mobile, SaaS, and AI products.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  colors: {
    canvas: "#FFFFFF",
    surface: "#F4F8F7",
    elevated: "#EBF2F0",
    slate: "#1E2C33",
    emerald: "#0D8F76",
    emeraldHover: "#09705C",
    cobalt: "#2B59FF",
    muted: "#52646E",
  },

  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    whatsappPrefill:
      "Hello Duopreneur! I would like to discuss a software development project.",
    location: process.env.NEXT_PUBLIC_COMPANY_LOCATION || null,
    responseWindow: "Within 1 business day",
  },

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
    ? `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent("Project Enquiry — Duopreneur")}`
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
