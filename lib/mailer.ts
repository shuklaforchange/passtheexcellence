import "server-only";

import { randomUUID } from "node:crypto";
import { Resend } from "resend";

let resend: Resend | null = null;

const SEND_TIMEOUT_MS = 8_000;
const MAX_SEND_ATTEMPTS = 2;

/** Safe to log: never includes provider messages, credentials or form data. */
class EmailDeliveryError extends Error {
  constructor(
    readonly code: string,
    readonly statusCode: number | null = null
  ) {
    super(`Email delivery failed (${code}).`);
    this.name = "EmailDeliveryError";
  }
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new EmailDeliveryError(`missing_${name.toLowerCase()}`);
  }
  return value;
}

type SubmissionEmail = {
  replyTo: string;
  subject: string;
  html: string;
};

/**
 * Send through Resend's HTTPS API. Configure lazily so builds do not need
 * credentials, and keep failures asynchronous so Sheet mirroring still runs.
 * One idempotency key covers both attempts, including an ambiguous timeout.
 * This deduplicates internal retries, not separate visitor form submissions.
 */
export async function sendSubmissionEmail(email: SubmissionEmail): Promise<void> {
  const from = requireEnv("RESEND_FROM");
  const to = requireEnv("RESEND_TO")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  if (!to.length || to.length > 50) {
    throw new EmailDeliveryError("invalid_resend_to");
  }

  resend ??= new Resend(requireEnv("RESEND_API_KEY"));
  const payload = { from, to, ...email };
  const idempotencyKey = `website-submission/${randomUUID()}`;

  for (let attempt = 1; attempt <= MAX_SEND_ATTEMPTS; attempt++) {
    const signal = AbortSignal.timeout(SEND_TIMEOUT_MS);
    const result = await resend.emails
      .send(payload, { idempotencyKey, signal })
      .catch(() => ({
        data: null,
        error: { name: "network_error", statusCode: null },
      }));

    if (!result.error && result.data?.id) return;

    // Resend resolves API failures as { error }; a resolved promise alone
    // does not mean the email was accepted. Do not expose its error.message.
    const statusCode = result.error?.statusCode ?? null;
    const code = signal.aborted
      ? "send_timeout"
      : result.error?.name ?? "invalid_resend_response";
    const retryable =
      !!result.error &&
      (statusCode === 429 ||
        (statusCode !== null && statusCode >= 500) ||
        (statusCode === null &&
          (signal.aborted || code === "network_error" || code === "application_error")));

    if (!retryable || attempt === MAX_SEND_ATTEMPTS) {
      throw new EmailDeliveryError(code, statusCode);
    }

    // Bound total send time to about 17 seconds; never retry authentication
    // or validation errors and never retry without the same idempotency key.
    await new Promise((resolve) => setTimeout(resolve, 1_000));
  }
}

/**
 * Mirrors a submission into the Google Sheet.
 *
 * Reads the server-only variable first and falls back to the historical
 * NEXT_PUBLIC_ name so an existing deployment keeps working before its env is
 * updated. The NEXT_PUBLIC_ form is inlined into the browser bundle, which
 * exposes the webhook to anyone who views source — move to the server-only
 * name and delete the public one.
 */
export async function mirrorToSheet(
  kind: "contact" | "enroll",
  payload: unknown
): Promise<void> {
  const url =
    kind === "contact"
      ? process.env.APPS_SCRIPTS_URL_CONTACT ??
        process.env.NEXT_PUBLIC_APPS_SCRIPTS_URL_CONTACT
      : process.env.APPS_SCRIPTS_URL_ENROLL ??
        process.env.NEXT_PUBLIC_APPS_SCRIPTS_URL_ENROLL;

  if (!url) return;

  // Apps Script can be slow or flaky; never let it hold a user request open.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8_000);

  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}
