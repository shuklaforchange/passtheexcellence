import { afterEach, beforeEach, vi } from "vitest";

// Next.js enforces this boundary in builds. Unit tests run outside its bundler.
vi.mock("server-only", () => ({}));

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("RESEND_API_KEY", "re_test_key");
  vi.stubEnv("RESEND_FROM", "Website <forms@example.com>");
  vi.stubEnv("RESEND_TO", "team@example.com");
  vi.stubEnv("RESEND_BASE_URL", undefined);
  vi.stubEnv("RESEND_DEBUG", "false");
  for (const name of [
    "APPS_SCRIPTS_URL_CONTACT",
    "APPS_SCRIPTS_URL_ENROLL",
    "NEXT_PUBLIC_APPS_SCRIPTS_URL_CONTACT",
    "NEXT_PUBLIC_APPS_SCRIPTS_URL_ENROLL",
  ]) {
    vi.stubEnv(name, undefined);
  }
  // No test can send real email or write to a real Google Sheet.
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network disabled in tests")));
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
