import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

/**
 * Shared SMTP transport.
 *
 * The route handlers previously built a fresh transporter per request, which
 * meant a new TLS handshake on every submission. One pooled transport is
 * reused across requests in the same process instead.
 */
let transporter: Transporter | null = null;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getTransporter(): Transporter {
  if (transporter) return transporter;

  const port = Number(process.env.SMTP_PORT ?? 465);
  transporter = nodemailer.createTransport({
    host: requireEnv("SMTP_HOST"),
    port,
    // Implicit TLS on 465; STARTTLS on 587 and friends.
    secure: port === 465,
    auth: {
      user: requireEnv("SMTP_USER"),
      pass: requireEnv("SMTP_PASS"),
    },
    pool: true,
    maxConnections: 3,
    maxMessages: 50,
  });

  return transporter;
}

export const MAIL_FROM = () => requireEnv("SMTP_FROM");
export const MAIL_TO = () => requireEnv("SMTP_TO");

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
