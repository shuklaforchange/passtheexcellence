import { NextResponse } from "next/server";

import { contactEmailHtml } from "@/lib/email-templates";
import { MAIL_FROM, MAIL_TO, getTransporter, mirrorToSheet } from "@/lib/mailer";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { sanitizeHeader, validateContact } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientKey(request)}`, {
    limit: 5,
    windowMs: 60_000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many messages sent. Please try again in a minute.",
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

  const result = validateContact(body);
  if (!result.ok) {
    return NextResponse.json(
      { success: false, error: result.errors[0], errors: result.errors },
      { status: 400 }
    );
  }

  const data = result.data;

  try {
    // The Sheet mirror is a nice-to-have; a failure there must not cost us the
    // email, which is how the team actually sees the enquiry. Previously a
    // throwing fetch aborted the whole handler before sendMail ran.
    const [, mail] = await Promise.allSettled([
      mirrorToSheet("contact", data),
      getTransporter().sendMail({
        from: MAIL_FROM(),
        to: MAIL_TO(),
        // Lets the team hit Reply and reach the visitor directly.
        replyTo: data.email,
        subject: sanitizeHeader(`New Website Inquiry – ${data.subject}`),
        html: contactEmailHtml(data),
      }),
    ]);

    if (mail.status === "rejected") throw mail.reason;

    return NextResponse.json({ success: true });
  } catch (error) {
    // Log the detail server-side; never hand SMTP internals to the client.
    console.error("[contact] delivery failed:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "We could not send your message right now. Please try again or reach us on WhatsApp.",
      },
      { status: 502 }
    );
  }
}
