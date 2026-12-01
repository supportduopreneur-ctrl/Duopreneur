import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  brandConfig,
  getActiveSocials,
  getContactEmailHref,
  getWhatsAppHref,
} from "@/config/brand";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Start a conversation with ${brandConfig.name}. Send your project requirements, schedule a discovery call, or launch our guided project scoping form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const activeSocials = getActiveSocials();
  const emailHref = getContactEmailHref();
  const whatsAppHref = getWhatsAppHref();
  const isExternalWhatsApp = whatsAppHref.startsWith("https://");

  return (
    <>
      <section className="relative border-b border-white/10 bg-ink pb-16 pt-16 text-white sm:pb-20 sm:pt-20">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
            Contact &amp; Project Enquiry
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&rsquo;s Discuss What You&rsquo;re Building
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Share your project goals, book a live discovery call, or send your
            technical questions below. Every enquiry goes directly to our
            engineering lead team.
          </p>
        </div>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            <aside id="direct-channels" className="space-y-6 lg:col-span-4">
              <div className="border border-lime/30 bg-ink-elevated p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
                  Live Consultation
                </p>
                <h2 className="mt-3 flex items-center gap-2 font-display text-xl font-bold text-white">
                  <Calendar className="h-5 w-5 text-lime" aria-hidden="true" />
                  <span>Schedule a Discovery Call</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Pick a date and time slot directly to discuss scope,
                  architecture, and delivery milestones with our engineering
                  team.
                </p>
                <Link
                  href="/schedule-call"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-lime px-4 py-3 text-sm font-semibold text-ink hover:bg-white"
                >
                  <span>Book a Call Slot</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="border border-white/10 bg-ink-surface p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue">
                  Direct Channels
                </p>
                <div className="mt-5 space-y-4">
                  <div className="border-b border-white/10 pb-4">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                      <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
                      Business Email
                    </p>
                    {brandConfig.contact.email ? (
                      <a
                        href={emailHref}
                        className="mt-1.5 block font-display text-base font-bold text-white hover:text-lime"
                      >
                        {brandConfig.contact.email}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm text-muted">
                        Direct email not finalized yet—use the enquiry form to
                        receive a direct reply.
                      </p>
                    )}
                  </div>

                  <div className="border-b border-white/10 pb-4">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                      <MessageCircle
                        className="h-4 w-4 text-lime"
                        aria-hidden="true"
                      />
                      WhatsApp
                    </p>
                    {isExternalWhatsApp ? (
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 bg-lime px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink hover:bg-white"
                      >
                        <span>Start WhatsApp Chat</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm text-muted">
                        WhatsApp number pending configuration in{" "}
                        <code className="text-white/90">brand.ts</code>. Leave
                        your phone number in the form for a WhatsApp callback.
                      </p>
                    )}
                  </div>

                  {brandConfig.contact.location && (
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                        <MapPin
                          className="h-4 w-4 text-blue"
                          aria-hidden="true"
                        />
                        Location
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-white">
                        {brandConfig.contact.location}
                      </p>
                    </div>
                  )}

                  {activeSocials.length > 0 && (
                    <div className="pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Social Profiles
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {activeSocials.map((s) => (
                          <a
                            key={s.id}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-lime hover:text-lime"
                          >
                            <span>{s.label}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="border border-white/10 bg-ink-surface p-6 text-white">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue">
                  Need Structured Scoping?
                </p>
                <h2 className="mt-3 font-display text-xl font-bold text-white">
                  Guided 5-Step Project Brief
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Select multiple services, specify codebase state, and review
                  your full brief before submitting.
                </p>
                <Link
                  href="/start-a-project"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:border-lime hover:text-lime"
                >
                  <span>Launch Project Planner</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
