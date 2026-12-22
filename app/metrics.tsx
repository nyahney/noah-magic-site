"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

type EventName = "Inquiry started" | "Inquiry sent" | "Inquiry failed" | "Gallery opened"
  | "Video opened" | "Availability clicked" | "Email clicked" | "Phone clicked";

export function record(event: EventName, detail?: { placement: string } | { film: string }) {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production") {
    // Tracking failures must never turn an accepted inquiry into an error.
    try {
      track(event, detail);
    } catch {
      return;
    }
  }
}

// Avoid sending URL parameters, fragments, form values or contact destinations.
function cleanUrl<T extends { url: string }>(event: T) {
  return { ...event, url: event.url.split(/[?#]/)[0] };
}

export function Metrics() {
  useEffect(() => {
    function clicked(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.dataset.booking) record("Availability clicked", { placement: link.dataset.booking });
      if (link?.protocol === "mailto:") record("Email clicked");
      if (link?.protocol === "tel:") record("Phone clicked");
    }
    document.addEventListener("click", clicked);
    return () => document.removeEventListener("click", clicked);
  }, []);

  return (
    <>
      <Analytics beforeSend={cleanUrl} />
      <SpeedInsights beforeSend={cleanUrl} />
    </>
  );
}
