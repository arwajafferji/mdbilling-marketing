"use client";

import { useEffect } from "react";

/**
 * Fires a GA4 `generate_lead` conversion whenever a Formspree form submits.
 *
 * Listens on the document rather than wiring an onSubmit into each form. That
 * keeps both lead forms as plain server-rendered markup with a native `action`
 * — so if analytics is blocked, absent, or fails to load, the form still
 * posts exactly as before. Tracking can never break lead capture.
 *
 * The form's own `name` attribute, or its action URL, identifies which form
 * fired so the two can be told apart in GA4.
 */
export default function LeadTracking() {
  useEffect(() => {
    function onSubmit(e: Event) {
      const form = e.target as HTMLFormElement | null;
      const action = form?.action ?? "";
      if (!action.includes("formspree.io")) return;

      const w = window as unknown as { gtag?: (...a: unknown[]) => void };
      w.gtag?.("event", "generate_lead", {
        form_name: form?.getAttribute("name") ?? action.split("/").pop(),
        currency: "USD",
        value: 1,
      });
    }

    document.addEventListener("submit", onSubmit, true);
    return () => document.removeEventListener("submit", onSubmit, true);
  }, []);

  return null;
}
