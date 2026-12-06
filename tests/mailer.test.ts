import { describe, expect, it, vi } from "vitest";

const email = {
  replyTo: "visitor@example.net",
  subject: "New inquiry",
  html: "<p>Hello</p>",
};

describe("Resend delivery", () => {
  it("sends via the HTTPS API with configured addresses and visitor Reply-To", async () => {
    vi.stubEnv("RESEND_TO", "team@example.com, admissions@example.com");
    const fetchMock = vi.mocked(fetch).mockResolvedValue(Response.json({ id: "email-123" }));
    const { sendSubmissionEmail } = await import("@/lib/mailer");

    await expect(sendSubmissionEmail(email)).resolves.toBeUndefined();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(options?.method).toBe("POST");
    expect(JSON.parse(options?.body as string)).toMatchObject({
      from: "Website <forms@example.com>",
      to: ["team@example.com", "admissions@example.com"],
      reply_to: email.replyTo,
      subject: email.subject,
      html: email.html,
    });
    const headers = new Headers(options?.headers);
    expect(headers.get("authorization")).toBe("Bearer re_test_key");
    expect(headers.get("idempotency-key")).toMatch(/^website-submission\//);
    expect(options?.signal).toBeInstanceOf(AbortSignal);
  });

  it.each([400, 401, 403, 422])("rejects HTTP %i without retrying or exposing provider details", async (status) => {
    const fetchMock = vi.mocked(fetch).mockResolvedValue(Response.json({
      name: "validation_error",
      statusCode: status,
      message: "Sensitive provider details and re_secret_key",
    }, { status }));
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    const failure = await sendSubmissionEmail(email).catch((error: Error) => error);

    expect(failure).toMatchObject({ code: "validation_error", statusCode: status });
    expect(String(failure)).not.toMatch(/Sensitive|re_secret_key/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each([429, 500, 503])("retries HTTP %i once using identical payload and idempotency key", async (status) => {
    vi.useFakeTimers();
    const fetchMock = vi.mocked(fetch)
      .mockResolvedValueOnce(Response.json({ name: "application_error", message: "Retry", statusCode: status }, { status }))
      .mockResolvedValueOnce(Response.json({ id: "email-retried" }));
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    const pending = sendSubmissionEmail(email);
    const assertion = expect(pending).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(1_000);
    await assertion;

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const [, first] = fetchMock.mock.calls[0];
    const [, second] = fetchMock.mock.calls[1];
    expect(second?.body).toBe(first?.body);
    expect(new Headers(second?.headers).get("idempotency-key"))
      .toBe(new Headers(first?.headers).get("idempotency-key"));
  });

  it("does not retry a validation error even when the provider omits its statusCode", async () => {
    vi.mocked(fetch).mockResolvedValue(Response.json({
      name: "validation_error", message: "Invalid sender",
    }, { status: 403 }));
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    await expect(sendSubmissionEmail(email)).rejects.toMatchObject({ code: "validation_error" });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("bounds network-failure retries and sets an eight-second timeout per attempt", async () => {
    vi.useFakeTimers();
    const timeout = vi.spyOn(AbortSignal, "timeout");
    const fetchMock = vi.mocked(fetch);
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    const assertion = expect(sendSubmissionEmail(email)).rejects.toMatchObject({ statusCode: null });
    await vi.advanceTimersByTimeAsync(1_000);
    await assertion;

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(timeout).toHaveBeenNthCalledWith(1, 8_000);
    expect(timeout).toHaveBeenNthCalledWith(2, 8_000);
  });

  it("handles an aborted request as a bounded delivery failure", async () => {
    vi.useFakeTimers();
    vi.spyOn(AbortSignal, "timeout").mockImplementation(() => AbortSignal.abort());
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    const assertion = expect(sendSubmissionEmail(email)).rejects.toMatchObject({ code: "send_timeout" });
    await vi.advanceTimersByTimeAsync(1_000);
    await assertion;
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it.each(["RESEND_API_KEY", "RESEND_FROM", "RESEND_TO"])("requires %s at send time, not import time", async (name) => {
    vi.stubEnv(name, "  ");
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    await expect(sendSubmissionEmail(email)).rejects.toMatchObject({
      code: `missing_${name.toLowerCase()}`,
    });
    expect(fetch).not.toHaveBeenCalled();
  });

  it("does not report success for a provider response without an email ID", async () => {
    vi.mocked(fetch).mockResolvedValue(Response.json({}));
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    await expect(sendSubmissionEmail(email)).rejects.toMatchObject({ code: "invalid_resend_response" });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("uses a different idempotency key for a separate submission", async () => {
    vi.mocked(fetch).mockImplementation(async () => Response.json({ id: "email-123" }));
    const { sendSubmissionEmail } = await import("@/lib/mailer");
    await sendSubmissionEmail(email);
    await sendSubmissionEmail(email);
    const calls = vi.mocked(fetch).mock.calls;
    expect(new Headers(calls[0][1]?.headers).get("idempotency-key"))
      .not.toBe(new Headers(calls[1][1]?.headers).get("idempotency-key"));
  });
});

describe("existing Google Sheets mirror", () => {
  it.each(["contact", "enroll"] as const)("preserves the legacy %s webhook and payload", async (kind) => {
    const key = kind.toUpperCase();
    vi.stubEnv(`NEXT_PUBLIC_APPS_SCRIPTS_URL_${key}`, "https://script.example.com/legacy");
    vi.mocked(fetch).mockResolvedValue(new Response("OK"));
    const { mirrorToSheet } = await import("@/lib/mailer");
    const payload = { name: "Visitor", message: "Hello" };
    await mirrorToSheet(kind, payload);
    expect(fetch).toHaveBeenCalledWith("https://script.example.com/legacy", expect.objectContaining({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: expect.any(AbortSignal),
    }));
  });

  it("continues preferring the server-only webhook", async () => {
    vi.stubEnv("APPS_SCRIPTS_URL_CONTACT", "https://script.example.com/server");
    vi.stubEnv("NEXT_PUBLIC_APPS_SCRIPTS_URL_CONTACT", "https://script.example.com/legacy");
    vi.mocked(fetch).mockResolvedValue(new Response("OK"));
    const { mirrorToSheet } = await import("@/lib/mailer");
    await mirrorToSheet("contact", {});
    expect(vi.mocked(fetch).mock.calls[0][0]).toBe("https://script.example.com/server");
  });

  it("skips mirroring when no webhook is configured", async () => {
    const { mirrorToSheet } = await import("@/lib/mailer");
    await mirrorToSheet("contact", {});
    expect(fetch).not.toHaveBeenCalled();
  });
});
