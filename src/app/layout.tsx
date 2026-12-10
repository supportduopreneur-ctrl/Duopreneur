import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { brandConfig, getActiveSocials } from "@/config/brand";
import { MotionProvider } from "@/components/MotionPrimitives";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: brandConfig.colors.canvas,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.siteUrl),
  title: {
    default: `${brandConfig.name} — ${brandConfig.tagline}`,
    template: `%s | ${brandConfig.name}`,
  },
  description: brandConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: brandConfig.siteUrl,
    siteName: brandConfig.name,
    title: `${brandConfig.name} — ${brandConfig.tagline}`,
    description: brandConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandConfig.name} — ${brandConfig.tagline}`,
    description: brandConfig.description,
  },
  verification: brandConfig.analytics.googleSiteVerification
    ? { google: brandConfig.analytics.googleSiteVerification }
    : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const socials = getActiveSocials().map((s) => s.href);
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brandConfig.legalName,
    slogan: brandConfig.tagline,
    url: brandConfig.siteUrl,
    description: brandConfig.description,
    ...(brandConfig.contact.email ? { email: brandConfig.contact.email } : {}),
    ...(socials.length > 0 ? { sameAs: socials } : {}),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-sans text-slate-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" className="min-w-0 flex-1">
            {children}
          </main>
          <SiteFooter />
          <ConsentAnalytics />
        </MotionProvider>
      </body>
    </html>
  );
}
