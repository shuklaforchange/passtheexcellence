import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();

    const { name, email, phone, subject, message } = body;

    // =========================
    // SMTP SETUP (FIXED)
    // =========================
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true, // SSL for 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // =========================
    // SAVE TO GOOGLE SHEETS
    // (DO NOT TOUCH — AS REQUESTED)
    // =========================
    const res = await fetch(process.env.NEXT_PUBLIC_APPS_SCRIPTS_URL_CONTACT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      redirect: "follow",
    });

    const text = await res.text();
    console.log("APPS SCRIPT RESPONSE:", res.status, text);

    // =========================
    // SEND EMAIL (FIXED + MODERN)
    // =========================
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_TO,
      subject: `New Website Inquiry – ${subject}`,
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>PASS The Excellence - New Inquiry</title>
</head>

<body style="margin:0; padding:0; background:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:30px 0;">
    <tr>
      <td align="center">

        <!-- Card -->
        <table width="600" cellpadding="0" cellspacing="0"
          style="background:#ffffff; border-radius:14px; overflow:hidden;
                 box-shadow:0 10px 35px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td style="background:#5227FF; padding:24px 28px;">
              <h1 style="margin:0; font-size:22px; color:#ffffff; font-weight:600;">
                PASS The Excellence
              </h1>
              <p style="margin:6px 0 0; font-size:14px; color:#e0e0ff;">
                New Website Contact Submission
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:28px; color:#333333;">

              <p style="font-size:15px; margin:0 0 20px;">
                You have received a new inquiry via your website.
              </p>

              <table width="100%" cellpadding="0" cellspacing="0"
                style="border-collapse:collapse; margin-bottom:24px;">

                <tr>
                  <td style="padding:10px 0; font-weight:600; width:140px;">Name</td>
                  <td style="padding:10px 0;">${name}</td>
                </tr>

                <tr>
                  <td style="padding:10px 0; font-weight:600;">Email</td>
                  <td style="padding:10px 0;">${email}</td>
                </tr>

                <tr>
                  <td style="padding:10px 0; font-weight:600;">Phone</td>
                  <td style="padding:10px 0;">${phone || "-"}</td>
                </tr>

                <tr>
                  <td style="padding:10px 0; font-weight:600;">Subject</td>
                  <td style="padding:10px 0;">${subject}</td>
                </tr>
              </table>

              <p style="font-size:14px; font-weight:600; margin-bottom:8px;">
                Message
              </p>

              <div style="background:#f1f3f7; padding:16px 18px;
                          border-radius:10px; font-size:14px; line-height:1.6;">
                ${message}
              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fc; padding:18px 28px; text-align:center;">
              <p style="margin:0; font-size:13px; color:#777;">
                © ${new Date().getFullYear()} PASS The Excellence<br/>
                This message was generated automatically from your website.
              </p>
            </td>
          </tr>

        </table>
        <!-- End Card -->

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
