/**
 * Shared submit helper for the contact and enrolment forms.
 *
 * Uses fetch rather than axios so the forms stop shipping a 30KB HTTP client
 * for two POST requests, and — more importantly — it surfaces the server's
 * error message instead of swallowing it. Both forms previously caught the
 * failure, cleared every field and showed nothing, so a visitor lost what they
 * had typed and believed the message had been sent.
 */

const GENERIC_ERROR =
  "Something went wrong. Please try again, or reach us on WhatsApp.";

export type SubmitOutcome =
  | { ok: true }
  | { ok: false; message: string };

export async function submitForm(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<SubmitOutcome> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // A non-JSON body (proxy error page, gateway timeout) must not throw past
    // the caller — fall back to the generic message.
    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.success) {
      return {
        ok: false,
        message:
          typeof data?.error === "string" ? data.error : GENERIC_ERROR,
      };
    }

    return { ok: true };
  } catch {
    // Network failure, offline, or the request was aborted.
    return {
      ok: false,
      message:
        "We could not reach the server. Please check your connection and try again.",
    };
  }
}
