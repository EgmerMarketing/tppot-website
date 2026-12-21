import { isEmail } from "@/lib/contact";

/**
 * Email signup for parents: community waitlist, new episodes and handouts.
 * Valid signups are posted from the server to Melissa's umails.app signup form
 * ("Postpartum OT Website Signup"), which adds them to her list with double
 * opt-in. No Resend key is needed for signups. Never collect health details.
 */

export const DEFAULT_UMAILS_SIGNUP_FORM_URL = "https://umails.app/api/forms/84176a88f5bfaff0e9";

export type SignupInterest = "community" | "updates";

export type SignupPayload = {
  email: string;
  firstName: string;
  interests: SignupInterest[];
  source: string;
};

export type SignupParseResult =
  | { kind: "honeypot" }
  | { kind: "invalid"; error: string; field?: "email" | "firstName" }
  | { kind: "valid"; data: SignupPayload };

export const SIGNUP_SEND_ERROR =
  "We couldn't sign you up right now. Please try again in a few minutes, or email us at hello@thepostpartumot.com.";

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export function parseSignup(body: unknown): SignupParseResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { kind: "invalid", error: "That submission could not be read. Please try again." };
  }
  const record = body as Record<string, unknown>;
  if (clean(record.website, 200)) return { kind: "honeypot" };

  const email = clean(record.email, 254);
  if (!email) return { kind: "invalid", error: "Please enter your email address.", field: "email" };
  if (!isEmail(email)) {
    return { kind: "invalid", error: "Please enter a valid email address, like name@example.com.", field: "email" };
  }

  const firstName = clean(record.firstName, 80);
  const interests = (["community", "updates"] as const).filter(
    (key) => record[key] === true || record[key] === "on" || record[key] === "true",
  );
  const source = clean(record.source, 60) || "site";

  return { kind: "valid", data: { email, firstName, interests, source } };
}

export function umailsSignupFormUrl(): string {
  return process.env.UMAILS_SIGNUP_FORM_URL?.trim() || DEFAULT_UMAILS_SIGNUP_FORM_URL;
}

/**
 * Body for POST https://umails.app/api/forms/<key> as JSON.
 * umails expects the field names email, first_name and hp (its honeypot).
 */
export function buildUmailsPayload(data: SignupPayload): { email: string; first_name: string; hp: string } {
  return { email: data.email, first_name: data.firstName, hp: "" };
}
