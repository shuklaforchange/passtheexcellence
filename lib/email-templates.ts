import { escapeHtml, escapeHtmlMultiline } from "./validation";
import type { ContactSubmission, EnrollSubmission } from "./validation";

/**
 * HTML email bodies.
 *
 * Every interpolated value goes through escapeHtml/escapeHtmlMultiline. The
 * previous templates inlined raw submitted text, so a visitor could inject
 * arbitrary markup — links, hidden text, spoofed instructions — into the mail
 * an administrator opens.
 */

const SHELL_OPEN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:30px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:14px; overflow:hidden; box-shadow:0 10px 35px rgba(0,0,0,0.08);">`;

const SHELL_CLOSE = `      </table>
    </td></tr>
  </table>
</body>
</html>`;

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:10px 0; font-weight:600; width:140px; vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:10px 0;">${escapeHtml(value)}</td>
  </tr>`;
}

export function contactEmailHtml(data: ContactSubmission): string {
  return `${SHELL_OPEN}
        <tr>
          <td style="background:#5227FF; padding:24px 28px;">
            <h1 style="margin:0; font-size:22px; color:#ffffff; font-weight:600;">PASS The Excellence</h1>
            <p style="margin:6px 0 0; font-size:14px; color:#e0e0ff;">New Website Contact Submission</p>
          </td>
        </tr>
        <tr>
          <td style="padding:28px; color:#333333;">
            <p style="font-size:15px; margin:0 0 20px;">You have received a new inquiry via your website.</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin-bottom:24px;">
              ${row("Name", data.name)}
              ${row("Email", data.email)}
              ${row("Phone", data.phone || "-")}
              ${row("Subject", data.subject)}
            </table>
            <p style="font-size:14px; font-weight:600; margin-bottom:8px;">Message</p>
            <div style="background:#f1f3f7; padding:16px 18px; border-radius:10px; font-size:14px; line-height:1.6;">${escapeHtmlMultiline(data.message)}</div>
          </td>
        </tr>
        <tr>
          <td style="background:#f8f9fc; padding:18px 28px; text-align:center;">
            <p style="margin:0; font-size:13px; color:#777;">
              &copy; ${new Date().getFullYear()} PASS The Excellence<br/>
              This message was generated automatically from your website.
            </p>
          </td>
        </tr>
${SHELL_CLOSE}`;
}

export function enrollEmailHtml(data: EnrollSubmission): string {
  return `${SHELL_OPEN}
        <tr>
          <td style="background:#5227FF; padding:20px 24px;">
            <h1 style="margin:0; font-size:22px; color:#ffffff; font-weight:600;">New Course Enrollment Request</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:24px; color:#333333;">
            <p style="font-size:15px; margin:0 0 16px;">Dear Sir,</p>
            <p style="font-size:15px; line-height:1.6; margin:0 0 20px;">
              I would like to enroll in the <strong>${escapeHtml(data.course)}</strong> course.
              My preferred class schedule is <strong>${escapeHtml(data.schedule)}</strong>.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
              ${row("Name", data.name)}
              ${row("Email", data.email)}
              ${row("Phone", data.phone)}
            </table>
            <p style="font-size:14px; font-weight:600; margin-bottom:8px;">Message:</p>
            <p style="font-size:14px; line-height:1.6; background:#f3f4f6; padding:12px 14px; border-radius:8px; margin:0;">${escapeHtmlMultiline(data.message)}</p>
          </td>
        </tr>
        <tr>
          <td style="background:#f9fafb; padding:16px 24px; text-align:center;">
            <p style="margin:0; font-size:13px; color:#777777;">
              This inquiry was submitted via the PASS The Excellence website.
            </p>
          </td>
        </tr>
${SHELL_CLOSE}`;
}
