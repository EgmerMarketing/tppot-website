import { NextResponse } from "next/server";
import { RATE_LIMIT_ERROR, clientIp, consumeRateLimit } from "@/lib/contact";
import { SIGNUP_SEND_ERROR, buildUmailsPayload, parseSignup, umailsSignupFormUrl } from "@/lib/signup";

export const runtime = "nodejs";

const UMAILS_TIMEOUT_MS = 10_000;

type UmailsResponse = { ok?: boolean; error?: string; message?: string; redirect?: string | null };

export async function POST(request: Request) {
  const rate = consumeRateLimit(`signup:${clientIp(request)}`);
  if (rate.limited) {
    return NextResponse.json(
      { error: RATE_LIMIT_ERROR },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "That submission could not be read. Please try again." }, { status: 400 });
  }

  const parsed = parseSignup(body);
  if (parsed.kind === "honeypot") return NextResponse.json({ success: true });
  if (parsed.kind === "invalid") {
    return NextResponse.json({ error: parsed.error, field: parsed.field }, { status: 400 });
  }

  // Server-to-server JSON post to Melissa's umails.app form (double opt-in).
  // JSON requests get JSON back: 200 { ok: true, message, redirect } on success,
  // 400 { error } for a bad email, 404 { error } for an unknown form.
  try {
    const res = await fetch(umailsSignupFormUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildUmailsPayload(parsed.data)),
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(UMAILS_TIMEOUT_MS),
    });
    const result = (await res.json().catch(() => null)) as UmailsResponse | null;
    if (!res.ok || !result || result.error || result.ok === false) {
      if (res.status === 400 && result?.error) {
        return NextResponse.json(
          { error: "Please enter a valid email address, like name@example.com.", field: "email" },
          { status: 400 },
        );
      }
      console.error("Signup umails error:", res.status, result?.error ?? "unexpected response");
      return NextResponse.json({ error: SIGNUP_SEND_ERROR }, { status: 502 });
    }
  } catch (error) {
    console.error("Signup umails request failed:", error);
    return NextResponse.json({ error: SIGNUP_SEND_ERROR }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
