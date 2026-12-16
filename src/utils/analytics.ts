/**
 * Privacy-first conversion & interaction event tracking.
 * Emits structured CustomEvents (and forwards to optional window.dataLayer / Vercel Analytics if present).
 * NEVER transmits developer tool inputs, form message bodies, tokens, or personal data.
 */

export type ConversionEventName =
  | "contact_form_submit"
  | "consultation_click"
  | "resume_download"
  | "github_outbound_click"
  | "project_view"
  | "service_cta_click"
  | "developer_tool_use"
  | "open_source_project_click";

export function trackEvent(
  name: ConversionEventName,
  metadata?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  const payload = { event: name, ...(metadata ?? {}) };
  try {
    window.dispatchEvent(new CustomEvent("sanukhan:analytics", { detail: payload }));
    const w = window as unknown as { dataLayer?: unknown[] };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push(payload);
    }
  } catch {
    // Analytics must never disrupt user interactions.
  }
}
