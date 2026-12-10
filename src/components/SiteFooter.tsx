import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  brandConfig,
  getActiveSocials,
  getContactEmailHref,
  getWhatsAppHref,
} from "@/config/brand";
import { BrandMark, BrandWordmark } from "@/components/BrandMark";
import { CurrentYear } from "@/components/CurrentYear";

export function SiteFooter() {
  const activeSocials = getActiveSocials();
  const emailHref = getContactEmailHref();
  const whatsAppHref = getWhatsAppHref();
  const isExternalWhatsApp = whatsAppHref.startsWith("https://");

  return (
    <footer className="relative overflow-x-clip border-t border-line bg-surface text-slate-ink">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#2B3E47] via-[#0D8F76] to-[#2B59FF]"
      />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="min-w-0 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark />
              <div>
                <BrandWordmark className="block text-lg" />
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {brandConfig.tagline}
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {brandConfig.description}
            </p>

            {activeSocials.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {activeSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium text-slate-ink transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-5 font-mono text-[11px] text-muted">
                Social channels configurable via{" "}
                <code className="text-slate-ink">brand.ts</code>
              </p>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-ink">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-muted hover:text-emerald-brand">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-emerald-brand">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted hover:text-emerald-brand">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-muted hover:text-emerald-brand">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/process" className="text-muted hover:text-emerald-brand">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-muted hover:text-emerald-brand">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/schedule-call" className="text-muted hover:text-emerald-brand">
                  Schedule a Call
                </Link>
              </li>
              <li>
                <Link href="/submit-review" className="text-muted hover:text-emerald-brand">
                  Submit Review
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-emerald-brand">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-ink">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/website-development"
                  className="text-muted hover:text-emerald-brand"
                >
                  Web Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="text-muted hover:text-emerald-brand"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-development"
                  className="text-muted hover:text-emerald-brand"
                >
                  E-commerce
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ui-ux-design"
                  className="text-muted hover:text-emerald-brand"
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-software-development"
                  className="text-muted hover:text-emerald-brand"
                >
                  Custom Software
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-solutions"
                  className="text-muted hover:text-emerald-brand"
                >
                  AI Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-ink">
              Direct Channels
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={emailHref}
                className="flex items-start gap-2.5 text-slate-ink transition-colors hover:text-emerald-brand"
              >
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                  aria-hidden="true"
                />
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
                  className="flex items-start gap-2.5 text-slate-ink transition-colors hover:text-emerald-brand"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                    aria-hidden="true"
                  />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <Link
                  href={whatsAppHref}
                  className="flex items-start gap-2.5 text-slate-ink transition-colors hover:text-emerald-brand"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                    aria-hidden="true"
                  />
                  <span>Request WhatsApp Callback</span>
                </Link>
              )}

              {brandConfig.contact.location && (
                <p className="flex items-start gap-2.5 text-muted">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                    aria-hidden="true"
                  />
                  <span>{brandConfig.contact.location}</span>
                </p>
              )}

              <div className="pt-2">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-brand px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-emerald-deep"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Architectural Baseline */}
        <div
          aria-hidden="true"
          className="mt-10 select-none overflow-hidden border-t border-line pt-6 sm:mt-12"
        >
          <p className="font-display text-[clamp(2rem,10vw,6.5rem)] font-bold leading-none tracking-tighter text-slate-ink/[0.05]">
            DUOPRENEUR
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-5 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; <CurrentYear /> {brandConfig.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-emerald-brand">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-emerald-brand"
            >
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-emerald-brand">
              Cookie Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
