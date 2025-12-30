import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    // Read body ONCE
    const body = await req.json();
    const { name, email, message, phone, course, schedule } = body;

    // =========================
    // SAVE TO GOOGLE SHEETS
    // (DO NOT TOUCH — AS REQUESTED)
    // =========================
    const res = await fetch(process.env.NEXT_PUBLIC_APPS_SCRIPTS_URL_ENROLL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      redirect: "follow",
    });

    const text = await res.text();
    console.log("APPS SCRIPT RESPONSE:", res.status, text);

    // Setup SMTP transporter (matches your env vars)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true, // SSL for port 465
      auth: {
        user: process.env.SMTP_USER, // ✅ FIXED
        pass: process.env.SMTP_PASS,
      },
    });

    // Send email
    await transporter.sendMail({
      from: process.env.SMTP_FROM, // ✅ FIXED
      to: process.env.SMTP_TO, // ✅ FIXED
      subject: `Willing to enroll in ${course}`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Course Enrollment Request</title>
</head>
<body style="margin:0; padding:0; background-color:#f5f7fb; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px;">
    <tr>
      <td align="center">
        
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 8px 30px rgba(0,0,0,0.08);">

          <tr>
            <td style="background:#5227FF; padding:20px 24px;">
              <h1 style="margin:0; font-size:22px; color:#ffffff; font-weight:600;">
                New Course Enrollment Request
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding:24px; color:#333333;">
              <p style="font-size:15px; margin:0 0 16px;">Dear Sir,</p>

              <p style="font-size:15px; line-height:1.6; margin:0 0 20px;">
                I would like to enroll in the <strong>${course}</strong> course.
                My preferred class schedule is <strong>${schedule}</strong>.
              </p>

              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                <tr>
                  <td style="padding:8px 0; font-size:14px;"><strong>Name:</strong></td>
                  <td style="padding:8px 0; font-size:14px;">${name}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-size:14px;"><strong>Email:</strong></td>
                  <td style="padding:8px 0; font-size:14px;">${email}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-size:14px;"><strong>Phone:</strong></td>
                  <td style="padding:8px 0; font-size:14px;">${phone}</td>
                </tr>
              </table>

              <p style="font-size:14px; font-weight:600; margin-bottom:8px;">Message:</p>
              <p style="font-size:14px; line-height:1.6; background:#f3f4f6; padding:12px 14px; border-radius:8px; margin:0;">
                ${message}
              </p>
            </td>
          </tr>

          <tr>
            <td style="background:#f9fafb; padding:16px 24px; text-align:center;">
              <p style="margin:0; font-size:13px; color:#777777;">
                This inquiry was submitted via the PASS The Excellence website.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
