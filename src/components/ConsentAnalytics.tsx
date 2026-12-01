"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { brandConfig } from "@/config/brand";

const CONSENT_STORAGE_KEY = "agency_analytics_consent";
const CONSENT_EVENT = "agency-consent-change";

type ConsentState = "unknown" | "granted" | "denied" | "ssr";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readConsentSnapshot(): ConsentState {
  if (typeof window === "undefined") return "ssr";
  const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (saved === "granted" || saved === "denied") return saved;
  return "unknown";
}

function getServerConsentSnapshot(): ConsentState {
  return "ssr";
}

function subscribeConsent(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

export function trackConversionEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (stored !== "granted" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params ?? {});
}

export function ConsentAnalytics() {
  const gaId = brandConfig.analytics.gaMeasurementId;
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsentSnapshot,
    getServerConsentSnapshot
  );

  const updateConsent = useCallback((next: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, next);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  }, []);

  if (!gaId) {
    return null;
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === "unknown" && (
        <aside
          aria-label="Cookie and analytics preferences"
          className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-line bg-white p-4 text-xs text-slate-ink shadow-2xl"
        >
          <p className="font-semibold text-slate-ink">Analytics Consent</p>
          <p className="mt-1.5 leading-relaxed text-muted">
            We use optional Google Analytics 4 solely after your consent to
            understand enquiry traffic. Read our{" "}
            <Link href="/cookie-policy" className="text-emerald-brand underline">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateConsent("granted")}
              className="rounded-lg bg-emerald-brand px-3 py-1.5 font-semibold text-white hover:bg-emerald-deep"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => updateConsent("denied")}
              className="rounded-lg border border-line px-3 py-1.5 font-medium text-slate-ink hover:border-emerald-brand"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
