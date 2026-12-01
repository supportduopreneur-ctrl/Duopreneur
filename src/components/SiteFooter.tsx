import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  brandConfig,
  getActiveSocials,
  getContactEmailHref,
  getWhatsAppHref,
} from "@/config/brand";
import { BrandMark } from "@/components/BrandMark";
import { CurrentYear } from "@/components/CurrentYear";

export function SiteFooter() {
  const activeSocials = getActiveSocials();
  const emailHref = getContactEmailHref();
  const whatsAppHref = getWhatsAppHref();
  const isExternalWhatsApp = whatsAppHref.startsWith("https://");

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      {/* Subtle geometric accent strip */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-lime/60 to-blue/60"
      />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark />
              <div>
                <span className="block font-display text-lg font-bold text-white">
                  {brandConfig.name}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Digital Product Engineering
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {brandConfig.description}
            </p>
            <p className="mt-3 font-mono text-xs text-lime">
              {brandConfig.tagline}
            </p>

            {activeSocials.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {activeSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-lime hover:text-lime"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-5 font-mono text-[11px] text-muted">
                Social channels configurable via{" "}
                <code className="text-white/80">brand.ts</code>
              </p>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-white/80 hover:text-lime">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/80 hover:text-lime">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/80 hover:text-lime">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-white/80 hover:text-lime">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/process" className="text-white/80 hover:text-lime">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-white/80 hover:text-lime">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/schedule-call" className="text-white/80 hover:text-lime">
                  Schedule a Call
                </Link>
              </li>
              <li>
                <Link href="/submit-review" className="text-white/80 hover:text-lime">
                  Submit Review
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-lime">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/website-development"
                  className="text-white/80 hover:text-lime"
                >
                  Web Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="text-white/80 hover:text-lime"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-development"
                  className="text-white/80 hover:text-lime"
                >
                  E-commerce
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ui-ux-design"
                  className="text-white/80 hover:text-lime"
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-software-development"
                  className="text-white/80 hover:text-lime"
                >
                  Custom Software
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-solutions"
                  className="text-white/80 hover:text-lime"
                >
                  AI Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Direct Channels
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={emailHref}
                className="flex items-start gap-2.5 text-white/85 transition-colors hover:text-lime"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <span>
                  {brandConfig.contact.email
                    ? brandConfig.contact.email
                    : "Email via Project Enquiry Form"}
                </span>
              </a>

              {isExternalWhatsApp ? (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-white/85 transition-colors hover:text-lime"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <Link
                  href={whatsAppHref}
                  className="flex items-start gap-2.5 text-white/85 transition-colors hover:text-lime"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                    aria-hidden="true"
                  />
                  <span>Request WhatsApp Callback</span>
                </Link>
              )}

              {brandConfig.contact.location && (
                <p className="flex items-start gap-2.5 text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                  <span>{brandConfig.contact.location}</span>
                </p>
              )}

              <div className="pt-2">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Footer Baseline Wordmark */}
        <div
          aria-hidden="true"
          className="mt-14 select-none border-t border-white/10 pt-8"
        >
          <p className="font-display text-[clamp(2.5rem,9vw,7rem)] font-bold leading-none tracking-tighter text-white/[0.04]">
            {brandConfig.name.toUpperCase()}
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; <CurrentYear /> {brandConfig.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
