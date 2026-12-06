import { NextResponse } from "next/server";

import { enrollEmailHtml } from "@/lib/email-templates";
import { mirrorToSheet, sendSubmissionEmail } from "@/lib/mailer";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { sanitizeHeader, validateEnroll } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function POST(request: Request) {
  const limit = rateLimit(`enroll:${clientKey(request)}`, {
    limit: 5,
    windowMs: 60_000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many requests. Please try again in a minute.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const result = validateEnroll(body);
  if (!result.ok) {
    return NextResponse.json(
      { success: false, error: result.errors[0], errors: result.errors },
      { status: 400 }
    );
  }

  const data = result.data;

  try {
    const [, mail] = await Promise.allSettled([
      mirrorToSheet("enroll", data),
      sendSubmissionEmail({
        replyTo: data.email,
        subject: sanitizeHeader(`Willing to enroll in ${data.course}`),
        html: enrollEmailHtml(data),
      }),
    ]);

    if (mail.status === "rejected") throw mail.reason;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[enroll] delivery failed:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "We could not submit your enrollment right now. Please try again or reach us on WhatsApp.",
      },
      { status: 502 }
    );
  }
}
