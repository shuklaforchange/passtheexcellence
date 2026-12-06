/**
 * Input validation and escaping for the public form endpoints.
 *
 * Both /api/send-email and /api/enroll accept unauthenticated input from the
 * open internet and render it into HTML emails. Everything that crosses that
 * boundary must be length-capped, type-checked and escaped here.
 */

/** Upper bounds, chosen to be generous for humans and hostile to abuse. */
export const LIMITS = {
  name: 120,
  email: 254,
  phone: 32,
  subject: 160,
  course: 120,
  schedule: 60,
  message: 4000,
} as const;

/**
 * Escapes the five characters that can break out of HTML text or attribute
 * context. Applied to every interpolated value in the email templates so a
 * submitted `<a href=...>` or `<script>` cannot reshape the message an admin
 * opens in their inbox.
 */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escapes for HTML and converts newlines to <br> for free-text blocks. */
export function escapeHtmlMultiline(value: unknown): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

/**
 * Strips CR/LF from values that end up in mail headers (subject lines).
 * Without this, a newline in `subject` lets a submitter inject extra headers
 * such as `Bcc:` — classic email header injection.
 */
export function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function readField(
  source: Record<string, unknown>,
  key: string,
  maxLength: number
): string {
  const raw = source[key];
  if (typeof raw !== "string") return "";
  return raw.trim().slice(0, maxLength);
}

// Deliberately permissive: the goal is to reject obvious junk, not to police
// the RFC 5322 grammar. Real deliverability is verified by the mail server.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; errors: string[] };

export type ContactSubmission = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export function validateContact(
  body: unknown
): ValidationResult<ContactSubmission> {
  const errors: string[] = [];
  if (typeof body !== "object" || body === null) {
    return { ok: false, errors: ["Request body must be a JSON object."] };
  }
  const source = body as Record<string, unknown>;

  const data: ContactSubmission = {
    name: readField(source, "name", LIMITS.name),
    email: readField(source, "email", LIMITS.email),
    phone: readField(source, "phone", LIMITS.phone),
    subject: readField(source, "subject", LIMITS.subject),
    message: readField(source, "message", LIMITS.message),
  };

  if (data.name.length < 2) errors.push("Please enter your full name.");
  if (!EMAIL_PATTERN.test(data.email))
    errors.push("Please enter a valid email address.");
  if (!data.subject) errors.push("Please choose a subject.");
  if (data.message.length < 5)
    errors.push("Please write a slightly longer message.");

  return errors.length ? { ok: false, errors } : { ok: true, data };
}

export type EnrollSubmission = {
  name: string;
  email: string;
  phone: string;
  course: string;
  schedule: string;
  message: string;
};

export function validateEnroll(
  body: unknown
): ValidationResult<EnrollSubmission> {
  const errors: string[] = [];
  if (typeof body !== "object" || body === null) {
    return { ok: false, errors: ["Request body must be a JSON object."] };
  }
  const source = body as Record<string, unknown>;

  const data: EnrollSubmission = {
    name: readField(source, "name", LIMITS.name),
    email: readField(source, "email", LIMITS.email),
    phone: readField(source, "phone", LIMITS.phone),
    course: readField(source, "course", LIMITS.course),
    schedule: readField(source, "schedule", LIMITS.schedule),
    message: readField(source, "message", LIMITS.message),
  };

  if (data.name.length < 2) errors.push("Please enter your full name.");
  if (!EMAIL_PATTERN.test(data.email))
    errors.push("Please enter a valid email address.");
  if (data.phone.length < 6)
    errors.push("Please enter a phone number we can reach you on.");
  if (!data.course) errors.push("Please select a course.");

  return errors.length ? { ok: false, errors } : { ok: true, data };
}
