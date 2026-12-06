import { describe, expect, it, vi } from "vitest";

const forms = [
  {
    name: "contact",
    endpoint: "/api/send-email",
    load: () => import("@/app/api/send-email/route"),
    payload: {
      name: "Test Visitor",
      email: "visitor@example.net",
      phone: "1234567890",
      subject: "Course enquiry",
      message: "Tell me more about your courses.",
    },
  },
  {
    name: "enroll",
    endpoint: "/api/enroll",
    load: () => import("@/app/api/enroll/route"),
    payload: {
      name: "Test Student",
      email: "student@example.net",
      phone: "1234567890",
      course: "German A1",
      schedule: "Evening",
      message: "I would like to enroll.",
    },
  },
];

describe.each(forms)("$name form endpoint", (form) => {
  const webhook = `https://script.example.com/${form.name}`;
  const request = (body: unknown = form.payload) => new Request(`http://localhost${form.endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": "192.0.2.1" },
    body: JSON.stringify(body),
  });

  function configureFetch({ sheetFails = false, emailFails = false } = {}) {
    vi.stubEnv(`NEXT_PUBLIC_APPS_SCRIPTS_URL_${form.name.toUpperCase()}`, webhook);
    vi.spyOn(console, "error").mockImplementation(() => {});
    return vi.mocked(fetch).mockImplementation(async (url) => {
      if (url === webhook) {
        if (sheetFails) throw new Error("Sheet unavailable");
        return new Response("OK");
      }
      if (url === "https://api.resend.com/emails") {
        return emailFails
          ? Response.json({ name: "validation_error", message: "Private provider details re_secret", statusCode: 403 }, { status: 403 })
          : Response.json({ id: "email-accepted" });
      }
      throw new Error(`Unexpected test URL: ${url}`);
    });
  }

  it("sends through Resend and mirrors the original validated payload", async () => {
    const fetchMock = configureFetch();
    const { POST } = await form.load();
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const sheetCall = fetchMock.mock.calls.find(([url]) => url === webhook);
    expect(JSON.parse(sheetCall![1]!.body as string)).toEqual(form.payload);
    const emailCall = fetchMock.mock.calls.find(([url]) => url === "https://api.resend.com/emails");
    expect(JSON.parse(emailCall![1]!.body as string)).toMatchObject({
      from: "Website <forms@example.com>",
      to: ["team@example.com"],
      reply_to: form.payload.email,
    });
  });

  it("still succeeds when the Sheet webhook fails but Resend accepts the email", async () => {
    configureFetch({ sheetFails: true });
    const { POST } = await form.load();
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("returns a generic failure for a Resend rejection while still recording the Sheet", async () => {
    const fetchMock = configureFetch({ emailFails: true });
    const { POST } = await form.load();
    const response = await POST(request());
    expect(response.status).toBe(502);
    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body.error).toContain("WhatsApp");
    expect(JSON.stringify(body)).not.toMatch(/Private|re_secret|validation_error/);
    expect(fetchMock.mock.calls.some(([url]) => url === webhook)).toBe(true);
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toMatch(/Private|re_secret/);
  });

  it("still records the Sheet if the email configuration is missing", async () => {
    const fetchMock = configureFetch();
    vi.stubEnv("RESEND_API_KEY", "");
    const { POST } = await form.load();
    const response = await POST(request());
    expect(response.status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe(webhook);
  });

  it("starts both operations without waiting for the Sheet response", async () => {
    const fetchMock = configureFetch();
    let resolveSheet!: (response: Response) => void;
    const sheetResponse = new Promise<Response>((resolve) => { resolveSheet = resolve; });
    fetchMock.mockImplementation(async (url) => url === webhook
      ? sheetResponse
      : Response.json({ id: "email-accepted" }));
    const { POST } = await form.load();
    const pending = POST(request());
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    resolveSheet(new Response("OK"));
    expect((await pending).status).toBe(200);
  });

  it("rejects invalid form data before any external calls", async () => {
    configureFetch();
    const { POST } = await form.load();
    const response = await POST(request({ ...form.payload, email: "invalid" }));
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON before any external calls", async () => {
    configureFetch();
    const { POST } = await form.load();
    const response = await POST(new Request(`http://localhost${form.endpoint}`, {
      method: "POST",
      body: "{",
    }));
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("preserves HTML escaping and subject newline sanitization", async () => {
    const fetchMock = configureFetch();
    const { POST } = await form.load();
    const injected = { ...form.payload, name: '<script>alert("x")</script>' };
    if ("subject" in injected) injected.subject = "Course\r\nBcc: other@example.net";
    if ("course" in injected) injected.course = "German\r\nBcc: other@example.net";
    expect((await POST(request(injected))).status).toBe(200);
    const call = fetchMock.mock.calls.find(([url]) => url === "https://api.resend.com/emails");
    const email = JSON.parse(call![1]!.body as string);
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.html).not.toContain("<script>");
    expect(email.subject).not.toMatch(/[\r\n]/);
  });

  it("preserves throttling before any external calls", async () => {
    configureFetch();
    const { POST } = await form.load();
    for (let count = 0; count < 5; count++) {
      expect((await POST(request({}))).status).toBe(400);
    }
    const response = await POST(request());
    expect(response.status).toBe(429);
    expect(Number(response.headers.get("Retry-After"))).toBeGreaterThan(0);
    expect(fetch).not.toHaveBeenCalled();
  });
});
