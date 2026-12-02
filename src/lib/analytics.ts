"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;

/**
 * Fires GA4 and optional Google Ads conversion events when a lead form is submitted.
 */
export function trackLeadSubmission(params: {
  service: string;
  source: string;
  city?: string;
}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  window.gtag("event", "generate_lead", {
    event_category: "Lead Form",
    event_label: params.service,
    service_name: params.service,
    form_source: params.source,
    city_state: params.city || "Unspecified",
    value: 1,
    currency: "INR",
  });

  if (GOOGLE_ADS_ID && GOOGLE_ADS_LEAD_LABEL) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}`,
      value: 1.0,
      currency: "INR",
    });
  }
}

/**
 * Fires GA4 contact intent events when visitors click Call or WhatsApp links.
 */
export function trackContactClick(method: "call" | "whatsapp", location: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  window.gtag("event", method === "call" ? "contact_call" : "contact_whatsapp", {
    event_category: "Contact Intent",
    event_label: location,
    contact_method: method,
  });
}
